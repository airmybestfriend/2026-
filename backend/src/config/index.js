// 业务配置：JWT、CORS、定时任务等
require('dotenv').config();

module.exports = {
  env: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT, 10) || 3000,

  jwt: {
    secret: process.env.JWT_SECRET || 'replace-with-strong-secret',
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  },

  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
    credentials: true,
  },

  // 物流状态自动推进的 cron 表达式
  logisticsTickInterval: process.env.LOGISTICS_TICK_INTERVAL || '*/1 * * * *',
};
