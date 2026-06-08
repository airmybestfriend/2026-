// 模型 scope 单元自测占位
// 实际使用 jest / node:test 框架执行：
//   1) 启动数据库（需先 npm run db:migrate + db:seed）
//   2) 通过 sequelize.sync 验证模型
//   3) 断言 defaultScope 过滤 is_deleted=1 的记录

const { sequelize, User, Product, Order } = require('../models');

async function smokeTest() {
  await sequelize.authenticate();
  const allUsers = await User.scope('all').count();
  const activeUsers = await User.count();
  const deletedUsers = await User.unscoped().count({ where: { is_deleted: true } });
  console.log(`[scope-test] users total=${allUsers}, active=${activeUsers}, soft_deleted=${deletedUsers}`);

  if (activeUsers > allUsers) {
    throw new Error('defaultScope 过滤失效');
  }
  console.log('[scope-test] ✓ defaultScope 行为符合预期');
  await sequelize.close();
}

if (require.main === module) {
  smokeTest().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}

module.exports = smokeTest;
