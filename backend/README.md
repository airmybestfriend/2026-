# 2026homework - 后端服务

> 海外与国内购物互通系统 - 后端，基于 **Express 5** + **Sequelize 6** + **SQLite 3**。

配套文档：

- `../docs/1.产品需求文档.md`
- `../docs/2.开发技术栈文档.md`
- `../docs/3.功能模块API设计文档.md`
- `../docs/4.数据库设计文档.md`
- `../docs/5.开发任务清单.md`

## 一、目录结构

```
backend/
├── data/                  # SQLite 数据库文件（运行时生成，已加入 .gitignore）
├── src/
│   ├── config/            # 应用配置（端口、JWT、CORS、Cron）
│   │   ├── index.js
│   │   └── sequelize.js   # Sequelize CLI 使用的运行时配置
│   ├── controllers/       # 控制器
│   ├── jobs/              # 定时任务（node-cron）
│   ├── middlewares/       # 鉴权、统一异常处理
│   ├── models/            # Sequelize 模型 + 数据库连接
│   ├── routes/            # 路由汇总 + 健康检查
│   ├── services/          # 业务服务层
│   ├── utils/             # 工具函数（BizError、统一响应）
│   ├── app.js             # Express 应用装配
│   └── server.js          # 启动入口
├── migrations/            # Sequelize 数据库迁移（待生成）
├── seeders/               # 种子数据（待生成）
├── .env.example           # 环境变量模板
├── .sequelizerc           # Sequelize CLI 路径配置
├── package.json
└── README.md
```

## 二、本地启动

```bash
# 1. 安装依赖
npm install

# 2. 准备环境变量
cp .env.example .env
# 按需修改 .env 中的 JWT_SECRET / CORS_ORIGIN 等

# 3. 启动开发服务（nodemon 自动重启）
npm run dev

# 或生产模式
npm start
```

启动成功后访问：

- 健康检查：`http://localhost:3000/api/v1/health`
- 根路径：`http://localhost:3000/`

## 三、数据库脚本

```bash
# 执行迁移
npm run db:migrate

# 回滚最近一次迁移
npm run db:migrate:undo

# 执行种子
npm run db:seed

# 重置数据库（回滚全部迁移 → 重新迁移 → 执行种子）
npm run db:reset
```

> 迁移与种子脚本会在 `TASK-101 ~ TASK-108` 中创建。

## 四、关键技术点

- **Express 5**：使用最新版本，原生支持 `express.json()`、`express.urlencoded()`。
- **Sequelize 6**：开启 `paranoid: true`（基于 `deleted_at` 软删）+ `underscored: true`（下划线时间字段）。
- **JWT 鉴权**：`src/middlewares/auth.js` 提供 `authMiddleware` 与 `requireRole(...)`。
- **统一异常**：`BizError` + `errorMiddleware` 组合，所有 service 抛错后自动转统一响应。
- **跨域**：默认放通 `http://localhost:5173`，可通过 `.env` 调整。

## 五、版本记录

| 版本 | 日期 | 说明 |
|---|---|---|
| V1.0 | 2026-06-08 | 初始化项目骨架：Express 5 + Sequelize 6 + SQLite |
