// 鉴权 service：签发 JWT、更新最近登录时间
const jwt = require('jsonwebtoken');
const config = require('../../config');
const { userService } = require('../index');

/**
 * 签发 token
 * @param {object} user User 实例
 */
function signToken(user) {
  return jwt.sign(
    { id: user.id, role: user.role, region: user.region },
    config.jwt.secret,
    { expiresIn: config.jwt.expiresIn }
  );
}

/**
 * 登录：校验 + 更新最近登录时间 + 签发 token
 * @param {string} account
 * @param {string} password
 */
async function login(account, password) {
  const user = await userService.verifyCredentials(account, password);
  user.last_login_at = new Date();
  await user.save();
  const token = signToken(user);
  return { token, user };
}

/**
 * 注册并签发 token
 * @param {object} payload
 */
async function registerAndLogin(payload) {
  const user = await userService.createUser(payload);
  const token = signToken(user);
  return { token, user };
}

module.exports = { signToken, login, registerAndLogin };
