'use strict';
const bcrypt = require('bcrypt');

// 演示账号种子：管理员 / 商家 / 普通用户
module.exports = {
  up: async (queryInterface) => {
    const now = new Date().toISOString();
    const hash = await bcrypt.hash('Passw0rd!', 10);
    await queryInterface.bulkInsert('users', [
      { id: 1, account: 'admin@demo.com', password_hash: hash, nickname: '超级管理员', role: 'admin', region: 'CN', status: 'active', is_deleted: 0, created_at: now, updated_at: now, deleted_at: null },
      { id: 2, account: 'merchant@demo.com', password_hash: hash, nickname: '海外A店', role: 'merchant', region: 'OVERSEAS', status: 'active', is_deleted: 0, created_at: now, updated_at: now, deleted_at: null },
      { id: 3, account: 'user@demo.com', password_hash: hash, nickname: '小明', role: 'user', region: 'CN', status: 'active', is_deleted: 0, created_at: now, updated_at: now, deleted_at: null },
      { id: 4, account: 'overseas@demo.com', password_hash: hash, nickname: 'Alice', role: 'user', region: 'OVERSEAS', status: 'active', is_deleted: 0, created_at: now, updated_at: now, deleted_at: null },
    ]);
  },
  down: async (queryInterface) => {
    await queryInterface.bulkDelete('users', null, {});
  },
};
