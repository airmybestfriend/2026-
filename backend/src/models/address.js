// Address 模型
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Address = sequelize.define(
    'Address',
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      userId: { type: DataTypes.INTEGER, allowNull: false, field: 'user_id' },
      receiver: { type: DataTypes.STRING(64), allowNull: false },
      phone: { type: DataTypes.STRING(32), allowNull: false },
      country: { type: DataTypes.STRING(16), allowNull: false },
      province: { type: DataTypes.STRING(64), allowNull: false },
      city: { type: DataTypes.STRING(64), allowNull: false },
      district: { type: DataTypes.STRING(64), allowNull: true },
      detail: { type: DataTypes.STRING(255), allowNull: false },
      zipCode: { type: DataTypes.STRING(16), allowNull: true, field: 'zip_code' },
      isDefault: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false, field: 'is_default' },
      isDeleted: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false, field: 'is_deleted' },
    },
    { tableName: 'addresses', timestamps: true, paranoid: true, underscored: true, defaultScope: { where: { is_deleted: false } } }
  );

  Address.addScope('active', { where: { is_deleted: false } });
  return Address;
};
