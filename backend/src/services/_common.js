// service 层公共工具
// 统一封装：模型 scope、事务包装、软删标记与恢复

const { sequelize } = require('../../models');

/**
 * 包装事务：自动开启、提交、回滚
 * @param {(t: import('sequelize').Transaction) => Promise<any>} fn
 */
async function withTransaction(fn) {
  return sequelize.transaction(async (t) => fn(t));
}

/**
 * 软删：根据主键将 is_deleted 置 1，并写入 deleted_at
 * @param {import('sequelize').Model} model
 * @param {number|string} id
 * @param {import('sequelize').Transaction} [t]
 */
async function softDelete(model, id, t) {
  const now = new Date();
  const [affected] = await model.update(
    { is_deleted: 1, deleted_at: now },
    { where: { id }, transaction: t }
  );
  return affected > 0;
}

/**
 * 软删恢复
 * @param {import('sequelize').Model} model
 * @param {number|string} id
 * @param {import('sequelize').Transaction} [t]
 */
async function restore(model, id, t) {
  const [affected] = await model.update(
    { is_deleted: 0, deleted_at: null },
    { where: { id }, transaction: t }
  );
  return affected > 0;
}

/**
 * 分页参数标准化
 * @param {object} query 来自 req.query
 * @param {object} [defaults]
 */
function normalizePagination(query, defaults = {}) {
  const page = Math.max(parseInt(query.page, 10) || defaults.page || 1, 1);
  const pageSize = Math.min(
    Math.max(parseInt(query.pageSize, 10) || defaults.pageSize || 20, 1),
    defaults.maxPageSize || 100
  );
  return { page, pageSize, offset: (page - 1) * pageSize, limit: pageSize };
}

module.exports = { withTransaction, softDelete, restore, normalizePagination };
