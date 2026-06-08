// API 路由汇总：统一挂载到 /api/v1
const express = require('express');

const healthRouter = require('./health');
// 后续业务模块将在这里挂载，例如：
// const authRouter = require('./auth');
// const usersRouter = require('./users');
// ...

const router = express.Router();

router.use(healthRouter);

// 业务路由前缀
// router.use('/auth', authRouter);
// router.use('/users', usersRouter);

module.exports = router;
