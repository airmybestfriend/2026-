// Category 模型（自关联 + 与 Product 关联）
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Category = sequelize.define(
    'Category',
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      name: { type: DataTypes.STRING(64), allowNull: false },
      code: { type: DataTypes.STRING(32), allowNull: false },
      parentId: { type: DataTypes.INTEGER, allowNull: true, field: 'parent_id' },
      level: { type: DataTypes.INTEGER, allowNull: false, validate: { isIn: [[1, 2]] } },
      sortOrder: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, field: 'sort_order' },
      isActive: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true, field: 'is_active' },
      isDeleted: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false, field: 'is_deleted' },
    },
    { tableName: 'categories', timestamps: true, paranoid: true, underscored: true }
  );

  Category.addScope('active', { where: { is_deleted: false } });
  return Category;
};
