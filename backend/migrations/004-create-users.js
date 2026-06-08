'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('users', {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      account: { type: Sequelize.STRING(255), allowNull: false },
      password_hash: { type: Sequelize.STRING(255), allowNull: false },
      nickname: { type: Sequelize.STRING(64), allowNull: false },
      avatar: { type: Sequelize.STRING(255), allowNull: true },
      phone: { type: Sequelize.STRING(32), allowNull: true },
      role: { type: Sequelize.STRING(16), allowNull: false },
      region: { type: Sequelize.STRING(16), allowNull: false },
      status: { type: Sequelize.STRING(16), allowNull: false, defaultValue: 'active' },
      last_login_at: { type: Sequelize.TEXT, allowNull: true },
      is_deleted: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
      created_at: { type: Sequelize.TEXT, allowNull: false },
      updated_at: { type: Sequelize.TEXT, allowNull: false },
      deleted_at: { type: Sequelize.TEXT, allowNull: true },
    });

    await queryInterface.addIndex('users', ['role'], { name: 'idx_users_role' });
    await queryInterface.addIndex('users', ['region'], { name: 'idx_users_region' });
    await queryInterface.addIndex('users', ['status', 'role'], { name: 'idx_users_status_role' });
    await queryInterface.addIndex('users', ['is_deleted'], { name: 'idx_users_is_deleted' });
    await queryInterface.addIndex('users', ['account'], {
      name: 'uk_users_account_active',
      unique: true,
      where: { is_deleted: false },
    });
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable('users');
  },
};
