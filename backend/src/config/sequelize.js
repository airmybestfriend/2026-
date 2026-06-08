// 数据库运行时配置（被 Sequelize CLI 与 src/models/index.js 共同使用）
// 字段命名与 .env 中的环境变量保持一致

require('dotenv').config();
const path = require('path');

module.exports = {
  development: {
    dialect: process.env.DB_DIALECT || 'sqlite',
    storage: path.resolve(__dirname, '../../data/app.sqlite'),
    logging: false,
  },
  test: {
    dialect: process.env.DB_DIALECT || 'sqlite',
    storage: path.resolve(__dirname, '../../data/test.sqlite'),
    logging: false,
  },
  production: {
    dialect: process.env.DB_DIALECT || 'sqlite',
    storage: path.resolve(__dirname, '../../data/app.sqlite'),
    logging: false,
  },
};
