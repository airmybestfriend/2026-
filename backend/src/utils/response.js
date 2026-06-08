// 统一响应格式：{ code, message, data }

/**
 * 成功响应
 * @param {object} res Express response
 * @param {object|null} data 业务数据
 * @param {string} [message] 提示信息
 */
function success(res, data = null, message = 'ok') {
  return res.json({ code: 0, message, data });
}

/**
 * 失败响应
 * @param {object} res Express response
 * @param {number} code 业务码
 * @param {string} message 错误信息
 * @param {object|null} [data] 附加数据
 * @param {number} [httpStatus] HTTP 状态码
 */
function fail(res, code, message, data = null, httpStatus = 400) {
  return res.status(httpStatus).json({ code, message, data });
}

module.exports = { success, fail };
