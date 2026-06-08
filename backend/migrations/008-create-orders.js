'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('orders', {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      order_no: { type: Sequelize.STRING(32), allowNull: false },
      user_id: { type: Sequelize.INTEGER, allowNull: false },
      merchant_id: { type: Sequelize.INTEGER, allowNull: true },
      status: { type: Sequelize.STRING(24), allowNull: false, defaultValue: 'pending_payment' },
      goods_amount: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
      shipping_fee: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
      tax_fee: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
      total_amount: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
      address_snapshot: { type: Sequelize.TEXT, allowNull: false },
      logistics_method: { type: Sequelize.STRING(16), allowNull: false },
      region: { type: Sequelize.STRING(16), allowNull: false },
      expire_at: { type: Sequelize.TEXT, allowNull: true },
      paid_at: { type: Sequelize.TEXT, allowNull: true },
      shipped_at: { type: Sequelize.TEXT, allowNull: true },
      delivered_at: { type: Sequelize.TEXT, allowNull: true },
      completed_at: { type: Sequelize.TEXT, allowNull: true },
      cancelled_at: { type: Sequelize.TEXT, allowNull: true },
      cancel_reason: { type: Sequelize.STRING(255), allowNull: true },
      is_deleted: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
      created_at: { type: Sequelize.TEXT, allowNull: false },
      updated_at: { type: Sequelize.TEXT, allowNull: false },
      deleted_at: { type: Sequelize.TEXT, allowNull: true },
    });

    await queryInterface.addIndex('orders', ['user_id', 'status'], { name: 'idx_orders_user_status' });
    await queryInterface.addIndex('orders', ['merchant_id', 'status'], { name: 'idx_orders_merchant_status' });
    await queryInterface.addIndex('orders', ['status', 'expire_at'], { name: 'idx_orders_status_expire' });
    await queryInterface.addIndex('orders', ['region'], { name: 'idx_orders_region' });
    await queryInterface.addIndex('orders', ['is_deleted'], { name: 'idx_orders_is_deleted' });
    await queryInterface.addIndex('orders', ['order_no'], {
      name: 'uk_orders_order_no',
      unique: true,
      where: { is_deleted: false },
    });
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable('orders');
  },
};
