// Sequelize 实例化与数据库连接
const { Sequelize } = require('sequelize');
const envConfig = require('../config/sequelize');

const env = process.env.NODE_ENV || 'development';
const config = envConfig[env];

const sequelize = new Sequelize({
  dialect: config.dialect,
  storage: config.storage,
  logging: config.logging,
  define: {
    // 全局默认值：所有表自动包含 created_at / updated_at / deleted_at
    timestamps: true,
    underscored: true, // 使用下划线命名 created_at / updated_at / deleted_at
    paranoid: true, // 软删：使用 deleted_at 触发默认过滤
  },
});

/**
 * 测试数据库连接
 */
async function testConnection() {
  try {
    await sequelize.authenticate();
    console.log('[db] 数据库连接成功');
  } catch (err) {
    console.error('[db] 数据库连接失败：', err.message);
    throw err;
  }
}

module.exports = { sequelize, testConnection };
