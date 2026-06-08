// Region 模型
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Region = sequelize.define(
    'Region',
    {
      code: { type: DataTypes.STRING(16), primaryKey: true, allowNull: false },
      name: { type: DataTypes.STRING(64), allowNull: false },
      isOverseas: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false, field: 'is_overseas' },
      shippingRule: { type: DataTypes.TEXT, allowNull: false, field: 'shipping_rule',
        get() { const v = this.getDataValue('shippingRule'); try { return JSON.parse(v); } catch { return {}; } },
        set(v) { this.setDataValue('shippingRule', JSON.stringify(v)); },
      },
      taxRate: { type: DataTypes.STRING(16), allowNull: false, defaultValue: '0.0000', field: 'tax_rate' },
      sortOrder: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, field: 'sort_order' },
      isActive: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true, field: 'is_active' },
      isDeleted: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false, field: 'is_deleted' },
    },
    { tableName: 'regions', timestamps: true, paranoid: true, underscored: true }
  );

  Region.addScope('active', { where: { is_deleted: false } });
  Region.addScope('all', {});

  return Region;
};
