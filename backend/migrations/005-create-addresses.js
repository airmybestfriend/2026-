'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('addresses', {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      user_id: { type: Sequelize.INTEGER, allowNull: false },
      receiver: { type: Sequelize.STRING(64), allowNull: false },
      phone: { type: Sequelize.STRING(32), allowNull: false },
      country: { type: Sequelize.STRING(16), allowNull: false },
      province: { type: Sequelize.STRING(64), allowNull: false },
      city: { type: Sequelize.STRING(64), allowNull: false },
      district: { type: Sequelize.STRING(64), allowNull: true },
      detail: { type: Sequelize.STRING(255), allowNull: false },
      zip_code: { type: Sequelize.STRING(16), allowNull: true },
      is_default: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
      is_deleted: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
      created_at: { type: Sequelize.TEXT, allowNull: false },
      updated_at: { type: Sequelize.TEXT, allowNull: false },
      deleted_at: { type: Sequelize.TEXT, allowNull: true },
    });

    await queryInterface.addIndex('addresses', ['user_id'], { name: 'idx_addresses_user' });
    await queryInterface.addIndex('addresses', ['is_deleted'], { name: 'idx_addresses_is_deleted' });
    await queryInterface.addIndex('addresses', ['user_id'], {
      name: 'uk_addresses_user_default',
      unique: true,
      where: { is_default: true, is_deleted: false },
    });
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable('addresses');
  },
};
