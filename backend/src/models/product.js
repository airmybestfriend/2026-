// Product 模型
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Product = sequelize.define(
    'Product',
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      name: { type: DataTypes.STRING(128), allowNull: false },
      description: { type: DataTypes.TEXT, allowNull: true },
      price: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 0 } },
      stock: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, validate: { min: 0 } },
      region: { type: DataTypes.STRING(16), allowNull: false, validate: { isIn: [['CN', 'OVERSEAS']] } },
      categoryId: { type: DataTypes.INTEGER, allowNull: false, field: 'category_id' },
      merchantId: { type: DataTypes.INTEGER, allowNull: false, field: 'merchant_id' },
      cover: { type: DataTypes.STRING(255), allowNull: true },
      images: { type: DataTypes.TEXT, allowNull: true,
        get() { const v = this.getDataValue('images'); if (!v) return []; try { return JSON.parse(v); } catch { return []; } },
        set(v) { this.setDataValue('images', JSON.stringify(v || [])); },
      },
      status: { type: DataTypes.STRING(16), allowNull: false, defaultValue: 'pending', validate: { isIn: [['pending', 'on_shelf', 'off_shelf', 'rejected']] } },
      reviewReason: { type: DataTypes.STRING(255), allowNull: true, field: 'review_reason' },
      salesCount: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, field: 'sales_count', validate: { min: 0 } },
      isFeatured: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false, field: 'is_featured' },
      isDeleted: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false, field: 'is_deleted' },
    },
    { tableName: 'products', timestamps: true, paranoid: true, underscored: true, defaultScope: { where: { is_deleted: false } } }
  );

  Product.addScope('active', { where: { is_deleted: false } });
  return Product;
};
