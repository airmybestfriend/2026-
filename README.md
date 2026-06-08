# 2026homework — 海外与国内购物互通系统

> 本科软件工程专业全栈开发课程设计  
> 技术栈：**Vue 3 + Element Plus + Express 5 + SQLite + Sequelize 6**  
> 部署形态：单仓库 + 前后端两个子目录（`frontend/`、`backend/`）

## 一、项目结构

```
2026homework/
├── docs/                       # 项目文档
│   ├── 1.产品需求文档.md
│   ├── 2.开发技术栈文档.md
│   ├── 3.功能模块API设计文档.md
│   ├── 4.数据库设计文档.md
│   └── 5.开发任务清单.md
├── frontend/                   # 前端（Vue 3 + Vite + Element Plus）
├── backend/                    # 后端（Express 5 + Sequelize + SQLite）
├── nginx/                      # 反向代理配置示例
├── nginx.conf.example
├── package.json                # 根级脚本（一键启动前后端）
├── .editorconfig
├── .eslintrc.cjs
├── .prettierrc
├── .prettierignore
└── README.md
```

## 二、环境要求

| 软件 | 推荐版本 | 用途 |
|---|---|---|
| Node.js | 20.x LTS | 前后端运行时 |
| npm | 10.x | 包管理 |
| SQLite | 3.40+ | 数据库引擎 |
| Nginx | 1.24+ | 反向代理（演示用） |
| Git | 最新 | 版本管理 |

## 三、快速启动

### 3.1 安装依赖

```bash
# 根级 + 后端 + 前端 一次性安装
npm run install:all
```

### 3.2 初始化数据库（首次启动）

```bash
# 执行迁移 + 种子
npm run db:migrate
npm run db:seed
```

### 3.3 启动开发服务

```bash
# 一键启动前后端（推荐）
npm run dev
```

- 前端：<http://localhost:5173>
- 后端：<http://localhost:3000>
- 健康检查：<http://localhost:3000/api/v1/health>

## 四、常用脚本

| 命令 | 说明 |
|---|---|
| `npm run dev` | 一键启动前后端 |
| `npm run dev:backend` | 仅启动后端（nodemon 热重启） |
| `npm run dev:frontend` | 仅启动前端（Vite HMR） |
| `npm run build` | 构建前端产物到 `frontend/dist` |
| `npm start` | 启动后端生产模式 |
| `npm run db:migrate` | 执行数据库迁移 |
| `npm run db:seed` | 执行种子数据 |
| `npm run db:reset` | 重置数据库（回滚 → 迁移 → 种子） |

## 五、演示路径

1. **普通用户**：注册（区分国内/海外）→ 浏览商品（按地区筛选）→ 加入购物车 → 下单（运费/税费模拟）→ 查看物流 → 确认收货。
2. **商家**：登录商家账号 → 发布商品 → 等待管理员审核 → 发货 → 查看订单。
3. **管理员**：登录管理员账号 → 审核商品 → 监控订单 → 配置地区与物流方式 → 查看系统概览。

## 六、文档导航

- [产品需求文档](docs/1.产品需求文档.md) — PRD
- [开发技术栈文档](docs/2.开发技术栈文档.md) — 技术选型与目录结构
- [功能模块 API 设计文档](docs/3.功能模块API设计文档.md) — RESTful 接口约定
- [数据库设计文档](docs/4.数据库设计文档.md) — 10 张表结构
- [开发任务清单](docs/5.开发任务清单.md) — 59 个细粒度任务 + 状态

## 七、生产部署（参考）

```bash
# 1. 构建前端
npm run build

# 2. 部署前端产物
sudo cp -r frontend/dist/* /var/www/2026homework/frontend/dist/

# 3. 启动后端（示例使用 PM2）
pm2 start backend/src/server.js --name 2026homework-api

# 4. 配置 Nginx
sudo cp nginx/nginx.conf.example /etc/nginx/sites-available/2026homework
sudo ln -s /etc/nginx/sites-available/2026homework /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
```

## 八、版本记录

| 版本 | 日期 | 说明 |
|---|---|---|
| V1.0 | 2026-06-08 | 项目初始化：根级配置 + 后端脚手架 + 5 份项目文档 |
