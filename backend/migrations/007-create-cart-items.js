'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('cart_items', {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      user_id: { type: Sequelize.INTEGER, allowNull: false },
      product_id: { type: Sequelize.INTEGER, allowNull: false },
      quantity: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 1 },
      selected: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: true },
      is_deleted: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
      created_at: { type: Sequelize.TEXT, allowNull: false },
      updated_at: { type: Sequelize.TEXT, allowNull: false },
      deleted_at: { type: Sequelize.TEXT, allowNull: true },
    });

    await queryInterface.addIndex('cart_items', ['user_id'], { name: 'idx_cart_user' });
    await queryInterface.addIndex('cart_items', ['is_deleted'], { name: 'idx_cart_is_deleted' });
    await queryInterface.addIndex('cart_items', ['user_id', 'product_id'], {
      name: 'uk_cart_user_product',
      unique: true,
      where: { is_deleted: false },
    });
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable('cart_items');
  },
};
