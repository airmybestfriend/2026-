// 订单服务：预览、创建、支付、取消、确认收货
const { Op } = require('sequelize');
const { sequelize, Order, OrderItem, Logistics, CartItem, Product, Address } = require('../../models');
const BizError = require('../../utils/bizError');
const { withTransaction } = require('../_common');
const { computeShippingAndTax } = require('../logistics/logistics.service');

/**
 * 结算预览
 * @param {object} user
 * @param {object} payload { cartItemIds, addressId, logisticsMethod }
 */
async function preview(user, payload) {
  const { cartItemIds, addressId, logisticsMethod } = payload;
  const address = await Address.scope('active').findOne({
    where: { id: addressId, user_id: user.id },
  });
  if (!address) {
    throw new BizError(1004, '收货地址不存在', null, 404);
  }
  const items = await CartItem.scope('active').findAll({
    where: { user_id: user.id, id: { [Op.in]: cartItemIds } },
    include: [{ model: Product, as: 'product' }],
  });
  if (items.length === 0) {
    throw new BizError(1004, '未选择购物车商品', null, 400);
  }
  // 按商家分组，分别计算运费
  const groups = groupByMerchant(items);
  const groupPreviews = [];
  for (const g of groups) {
    const { shippingFee, taxFee } = await computeShippingAndTax({
      userRegion: user.region,
      merchantRegion: g.merchantRegion,
      method: logisticsMethod,
      goodsAmount: g.goodsAmount,
    });
    groupPreviews.push({
      merchantId: g.merchantId,
      items: g.items,
      goodsAmount: g.goodsAmount,
      shippingFee,
      taxFee,
      totalAmount: g.goodsAmount + shippingFee + taxFee,
    });
  }
  return {
    groups: groupPreviews,
    addressSnapshot: address.toJSON(),
    logisticsMethod,
  };
}

/**
 * 创建订单：按商家拆单 + 扣库存 + 写物流
 */
async function createOrder(user, payload) {
  const { cartItemIds, addressId, logisticsMethod } = payload;
  return withTransaction(async (t) => {
    const address = await Address.scope('active').findOne({
      where: { id: addressId, user_id: user.id },
      transaction: t,
    });
    if (!address) {
      throw new BizError(1004, '收货地址不存在', null, 404);
    }
    const items = await CartItem.scope('active').findAll({
      where: { user_id: user.id, id: { [Op.in]: cartItemIds } },
      include: [{ model: Product, as: 'product' }],
      transaction: t,
    });
    if (items.length === 0) {
      throw new BizError(1004, '未选择购物车商品', null, 400);
    }

    const groups = groupByMerchant(items);
    const expireAt = new Date(Date.now() + 30 * 60 * 1000);
    const orderIds = [];

    for (const g of groups) {
      const { shippingFee, taxFee } = await computeShippingAndTax({
        userRegion: user.region,
        merchantRegion: g.merchantRegion,
        method: logisticsMethod,
        goodsAmount: g.goodsAmount,
      });
      const totalAmount = g.goodsAmount + shippingFee + taxFee;

      // 扣库存 + 写订单 + 写明细
      for (const ci of g.items) {
        const product = await Product.scope('active').findByPk(ci.product_id, {
          transaction: t, lock: t.LOCK.UPDATE,
        });
        if (!product || product.status !== 'on_shelf') {
          throw new BizError(3002, '商品已下架或未上架', null, 400);
        }
        if (product.stock < ci.quantity) {
          throw new BizError(3001, '商品库存不足', { productId: product.id, stock: product.stock });
        }
        product.stock -= ci.quantity;
        product.sales_count += ci.quantity;
        await product.save({ transaction: t });
      }

      const order = await Order.create({
        order_no: generateOrderNo(),
        user_id: user.id,
        merchant_id: g.merchantId,
        status: 'pending_payment',
        goods_amount: g.goodsAmount,
        shipping_fee: shippingFee,
        tax_fee: taxFee,
        total_amount: totalAmount,
        address_snapshot: address.toJSON(),
        logistics_method: logisticsMethod,
        region: user.region,
        expire_at: expireAt,
      }, { transaction: t });

      const orderItems = g.items.map((ci) => ({
        order_id: order.id,
        product_id: ci.product.id,
        product_name: ci.product.name,
        product_cover: ci.product.cover,
        price: ci.product.price,
        quantity: ci.quantity,
        subtotal: ci.product.price * ci.quantity,
      }));
      await OrderItem.bulkCreate(orderItems, { transaction: t });

      await Logistics.create({
        order_id: order.id,
        method: logisticsMethod,
        status: 'pending_shipment',
        shipping_fee: shippingFee,
        tracks: JSON.stringify([{
          time: new Date().toISOString(),
          status: 'pending_shipment',
          description: '订单已创建，等待商家发货',
        }]),
      }, { transaction: t });

      orderIds.push(order.id);
    }

    // 软删已结算的购物车项
    await CartItem.update(
      { is_deleted: 1, deleted_at: new Date() },
      { where: { user_id: user.id, id: { [Op.in]: cartItemIds } }, transaction: t }
    );

    return { orderIds };
  });
}

/**
 * 模拟支付
 */
async function pay(user, orderId) {
  return withTransaction(async (t) => {
    const order = await Order.scope('active').findOne({
      where: { id: orderId, user_id: user.id },
      transaction: t,
    });
    if (!order) throw new BizError(1004, '订单不存在', null, 404);
    if (order.status !== 'pending_payment') {
      throw new BizError(4001, '订单状态不允许该操作', null, 400);
    }
    order.status = 'pending_shipment';
    order.paid_at = new Date();
    await order.save({ transaction: t });
    return order;
  });
}

/**
 * 取消订单（仅 pending_payment）+ 回滚库存
 */
async function cancel(user, orderId) {
  return withTransaction(async (t) => {
    const order = await Order.scope('active').findOne({
      where: { id: orderId, user_id: user.id },
      transaction: t,
    });
    if (!order) throw new BizError(1004, '订单不存在', null, 404);
    if (order.status !== 'pending_payment') {
      throw new BizError(4001, '订单状态不允许该操作', null, 400);
    }
    order.status = 'cancelled';
    order.cancelled_at = new Date();
    order.cancel_reason = '用户主动取消';
    await order.save({ transaction: t });

    // 回滚库存与销量
    const items = await OrderItem.findAll({ where: { order_id: orderId }, transaction: t });
    for (const it of items) {
      const product = await Product.findByPk(it.product_id, { transaction: t, lock: t.LOCK.UPDATE });
      if (product) {
        product.stock += it.quantity;
        product.sales_count = Math.max(0, product.sales_count - it.quantity);
        await product.save({ transaction: t });
      }
    }
    return order;
  });
}

/**
 * 确认收货：delivered → completed
 */
async function confirm(user, orderId) {
  return withTransaction(async (t) => {
    const order = await Order.scope('active').findOne({
      where: { id: orderId, user_id: user.id },
      transaction: t,
    });
    if (!order) throw new BizError(1004, '订单不存在', null, 404);
    if (order.status !== 'shipped' && order.status !== 'delivered') {
      throw new BizError(4001, '订单状态不允许该操作', null, 400);
    }
    order.status = 'completed';
    order.completed_at = new Date();
    await order.save({ transaction: t });
    return order;
  });
}

/**
 * 订单详情
 */
async function getDetail(user, orderId, isAdmin = false) {
  const where = { id: orderId };
  if (!isAdmin) where.user_id = user.id;
  const order = await Order.scope('active').findOne({
    where,
    include: [
      { model: OrderItem, as: 'items' },
      { model: Logistics, as: 'logistics' },
    ],
  });
  if (!order) throw new BizError(1004, '订单不存在', null, 404);
  return order;
}

/**
 * 我的订单列表
 */
async function listMyOrders(user, query) {
  const { page, pageSize, limit, offset } = require('../_common').normalizePagination(query);
  const where = { user_id: user.id };
  if (query.status) where.status = query.status;
  const { rows, count } = await Order.scope('active').findAndCountAll({
    where,
    limit,
    offset,
    order: [['id', 'DESC']],
  });
  return { list: rows, pagination: { page, pageSize, total: count, totalPages: Math.ceil(count / pageSize) } };
}

// --- 内部工具 ---

function groupByMerchant(items) {
  const map = new Map();
  for (const ci of items) {
    const mid = ci.product.merchant_id;
    if (!map.has(mid)) {
      map.set(mid, { merchantId: mid, merchantRegion: ci.product.region, goodsAmount: 0, items: [] });
    }
    const g = map.get(mid);
    g.goodsAmount += ci.product.price * ci.quantity;
    g.items.push(ci);
  }
  return [...map.values()];
}

function generateOrderNo() {
  const d = new Date();
  const ymd = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  const rand = Math.floor(Math.random() * 1_000_000).toString().padStart(6, '0');
  return `${ymd}${rand}`;
}

module.exports = { preview, createOrder, pay, cancel, confirm, getDetail, listMyOrders };
