'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('logistics_methods', {
      code: { type: Sequelize.STRING(16), primaryKey: true, allowNull: false },
      name: { type: Sequelize.STRING(32), allowNull: false },
      description: { type: Sequelize.STRING(255), allowNull: true },
      fee_modifier: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
      eta_minutes: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
      is_active: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: true },
      is_deleted: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
      created_at: { type: Sequelize.TEXT, allowNull: false },
      updated_at: { type: Sequelize.TEXT, allowNull: false },
      deleted_at: { type: Sequelize.TEXT, allowNull: true },
    });

    await queryInterface.addIndex('logistics_methods', ['is_deleted'], {
      name: 'idx_logistics_methods_is_deleted',
    });
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable('logistics_methods');
  },
};
