'use strict';
// 地区种子
module.exports = {
  up: async (queryInterface) => {
    const now = new Date().toISOString();
    await queryInterface.bulkInsert('regions', [
      { code: 'CN', name: '中国大陆', is_overseas: 0, shipping_rule: JSON.stringify({ fromCN: 0, fromOverseas: 12000 }), tax_rate: '0.0000', sort_order: 1, is_active: 1, is_deleted: 0, created_at: now, updated_at: now, deleted_at: null },
      { code: 'OVERSEAS', name: '海外（默认）', is_overseas: 1, shipping_rule: JSON.stringify({ fromCN: 18000, fromOverseas: 0 }), tax_rate: '0.0000', sort_order: 2, is_active: 1, is_deleted: 0, created_at: now, updated_at: now, deleted_at: null },
      { code: 'US', name: '美国', is_overseas: 1, shipping_rule: JSON.stringify({ fromCN: 22000, fromOverseas: 0 }), tax_rate: '0.0000', sort_order: 3, is_active: 1, is_deleted: 0, created_at: now, updated_at: now, deleted_at: null },
    ]);
  },
  down: async (queryInterface) => {
    await queryInterface.bulkDelete('regions', null, {});
  },
};
