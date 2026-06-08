// LogisticsMethod 模型
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const LogisticsMethod = sequelize.define(
    'LogisticsMethod',
    {
      code: { type: DataTypes.STRING(16), primaryKey: true, allowNull: false },
      name: { type: DataTypes.STRING(32), allowNull: false },
      description: { type: DataTypes.STRING(255), allowNull: true },
      feeModifier: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, field: 'fee_modifier' },
      etaMinutes: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, field: 'eta_minutes' },
      isActive: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true, field: 'is_active' },
      isDeleted: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false, field: 'is_deleted' },
    },
    { tableName: 'logistics_methods', timestamps: true, paranoid: true, underscored: true }
  );

  LogisticsMethod.addScope('active', { where: { is_deleted: false } });
  return LogisticsMethod;
};
