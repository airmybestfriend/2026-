'use strict';
// 演示商品（已上架，覆盖服饰/食品/数码）
module.exports = {
  up: async (queryInterface) => {
    const now = new Date().toISOString();
    await queryInterface.bulkInsert('products', [
      { id: 101, name: '海外咖啡豆 250g', description: '进口阿拉比卡咖啡豆', price: 8800, stock: 100, region: 'OVERSEAS', category_id: 21, merchant_id: 2, cover: null, images: '[]', status: 'on_shelf', review_reason: null, sales_count: 30, is_featured: 1, is_deleted: 0, created_at: now, updated_at: now, deleted_at: null },
      { id: 102, name: '男士休闲衬衫', description: '纯棉舒适', price: 19900, stock: 50, region: 'CN', category_id: 11, merchant_id: 2, cover: null, images: '[]', status: 'on_shelf', review_reason: null, sales_count: 12, is_featured: 0, is_deleted: 0, created_at: now, updated_at: now, deleted_at: null },
      { id: 103, name: '真无线蓝牙耳机', description: '主动降噪', price: 59900, stock: 30, region: 'CN', category_id: 32, merchant_id: 2, cover: null, images: '[]', status: 'on_shelf', review_reason: null, sales_count: 8, is_featured: 1, is_deleted: 0, created_at: now, updated_at: now, deleted_at: null },
      { id: 104, name: '进口巧克力礼盒', description: '节日送礼', price: 12800, stock: 80, region: 'OVERSEAS', category_id: 21, merchant_id: 2, cover: null, images: '[]', status: 'on_shelf', review_reason: null, sales_count: 25, is_featured: 1, is_deleted: 0, created_at: now, updated_at: now, deleted_at: null },
      { id: 105, name: '智能手机', description: '5G 旗舰', price: 399900, stock: 20, region: 'CN', category_id: 31, merchant_id: 2, cover: null, images: '[]', status: 'on_shelf', review_reason: null, sales_count: 5, is_featured: 0, is_deleted: 0, created_at: now, updated_at: now, deleted_at: null },
    ]);
  },
  down: async (queryInterface) => {
    await queryInterface.bulkDelete('products', null, {});
  },
};
