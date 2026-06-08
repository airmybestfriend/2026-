// 购物车服务：增删改查 + 多选结算
const { Op } = require('sequelize');
const { CartItem, Product } = require('../../models');
const BizError = require('../../utils/bizError');

/**
 * 列出当前用户购物车（含商品快照信息）
 * @param {number} userId
 */
async function listCart(userId) {
  const items = await CartItem.scope('active').findAll({
    where: { user_id: userId },
    include: [{ model: Product, as: 'product' }],
    order: [['id', 'DESC']],
  });
  const totalQuantity = items.reduce((acc, i) => acc + i.quantity, 0);
  const totalAmount = items.reduce((acc, i) => acc + (i.product?.price || 0) * i.quantity, 0);
  return { items, totalQuantity, totalAmount };
}

/**
 * 加入购物车：已存在则累加
 * @param {number} userId
 * @param {object} payload { productId, quantity }
 */
async function addToCart(userId, { productId, quantity }) {
  const product = await Product.scope('active').findByPk(productId);
  if (!product) {
    throw new BizError(1004, '商品不存在', null, 404);
  }
  if (product.status !== 'on_shelf') {
    throw new BizError(3002, '商品已下架或未上架', null, 400);
  }
  const existing = await CartItem.scope('active').findOne({
    where: { user_id: userId, product_id: productId },
  });
  if (existing) {
    existing.quantity += quantity;
    await existing.save();
    return existing;
  }
  return CartItem.create({ user_id: userId, product_id: productId, quantity });
}

/**
 * 修改数量
 */
async function updateQuantity(userId, id, quantity) {
  const item = await CartItem.scope('active').findOne({ where: { id, user_id: userId } });
  if (!item) {
    throw new BizError(1004, '购物车项不存在', null, 404);
  }
  item.quantity = quantity;
  await item.save();
  return item;
}

/**
 * 删除单项（软删）
 */
async function removeItem(userId, id) {
  const [affected] = await CartItem.update(
    { is_deleted: 1, deleted_at: new Date() },
    { where: { id, user_id: userId } }
  );
  return affected > 0;
}

/**
 * 清空购物车（批量软删）
 */
async function clear(userId) {
  return CartItem.update(
    { is_deleted: 1, deleted_at: new Date() },
    { where: { user_id: userId, is_deleted: 0 } }
  );
}

/**
 * 仅取出选中的购物车项
 */
async function getSelectedItems(userId, ids) {
  return CartItem.scope('active').findAll({
    where: { user_id: userId, id: { [Op.in]: ids } },
    include: [{ model: Product, as: 'product' }],
  });
}

module.exports = {
  listCart,
  addToCart,
  updateQuantity,
  removeItem,
  clear,
  getSelectedItems,
};
