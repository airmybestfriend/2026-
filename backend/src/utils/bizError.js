// 业务异常类：service / controller 抛出后由 errorMiddleware 统一转换为统一响应
class BizError extends Error {
  /**
   * @param {number} code 业务码（非 0）
   * @param {string} message 错误信息
   * @param {object} [data] 附加数据
   * @param {number} [httpStatus] HTTP 状态码（默认 400）
   */
  constructor(code, message, data = null, httpStatus = 400) {
    super(message);
    this.name = 'BizError';
    this.code = code;
    this.data = data;
    this.httpStatus = httpStatus;
  }
}

module.exports = BizError;
