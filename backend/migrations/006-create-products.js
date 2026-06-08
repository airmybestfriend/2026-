'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('products', {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      name: { type: Sequelize.STRING(128), allowNull: false },
      description: { type: Sequelize.TEXT, allowNull: true },
      price: { type: Sequelize.INTEGER, allowNull: false },
      stock: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
      region: { type: Sequelize.STRING(16), allowNull: false },
      category_id: { type: Sequelize.INTEGER, allowNull: false },
      merchant_id: { type: Sequelize.INTEGER, allowNull: false },
      cover: { type: Sequelize.STRING(255), allowNull: true },
      images: { type: Sequelize.TEXT, allowNull: true },
      status: { type: Sequelize.STRING(16), allowNull: false, defaultValue: 'pending' },
      review_reason: { type: Sequelize.STRING(255), allowNull: true },
      sales_count: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
      is_featured: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
      is_deleted: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
      created_at: { type: Sequelize.TEXT, allowNull: false },
      updated_at: { type: Sequelize.TEXT, allowNull: false },
      deleted_at: { type: Sequelize.TEXT, allowNull: true },
    });

    await queryInterface.addIndex('products', ['merchant_id'], { name: 'idx_products_merchant' });
    await queryInterface.addIndex('products', ['category_id'], { name: 'idx_products_category' });
    await queryInterface.addIndex('products', ['region', 'status'], { name: 'idx_products_region_status' });
    await queryInterface.addIndex('products', ['name'], { name: 'idx_products_name' });
    await queryInterface.addIndex('products', ['is_deleted'], { name: 'idx_products_is_deleted' });
    await queryInterface.addIndex('products', ['status', 'is_featured', 'sales_count'], {
      name: 'idx_products_status_featured',
    });
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable('products');
  },
};
