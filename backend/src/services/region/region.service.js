// 地区配置服务
const { Region } = require('../../models');

async function listRegions() {
  return Region.scope('active').findAll({
    where: { is_active: 1 },
    order: [['sort_order', 'ASC'], ['code', 'ASC']],
  });
}

module.exports = { listRegions };
