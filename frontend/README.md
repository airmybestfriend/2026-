# 2026homework - 前端

> 海外与国内购物互通系统 - 前端，基于 **Vue 3 + Vite + Element Plus**。

## 启动

```bash
# 在 frontend 目录下
npm install
npm run dev   # 启动 Vite 开发服务器（http://localhost:5173）
```

## 构建

```bash
npm run build      # 输出到 dist/
npm run preview    # 本地预览构建产物
```

## 目录

```
frontend/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── main.js                # 入口
    ├── App.vue
    ├── api/                   # 接口定义（待补充）
    ├── stores/                # Pinia 状态
    │   └── auth.js
    ├── router/                # 路由
    │   └── index.js
    ├── layouts/               # 三套布局
    │   ├── UserLayout.vue
    │   ├── MerchantLayout.vue
    │   └── AdminLayout.vue
    ├── views/                 # 页面
    │   ├── auth/              # 登录/注册
    │   ├── user/              # 用户端
    │   ├── merchant/          # 商家端
    │   ├── admin/             # 管理员端
    │   └── NotFound.vue
    ├── utils/                 # 工具
    │   └── request.js         # Axios 封装
    └── styles/                # 全局样式
        ├── index.scss
        ├── reset.scss
        └── variables.scss
```

## 后端代理

`vite.config.js` 已配置 `/api` → `http://localhost:3000` 的代理，需先启动后端服务。
