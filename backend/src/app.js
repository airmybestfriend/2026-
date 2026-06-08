// Express 应用装配
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const config = require('./config');
const apiRouter = require('./routes');
const errorMiddleware = require('./middlewares/error');

const app = express();

// 基础中间件
app.use(cors(config.cors));
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan(config.env === 'development' ? 'dev' : 'combined'));

// 业务路由（统一前缀 /api/v1）
app.use('/api/v1', apiRouter);

// 根路径健康提示
app.get('/', (req, res) => {
  res.json({ name: '2026homework-backend', version: '1.0.0' });
});

// 404 处理
app.use((req, res) => {
  res.status(404).json({ code: 1004, message: '资源不存在', data: null });
});

// 统一异常处理（必须放在最后）
app.use(errorMiddleware);

module.exports = app;
