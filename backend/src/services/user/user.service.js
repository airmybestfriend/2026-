// 用户服务：注册、登录信息维护、个人资料
const bcrypt = require('bcrypt');
const { User } = require('../../models');
const BizError = require('../../utils/bizError');
const { withTransaction } = require('../_common');

const BCRYPT_ROUNDS = 10;

/**
 * 创建用户（注册）
 * @param {object} payload { account, password, nickname, region, role, phone?, avatar? }
 */
async function createUser(payload) {
  const { account, password, nickname, region, role, phone, avatar } = payload;

  const existing = await User.scope('active').findOne({ where: { account } });
  if (existing) {
    throw new BizError(2001, '账号已存在', null, 400);
  }

  const password_hash = await bcrypt.hash(password, BCRYPT_ROUNDS);
  return withTransaction(async (t) => {
    return User.create(
      { account, password_hash, nickname, region, role, phone, avatar },
      { transaction: t }
    );
  });
}

/**
 * 校验密码并返回用户对象
 * @param {string} account
 * @param {string} password
 */
async function verifyCredentials(account, password) {
  const user = await User.scope('active').findOne({ where: { account } });
  if (!user) {
    throw new BizError(2002, '账号或密码错误', null, 400);
  }
  if (user.status === 'disabled') {
    throw new BizError(2003, '账号已被禁用', null, 403);
  }
  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) {
    throw new BizError(2002, '账号或密码错误', null, 400);
  }
  return user;
}

/**
 * 获取当前用户信息
 * @param {number} userId
 */
async function getProfile(userId) {
  const user = await User.scope('active').findByPk(userId);
  if (!user) {
    throw new BizError(1004, '用户不存在', null, 404);
  }
  return user;
}

/**
 * 更新个人资料（不可修改 region / role / status / account）
 * @param {number} userId
 * @param {object} patch { nickname?, avatar?, phone? }
 */
async function updateProfile(userId, patch) {
  const user = await getProfile(userId);
  Object.assign(user, patch);
  await user.save();
  return user;
}

/**
 * 修改密码
 * @param {number} userId
 * @param {string} oldPassword
 * @param {string} newPassword
 */
async function changePassword(userId, oldPassword, newPassword) {
  const user = await getProfile(userId);
  const ok = await bcrypt.compare(oldPassword, user.password_hash);
  if (!ok) {
    throw new BizError(2002, '原密码错误', null, 400);
  }
  user.password_hash = await bcrypt.hash(newPassword, BCRYPT_ROUNDS);
  await user.save();
  return true;
}

module.exports = {
  createUser,
  verifyCredentials,
  getProfile,
  updateProfile,
  changePassword,
};
