// 启动入口
const app = require('./app');
const config = require('./config');
const { testConnection } = require('./models');

async function bootstrap() {
  try {
    // 启动前先测试数据库连接
    await testConnection();

    app.listen(config.port, () => {
      console.log(`[server] 已启动：http://localhost:${config.port}`);
      console.log(`[server] 环境：${config.env}`);
    });
  } catch (err) {
    console.error('[server] 启动失败：', err);
    process.exit(1);
  }
}

bootstrap();
