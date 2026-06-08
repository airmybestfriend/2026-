'use strict';
// 分类种子（两级：服饰 / 食品 / 数码）
module.exports = {
  up: async (queryInterface) => {
    const now = new Date().toISOString();
    const rows = [
      { id: 1, name: '服饰', code: 'fashion', parent_id: null, level: 1, sort_order: 1, is_active: 1, is_deleted: 0, created_at: now, updated_at: now, deleted_at: null },
      { id: 2, name: '食品', code: 'food', parent_id: null, level: 1, sort_order: 2, is_active: 1, is_deleted: 0, created_at: now, updated_at: now, deleted_at: null },
      { id: 3, name: '数码', code: 'digital', parent_id: null, level: 1, sort_order: 3, is_active: 1, is_deleted: 0, created_at: now, updated_at: now, deleted_at: null },
      { id: 11, name: '男装', code: 'fashion-men', parent_id: 1, level: 2, sort_order: 1, is_active: 1, is_deleted: 0, created_at: now, updated_at: now, deleted_at: null },
      { id: 12, name: '女装', code: 'fashion-women', parent_id: 1, level: 2, sort_order: 2, is_active: 1, is_deleted: 0, created_at: now, updated_at: now, deleted_at: null },
      { id: 21, name: '零食', code: 'food-snack', parent_id: 2, level: 2, sort_order: 1, is_active: 1, is_deleted: 0, created_at: now, updated_at: now, deleted_at: null },
      { id: 22, name: '饮料', code: 'food-drink', parent_id: 2, level: 2, sort_order: 2, is_active: 1, is_deleted: 0, created_at: now, updated_at: now, deleted_at: null },
      { id: 31, name: '手机', code: 'digital-phone', parent_id: 3, level: 2, sort_order: 1, is_active: 1, is_deleted: 0, created_at: now, updated_at: now, deleted_at: null },
      { id: 32, name: '配件', code: 'digital-acc', parent_id: 3, level: 2, sort_order: 2, is_active: 1, is_deleted: 0, created_at: now, updated_at: now, deleted_at: null },
    ];
    await queryInterface.bulkInsert('categories', rows);
  },
  down: async (queryInterface) => {
    await queryInterface.bulkDelete('categories', null, {});
  },
};
