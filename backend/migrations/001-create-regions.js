'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('regions', {
      code: { type: Sequelize.STRING(16), primaryKey: true, allowNull: false },
      name: { type: Sequelize.STRING(64), allowNull: false },
      is_overseas: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
      shipping_rule: { type: Sequelize.TEXT, allowNull: false },
      tax_rate: { type: Sequelize.STRING(16), allowNull: false, defaultValue: '0.0000' },
      sort_order: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
      is_active: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: true },
      is_deleted: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
      created_at: { type: Sequelize.TEXT, allowNull: false },
      updated_at: { type: Sequelize.TEXT, allowNull: false },
      deleted_at: { type: Sequelize.TEXT, allowNull: true },
    });

    await queryInterface.addIndex('regions', ['is_deleted'], { name: 'idx_regions_is_deleted' });
    await queryInterface.addIndex('regions', ['is_active', 'sort_order'], { name: 'idx_regions_active_sort' });
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable('regions');
  },
};
