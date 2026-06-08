'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('order_items', {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      order_id: { type: Sequelize.INTEGER, allowNull: false },
      product_id: { type: Sequelize.INTEGER, allowNull: false },
      product_name: { type: Sequelize.STRING(128), allowNull: false },
      product_cover: { type: Sequelize.STRING(255), allowNull: true },
      price: { type: Sequelize.INTEGER, allowNull: false },
      quantity: { type: Sequelize.INTEGER, allowNull: false },
      subtotal: { type: Sequelize.INTEGER, allowNull: false },
      is_deleted: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
      created_at: { type: Sequelize.TEXT, allowNull: false },
      updated_at: { type: Sequelize.TEXT, allowNull: false },
      deleted_at: { type: Sequelize.TEXT, allowNull: true },
    });

    await queryInterface.addIndex('order_items', ['order_id'], { name: 'idx_order_items_order' });
    await queryInterface.addIndex('order_items', ['product_id'], { name: 'idx_order_items_product' });
    await queryInterface.addIndex('order_items', ['is_deleted'], { name: 'idx_order_items_is_deleted' });
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable('order_items');
  },
};
