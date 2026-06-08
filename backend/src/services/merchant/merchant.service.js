// 商家服务：商品发布/上下架/库存、订单列表、发货
const { Product, Order, OrderItem, Logistics, CartItem } = require('../../models');
const BizError = require('../../utils/bizError');
const { withTransaction, normalizePagination } = require('../_common');

async function listMyProducts(merchantId, query) {
  const { page, pageSize, limit, offset } = normalizePagination(query);
  const where = { merchant_id: merchantId };
  if (query.status) where.status = query.status;
  const { rows, count } = await Product.scope('active').findAndCountAll({
    where, limit, offset, order: [['id', 'DESC']],
  });
  return { list: rows, pagination: { page, pageSize, total: count, totalPages: Math.ceil(count / pageSize) } };
}

async function createProduct(merchantId, payload) {
  return Product.create({ ...payload, merchant_id: merchantId, status: 'pending' });
}

async function updateProduct(merchantId, id, payload) {
  const product = await Product.scope('active').findOne({ where: { id, merchant_id: merchantId } });
  if (!product) throw new BizError(1004, '商品不存在', null, 404);
  // 关键字段修改后回到 pending
  const sensitive = ['name', 'description', 'region', 'category_id'];
  const needReaudit = sensitive.some((k) => payload[k] !== undefined && payload[k] !== product[k]);
  Object.assign(product, payload);
  if (needReaudit) product.status = 'pending';
  await product.save();
  return product;
}

async function setStatus(merchantId, id, status) {
  const product = await Product.scope('active').findOne({ where: { id, merchant_id: merchantId } });
  if (!product) throw new BizError(1004, '商品不存在', null, 404);
  if (!['on_shelf', 'off_shelf'].includes(status)) {
    throw new BizError(1005, '非法的状态值', null, 400);
  }
  product.status = status;
  await product.save();
  return product;
}

async function adjustStock(merchantId, id, { stock, delta }) {
  const product = await Product.scope('active').findOne({ where: { id, merchant_id: merchantId } });
  if (!product) throw new BizError(1004, '商品不存在', null, 404);
  if (typeof delta === 'number') {
    product.stock = Math.max(0, product.stock + delta);
  } else if (typeof stock === 'number') {
    product.stock = Math.max(0, stock);
  } else {
    throw new BizError(1005, '需提供 stock 或 delta', null, 400);
  }
  await product.save();
  return product;
}

async function listMyOrders(merchantId, query) {
  const { page, pageSize, limit, offset } = normalizePagination(query);
  const where = { merchant_id: merchantId };
  if (query.status) where.status = query.status;
  const { rows, count } = await Order.scope('active').findAndCountAll({
    where, limit, offset,
    include: [{ model: OrderItem, as: 'items' }],
    order: [['id', 'DESC']],
  });
  return { list: rows, pagination: { page, pageSize, total: count, totalPages: Math.ceil(count / pageSize) } };
}

/**
 * 发货：pending_shipment → shipped，并写物流轨迹
 */
async function ship(merchantId, orderId, { trackingNo, remark }) {
  return withTransaction(async (t) => {
    const order = await Order.scope('active').findOne({
      where: { id: orderId, merchant_id: merchantId },
      transaction: t,
    });
    if (!order) throw new BizError(1004, '订单不存在', null, 404);
    if (order.status !== 'pending_shipment') {
      throw new BizError(4001, '订单状态不允许该操作', null, 400);
    }
    order.status = 'shipped';
    order.shipped_at = new Date();
    await order.save({ transaction: t });

    const logistics = await Logistics.scope('active').findOne({ where: { order_id: orderId }, transaction: t });
    if (logistics) {
      const tracks = JSON.parse(logistics.tracks || '[]');
      tracks.push({
        time: new Date().toISOString(),
        status: 'shipped',
        description: remark || '商家已发货，运输中',
      });
      logistics.status = 'shipped';
      logistics.tracking_no = trackingNo || logistics.tracking_no;
      logistics.tracks = JSON.stringify(tracks);
      await logistics.save({ transaction: t });
    }
    return order;
  });
}

module.exports = {
  listMyProducts,
  createProduct,
  updateProduct,
  setStatus,
  adjustStock,
  listMyOrders,
  ship,
};
