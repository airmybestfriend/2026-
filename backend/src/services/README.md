# services/ 业务服务层

> 业务逻辑统一在此编写；controller 仅做参数解析与响应包装。

## 目录结构

```
services/
├── _common.js              # 公共工具：withTransaction / softDelete / 分页
├── index.js                # 统一导出入口
├── auth/
│   └── auth.service.js     # 登录、注册、JWT 签发
├── user/
│   ├── user.service.js     # 用户资料
│   └── address.service.js  # 收货地址
├── product/
│   └── product.service.js
├── category/
│   └── category.service.js
├── region/
│   └── region.service.js
├── cart/
│   └── cart.service.js
├── order/
│   └── order.service.js
├── logistics/
│   └── logistics.service.js
├── merchant/
│   └── merchant.service.js
└── admin/
    └── admin.service.js
```

## 调用约定

- controller 不直接引用 model，统一通过 service 操作。
- 所有写操作走 `withTransaction` 包装。
- 所有软删走 `softDelete(model, id, t?)`。
- 业务异常抛 `BizError(code, message, data?, httpStatus?)`。
- 分页参数走 `normalizePagination(query)`。

## 后续任务

- TASK-301 ~ TASK-312：实现对应的 controller 并接入 service。
- TASK-401 ~ TASK-403：物流与订单超时任务调用 `logistics.service` / `order.service`。
