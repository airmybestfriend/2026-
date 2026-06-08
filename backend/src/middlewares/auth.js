// JWT 鉴权中间件
const jwt = require('jsonwebtoken');
const config = require('../config');
const { fail } = require('../utils/response');
const BizError = require('../utils/bizError');

/**
 * 解析 Authorization: Bearer <token>
 * 解析成功后将 req.user 注入用户信息
 */
function authMiddleware(req, res, next) {
  const header = req.headers.authorization || '';
  const [scheme, token] = header.split(' ');

  if (scheme !== 'Bearer' || !token) {
    return fail(res, 1001, '未登录或登录已过期', null, 401);
  }

  try {
    const payload = jwt.verify(token, config.jwt.secret);
    req.user = {
      id: payload.id,
      role: payload.role,
      region: payload.region,
    };
    return next();
  } catch (err) {
    return fail(res, 1001, '未登录或登录已过期', null, 401);
  }
}

/**
 * 角色守卫工厂：限制只有指定角色可访问
 * @param  {...('user'|'merchant'|'admin')} roles
 */
function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user) {
      return next(new BizError(1001, '未登录或登录已过期', null, 401));
    }
    if (!roles.includes(req.user.role)) {
      return next(new BizError(1003, '无权限访问该资源', null, 403));
    }
    return next();
  };
}

module.exports = { authMiddleware, requireRole };
