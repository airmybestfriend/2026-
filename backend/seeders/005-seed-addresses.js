'use strict';
// 演示地址
module.exports = {
  up: async (queryInterface) => {
    const now = new Date().toISOString();
    await queryInterface.bulkInsert('addresses', [
      { id: 1, user_id: 3, receiver: '小明', phone: '+86 13800001111', country: 'CN', province: '广东省', city: '深圳市', district: '南山区', detail: '科技园路 1 号', zip_code: '518000', is_default: 1, is_deleted: 0, created_at: now, updated_at: now, deleted_at: null },
      { id: 2, user_id: 4, receiver: 'Alice', phone: '+1 415-555-0100', country: 'US', province: 'California', city: 'San Francisco', district: null, detail: '1 Market St', zip_code: '94105', is_default: 1, is_deleted: 0, created_at: now, updated_at: now, deleted_at: null },
    ]);
  },
  down: async (queryInterface) => {
    await queryInterface.bulkDelete('addresses', null, {});
  },
};
