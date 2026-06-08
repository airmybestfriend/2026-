'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('categories', {
      id: { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      name: { type: Sequelize.STRING(64), allowNull: false },
      code: { type: Sequelize.STRING(32), allowNull: false },
      parent_id: { type: Sequelize.INTEGER, allowNull: true },
      level: { type: Sequelize.INTEGER, allowNull: false },
      sort_order: { type: Sequelize.INTEGER, allowNull: false, defaultValue: 0 },
      is_active: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: true },
      is_deleted: { type: Sequelize.BOOLEAN, allowNull: false, defaultValue: false },
      created_at: { type: Sequelize.TEXT, allowNull: false },
      updated_at: { type: Sequelize.TEXT, allowNull: false },
      deleted_at: { type: Sequelize.TEXT, allowNull: true },
    });

    await queryInterface.addIndex('categories', ['parent_id'], { name: 'idx_categories_parent' });
    await queryInterface.addIndex('categories', ['level'], { name: 'idx_categories_level' });
    await queryInterface.addIndex('categories', ['is_deleted'], { name: 'idx_categories_is_deleted' });
    await queryInterface.addIndex('categories', ['code'], {
      name: 'uk_categories_code',
      unique: true,
      where: { is_deleted: false },
    });
  },

  down: async (queryInterface) => {
    await queryInterface.dropTable('categories');
  },
};
