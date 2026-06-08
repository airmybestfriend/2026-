// 管理员服务：用户管理、商品审核、订单监控、系统配置
const { Op } = require('sequelize');
const { User, Product, Order, Region, LogisticsMethod } = require('../../models');
const BizError = require('../../utils/bizError');
const { normalizePagination } = require('../_common');

async function listUsers(query) {
  const { page, pageSize, limit, offset } = normalizePagination(query);
  const where = {};
  if (query.role) where.role = query.role;
  if (query.region) where.region = query.region;
  if (query.status) where.status = query.status;
  if (query.keyword) {
    where[Op.or] = [
      { account: { [Op.like]: `%${query.keyword}%` } },
      { nickname: { [Op.like]: `%${query.keyword}%` } },
    ];
  }
  const { rows, count } = await User.scope('active').findAndCountAll({
    where, limit, offset, order: [['id', 'DESC']],
  });
  return { list: rows, pagination: { page, pageSize, total: count, totalPages: Math.ceil(count / pageSize) } };
}

async function setUserStatus(id, status) {
  if (!['active', 'disabled'].includes(status)) {
    throw new BizError(1005, '非法的状态值', null, 400);
  }
  const [affected] = await User.update({ status }, { where: { id } });
  return affected > 0;
}

async function listReviewProducts(query) {
  const { page, pageSize, limit, offset } = normalizePagination(query);
  const where = { status: query.status || 'pending' };
  const { rows, count } = await Product.scope('active').findAndCountAll({
    where, limit, offset, order: [['id', 'DESC']],
  });
  return { list: rows, pagination: { page, pageSize, total: count, totalPages: Math.ceil(count / pageSize) } };
}

async function reviewProduct(id, decision, reason = '') {
  const product = await Product.scope('active').findByPk(id);
  if (!product) throw new BizError(1004, '商品不存在', null, 404);
  if (decision === 'approve') {
    product.status = 'on_shelf';
    product.review_reason = null;
  } else if (decision === 'reject') {
    product.status = 'rejected';
    product.review_reason = reason || '审核未通过';
  } else {
    throw new BizError(1005, '非法的审核决定', null, 400);
  }
  await product.save();
  return product;
}

async function monitorOrders(query) {
  const { page, pageSize, limit, offset } = normalizePagination(query);
  const where = {};
  if (query.status) where.status = query.status;
  if (query.region) where.region = query.region;
  const { rows, count } = await Order.scope('active').findAndCountAll({
    where, limit, offset, order: [['id', 'DESC']],
  });
  return { list: rows, pagination: { page, pageSize, total: count, totalPages: Math.ceil(count / pageSize) } };
}

async function listRegions() {
  return Region.scope('active').findAll({ order: [['sort_order', 'ASC']] });
}

async function updateRegion(code, payload) {
  const region = await Region.scope('active').findByPk(code);
  if (!region) throw new BizError(1004, '地区不存在', null, 404);
  Object.assign(region, payload);
  await region.save();
  return region;
}

async function listLogisticsMethods() {
  return LogisticsMethod.scope('active').findAll();
}

async function upsertLogisticsMethod(code, payload) {
  const existing = await LogisticsMethod.scope('active').findByPk(code);
  if (existing) {
    Object.assign(existing, payload);
    await existing.save();
    return existing;
  }
  return LogisticsMethod.create({ ...payload, code });
}

async function deleteLogisticsMethod(code) {
  return LogisticsMethod.update(
    { is_deleted: 1, deleted_at: new Date() },
    { where: { code } }
  );
}

async function statsOverview() {
  const [userCount, merchantCount, productCount, orderCount] = await Promise.all([
    User.scope('active').count(),
    User.scope('active').count({ where: { role: 'merchant' } }),
    Product.scope('active').count(),
    Order.scope('active').count(),
  ]);
  const orders = await Order.scope('active').findAll({ attributes: ['total_amount'] });
  const gmv = orders.reduce((acc, o) => acc + (o.total_amount || 0), 0);
  return {
    userCount,
    merchantCount,
    productCount,
    orderCount,
    gmv: String(gmv),
  };
}

module.exports = {
  listUsers,
  setUserStatus,
  listReviewProducts,
  reviewProduct,
  monitorOrders,
  listRegions,
  updateRegion,
  listLogisticsMethods,
  upsertLogisticsMethod,
  deleteLogisticsMethod,
  statsOverview,
};
