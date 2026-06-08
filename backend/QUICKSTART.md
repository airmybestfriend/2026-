# 2026homework - 后端（Express 5 脚手架）

## 📦 依赖安装

```bash
cd backend
npm install
```

## 🔧 环境变量

```bash
cp .env.example .env
```

## ▶️ 启动

```bash
# 开发模式（nodemon 热重启）
npm run dev

# 生产模式
npm start
```

启动成功后：

- 根路径：<http://localhost:3000/>
- 健康检查：<http://localhost:3000/api/v1/health>

## 🗄️ 数据库

```bash
npm run db:migrate   # 执行迁移
npm run db:seed      # 执行种子
npm run db:reset     # 重置
```

> 迁移脚本会在后续任务（TASK-101 ~ TASK-108）中创建。

## 📂 目录

```
backend/
├── src/
│   ├── config/         # 应用配置
│   ├── controllers/    # 控制器（待实现）
│   ├── jobs/           # 定时任务
│   ├── middlewares/    # 鉴权 + 统一异常
│   ├── models/         # Sequelize 模型
│   ├── routes/         # 路由
│   ├── services/       # 业务服务层
│   ├── utils/          # 工具
│   ├── app.js
│   └── server.js
├── data/               # SQLite 数据库文件（运行时生成）
├── .env.example
├── .sequelizerc
└── package.json
```

详见 `backend/README.md`。
