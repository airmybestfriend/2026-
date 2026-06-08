// 健康检查路由：用于前后端启动后自检
const express = require('express');
const { success } = require('../utils/response');

const router = express.Router();

router.get('/health', (req, res) => {
  return success(res, { status: 'ok', timestamp: new Date().toISOString() });
});

module.exports = router;
