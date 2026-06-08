// 物流服务：方式列表、运费/税费估算、物流轨迹
const { Logistics, LogisticsMethod, Order, OrderItem, Product } = require('../../models');
const BizError = require('../../utils/bizError');

async function listMethods() {
  return LogisticsMethod.scope('active').findAll({
    where: { is_active: 1 },
  });
}

/**
 * 运费与税费计算
 * @param {object} args { userRegion, merchantRegion, method, goodsAmount }
 */
async function computeShippingAndTax({ userRegion, merchantRegion, method, goodsAmount }) {
  const lm = await LogisticsMethod.scope('active').findByPk(method);
  if (!lm) {
    throw new BizError(1004, '物流方式不存在', null, 404);
  }
  // 简化规则：按商家地区是否海外选择基础运费（mock，可后续改为查 regions.shipping_rule）
  const baseFromOverseas = 12000; // 120.00 元（分）
  const baseFromCN = 6000;        // 60.00 元
  const baseFee = merchantRegion === 'OVERSEAS' ? baseFromOverseas : baseFromCN;
  const shippingFee = baseFee + (lm.fee_modifier || 0);
  const taxFee = 0; // 模拟：暂不收税
  return { shippingFee, taxFee };
}

/**
 * 运费估算（开放接口）
 */
async function estimate({ merchantRegion, userRegion, method, goodsAmount }) {
  return computeShippingAndTax({ userRegion, merchantRegion, method, goodsAmount });
}

/**
 * 查询订单物流轨迹
 */
async function getTracks(orderId) {
  const order = await Order.scope('active').findByPk(orderId);
  if (!order) throw new BizError(1004, '订单不存在', null, 404);
  const logistics = await Logistics.scope('active').findOne({ where: { order_id: orderId } });
  if (!logistics) throw new BizError(1004, '物流记录不存在', null, 404);
  return {
    orderId: order.id,
    method: logistics.method,
    status: logistics.status,
    trackingNo: logistics.tracking_no,
    tracks: JSON.parse(logistics.tracks || '[]'),
  };
}

module.exports = { listMethods, estimate, getTracks, computeShippingAndTax };
