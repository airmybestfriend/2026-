// 收货地址服务
const { Address } = require('../../models');
const BizError = require('../../utils/bizError');
const { withTransaction, softDelete } = require('../_common');

/**
 * 列出当前用户所有未删除地址
 * @param {number} userId
 */
async function listAddresses(userId) {
  return Address.scope('active').findAll({
    where: { user_id: userId },
    order: [['is_default', 'DESC'], ['id', 'DESC']],
  });
}

/**
 * 创建地址
 * @param {number} userId
 * @param {object} payload
 */
async function createAddress(userId, payload) {
  return withTransaction(async (t) => {
    if (payload.is_default) {
      await Address.update(
        { is_default: 0 },
        { where: { user_id: userId, is_default: 1 }, transaction: t }
      );
    }
    return Address.create({ ...payload, user_id: userId }, { transaction: t });
  });
}

/**
 * 更新地址
 * @param {number} userId
 * @param {number} id
 * @param {object} payload
 */
async function updateAddress(userId, id, payload) {
  const address = await Address.scope('active').findOne({
    where: { id, user_id: userId },
  });
  if (!address) {
    throw new BizError(1004, '地址不存在', null, 404);
  }
  return withTransaction(async (t) => {
    if (payload.is_default) {
      await Address.update(
        { is_default: 0 },
        { where: { user_id: userId, is_default: 1, id: { [require('sequelize').Op.ne]: id } }, transaction: t }
      );
    }
    Object.assign(address, payload);
    await address.save({ transaction: t });
    return address;
  });
}

/**
 * 删除地址（软删）
 * @param {number} userId
 * @param {number} id
 */
async function deleteAddress(userId, id) {
  const address = await Address.scope('active').findOne({
    where: { id, user_id: userId },
  });
  if (!address) {
    throw new BizError(1004, '地址不存在', null, 404);
  }
  return softDelete(Address, id);
}

/**
 * 设为默认地址
 * @param {number} userId
 * @param {number} id
 */
async function setDefaultAddress(userId, id) {
  return withTransaction(async (t) => {
    await Address.update(
      { is_default: 0 },
      { where: { user_id: userId, is_default: 1 }, transaction: t }
    );
    const [affected] = await Address.update(
      { is_default: 1 },
      { where: { id, user_id: userId }, transaction: t }
    );
    if (affected === 0) {
      throw new BizError(1004, '地址不存在', null, 404);
    }
    return true;
  });
}

module.exports = {
  listAddresses,
  createAddress,
  updateAddress,
  deleteAddress,
  setDefaultAddress,
};
