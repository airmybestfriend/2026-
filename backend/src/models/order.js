// Order 模型
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Order = sequelize.define(
    'Order',
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      orderNo: { type: DataTypes.STRING(32), allowNull: false, field: 'order_no' },
      userId: { type: DataTypes.INTEGER, allowNull: false, field: 'user_id' },
      merchantId: { type: DataTypes.INTEGER, allowNull: true, field: 'merchant_id' },
      status: { type: DataTypes.STRING(24), allowNull: false, defaultValue: 'pending_payment', validate: { isIn: [['pending_payment', 'pending_shipment', 'shipped', 'delivered', 'completed', 'cancelled']] } },
      goodsAmount: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, field: 'goods_amount', validate: { min: 0 } },
      shippingFee: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, field: 'shipping_fee', validate: { min: 0 } },
      taxFee: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, field: 'tax_fee', validate: { min: 0 } },
      totalAmount: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, field: 'total_amount', validate: { min: 0 } },
      addressSnapshot: { type: DataTypes.TEXT, allowNull: false, field: 'address_snapshot',
        get() { const v = this.getDataValue('addressSnapshot'); try { return JSON.parse(v); } catch { return {}; } },
        set(v) { this.setDataValue('addressSnapshot', JSON.stringify(v)); },
      },
      logisticsMethod: { type: DataTypes.STRING(16), allowNull: false, field: 'logistics_method', validate: { isIn: [['air', 'sea']] } },
      region: { type: DataTypes.STRING(16), allowNull: false },
      expireAt: { type: DataTypes.TEXT, allowNull: true, field: 'expire_at' },
      paidAt: { type: DataTypes.TEXT, allowNull: true, field: 'paid_at' },
      shippedAt: { type: DataTypes.TEXT, allowNull: true, field: 'shipped_at' },
      deliveredAt: { type: DataTypes.TEXT, allowNull: true, field: 'delivered_at' },
      completedAt: { type: DataTypes.TEXT, allowNull: true, field: 'completed_at' },
      cancelledAt: { type: DataTypes.TEXT, allowNull: true, field: 'cancelled_at' },
      cancelReason: { type: DataTypes.STRING(255), allowNull: true, field: 'cancel_reason' },
      isDeleted: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false, field: 'is_deleted' },
    },
    { tableName: 'orders', timestamps: true, paranoid: true, underscored: true, defaultScope: { where: { is_deleted: false } } }
  );

  Order.addScope('active', { where: { is_deleted: false } });
  return Order;
};
