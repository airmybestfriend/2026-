// 统一异常处理中间件
const BizError = require('../utils/bizError');
const { fail } = require('../utils/response');

/**
 * 统一异常处理
 * - BizError：按业务码 + HTTP 状态码返回
 * - 其他异常：5000 + 500
 */
// eslint-disable-next-line no-unused-vars
function errorMiddleware(err, req, res, next) {
  if (err instanceof BizError) {
    return fail(res, err.code, err.message, err.data, err.httpStatus);
  }

  // 参数解析错误（body-parser / express 内置）
  if (err.type === 'entity.parse.failed') {
    return fail(res, 1005, '请求体 JSON 解析失败', null, 400);
  }

  console.error('[error]', err);
  return fail(res, 5000, '系统异常', null, 500);
}

module.exports = errorMiddleware;
