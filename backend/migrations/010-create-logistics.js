'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('logistics', {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      order_id: { type: Sequelize.INTEGER, allowNull: false },
      method: { type: Sequelize.STRING(16), allowNull: false },
      status: { type: Sequelize.STRING(24), allowNull: false, defaultValue: 'pending_shipment' },
      shipping_fee: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
      tracking_no: { type: Sequelize.STRING(64), allowNull: true },
      tracks: { type: Sequelize.TEXT, allowNull: false, defaultValue: '[]' },
      is_deleted: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
      created_at: { type: Sequelize.TEXT, allowNull: false },
      updated_at: { type: Sequelize.TEXT, allowNull: false },
      deleted_at: { type: Sequelize.TEXT, allowNull: true },
    });

    await queryInterface.addIndex('logistics', ['is_deleted'], { name: 'idx_logistics_is_deleted' });
    await queryInterface.addIndex('logistics', ['order_id'], {
      name: 'uk_logistics_order',
      unique: true,
      where: { is_deleted: false },
    });
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable('logistics');
  },
};
