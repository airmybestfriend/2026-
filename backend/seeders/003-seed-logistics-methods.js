'use strict';
// 物流方式种子
module.exports = {
  up: async (queryInterface) => {
    const now = new Date().toISOString();
    await queryInterface.bulkInsert('logistics_methods', [
      { code: 'air', name: '空运', description: '时效快，运费高', fee_modifier: 5000, eta_minutes: 1, is_active: 1, is_deleted: 0, created_at: now, updated_at: now, deleted_at: null },
      { code: 'sea', name: '海运', description: '时效慢，运费低', fee_modifier: 0, eta_minutes: 5, is_active: 1, is_deleted: 0, created_at: now, updated_at: now, deleted_at: null },
    ]);
  },
  down: async (queryInterface) => {
    await queryInterface.bulkDelete('logistics_methods', null, {});
  },
};
