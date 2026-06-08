# 单元测试占位

正式自测推荐使用 `jest` 或 Node 自带 `node:test` 框架。

## 当前已编写

- `scope.test.js` — 验证 `defaultScope` 行为，断言 `is_deleted=1` 的记录被自动过滤

## 运行方式

```bash
node tests/scope.test.js
```

后续 TASK-701 会引入 supertest 编写后端接口级测试。
