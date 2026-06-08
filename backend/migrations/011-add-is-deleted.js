'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // 兼容老库升级：补 is_deleted 字段，默认 0（false）
    const tables = [
      'users',
      'addresses',
      'regions',
      'categories',
      'products',
      'cart_items',
      'orders',
      'order_items',
      'logistics',
      'logistics_methods',
    ];
    for (const t of tables) {
      const desc = await queryInterface.describeTable(t).catch(() => null);
      if (!desc) continue;
      if (!desc.is_deleted) {
        await queryInterface.addColumn(t, 'is_deleted', {
          type: Sequelize.BOOLEAN,
          allowNull: false,
          defaultValue: false,
        });
        await queryInterface.addIndex(t, ['is_deleted'], {
          name: `idx_${t}_is_deleted_migration`,
        });
      }
    }
  },

  down: async (queryInterface) => {
    const tables = [
      'users', 'addresses', 'regions', 'categories', 'products',
      'cart_items', 'orders', 'order_items', 'logistics', 'logistics_methods',
    ];
    for (const t of tables) {
      await queryInterface.removeIndex(t, `idx_${t}_is_deleted_migration`).catch(() => null);
      await queryInterface.removeColumn(t, 'is_deleted').catch(() => null);
    }
  },
};
