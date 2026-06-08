// User 模型
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const User = sequelize.define(
    'User',
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      account: { type: DataTypes.STRING(255), allowNull: false },
      passwordHash: { type: DataTypes.STRING(255), allowNull: false, field: 'password_hash' },
      nickname: { type: DataTypes.STRING(64), allowNull: false },
      avatar: { type: DataTypes.STRING(255), allowNull: true },
      phone: { type: DataTypes.STRING(32), allowNull: true },
      role: { type: DataTypes.STRING(16), allowNull: false, validate: { isIn: [['user', 'merchant', 'admin']] } },
      region: { type: DataTypes.STRING(16), allowNull: false, validate: { isIn: [['CN', 'OVERSEAS']] } },
      status: { type: DataTypes.STRING(16), allowNull: false, defaultValue: 'active', validate: { isIn: [['active', 'disabled']] } },
      lastLoginAt: { type: DataTypes.TEXT, allowNull: true, field: 'last_login_at' },
      isDeleted: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false, field: 'is_deleted' },
    },
    {
      tableName: 'users',
      timestamps: true,
      paranoid: true,
      underscored: true,
      defaultScope: { where: { is_deleted: false } },
    }
  );

  User.addScope('active', { where: { is_deleted: false } });
  User.addScope('all', {});

  return User;
};
