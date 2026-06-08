// OrderItem 模型
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const OrderItem = sequelize.define(
    'OrderItem',
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      orderId: { type: DataTypes.INTEGER, allowNull: false, field: 'order_id' },
      productId: { type: DataTypes.INTEGER, allowNull: false, field: 'product_id' },
      productName: { type: DataTypes.STRING(128), allowNull: false, field: 'product_name' },
      productCover: { type: DataTypes.STRING(255), allowNull: true, field: 'product_cover' },
      price: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 0 } },
      quantity: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1 } },
      subtotal: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 0 } },
      isDeleted: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false, field: 'is_deleted' },
    },
    { tableName: 'order_items', timestamps: true, paranoid: true, underscored: true, defaultScope: { where: { is_deleted: false } } }
  );

  OrderItem.addScope('active', { where: { is_deleted: false } });
  return OrderItem;
};
