// Logistics 模型
const { DataTypes } = require('sequelize');

module.exports = (sequelize) => {
  const Logistics = sequelize.define(
    'Logistics',
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      orderId: { type: DataTypes.INTEGER, allowNull: false, field: 'order_id' },
      method: { type: DataTypes.STRING(16), allowNull: false },
      status: { type: DataTypes.STRING(24), allowNull: false, defaultValue: 'pending_shipment' },
      shippingFee: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0, field: 'shipping_fee', validate: { min: 0 } },
      trackingNo: { type: DataTypes.STRING(64), allowNull: true, field: 'tracking_no' },
      tracks: { type: DataTypes.TEXT, allowNull: false, defaultValue: '[]',
        get() { const v = this.getDataValue('tracks'); try { return JSON.parse(v || '[]'); } catch { return []; } },
        set(v) { this.setDataValue('tracks', JSON.stringify(v || [])); },
      },
      isDeleted: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false, field: 'is_deleted' },
    },
    { tableName: 'logistics', timestamps: true, paranoid: true, underscored: true, defaultScope: { where: { is_deleted: false } } }
  );

  Logistics.addScope('active', { where: { is_deleted: false } });
  return Logistics;
};
