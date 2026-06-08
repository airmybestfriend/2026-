// 定时任务占位：后续接入订单超时取消与物流状态推进
// 当前文件仅作为入口提示

const { sequelize } = require('../models');

async function startJobs() {
  // TODO: 引入并启动 cron 任务
  // const orderTimeoutJob = require('./orderTimeoutJob');
  // const logisticsJob = require('./logisticsJob');
  // orderTimeoutJob.start();
  // logisticsJob.start();

  console.log('[jobs] 定时任务占位启动（暂无任务）');
}

module.exports = { startJobs };
