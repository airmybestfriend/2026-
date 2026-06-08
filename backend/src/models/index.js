// 模型入口：实例化 Sequelize + 注册所有模型 + 配置关联
const { Sequelize } = require('sequelize');
const config = require('../config/sequelize');

const env = process.env.NODE_ENV || 'development';
const dbConfig = config[env];

const sequelize = new Sequelize({
  dialect: dbConfig.dialect,
  storage: dbConfig.storage,
  logging: dbConfig.logging,
  define: {
    timestamps: true,
    underscored: true,
    paranoid: true,
  },
});

// 引入所有模型
const User = require('./user')(sequelize);
const Address = require('./address')(sequelize);
const Region = require('./region')(sequelize);
const Category = require('./category')(sequelize);
const Product = require('./product')(sequelize);
const CartItem = require('./cartItem')(sequelize);
const Order = require('./order')(sequelize);
const OrderItem = require('./orderItem')(sequelize);
const Logistics = require('./logistics')(sequelize);
const LogisticsMethod = require('./logisticsMethod')(sequelize);

// 配置关联
// User ↔ Address (1:n)
User.hasMany(Address, { foreignKey: 'user_id', as: 'addresses' });
Address.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// User ↔ CartItem (1:n)
User.hasMany(CartItem, { foreignKey: 'user_id', as: 'cartItems' });
CartItem.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// User ↔ Order (1:n)
User.hasMany(Order, { foreignKey: 'user_id', as: 'orders' });
Order.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// User(merchant) ↔ Product (1:n)
User.hasMany(Product, { foreignKey: 'merchant_id', as: 'products' });
Product.belongsTo(User, { foreignKey: 'merchant_id', as: 'merchant' });

// Category ↔ Category (自关联)
Category.hasMany(Category, { foreignKey: 'parent_id', as: 'children' });
Category.belongsTo(Category, { foreignKey: 'parent_id', as: 'parent' });

// Category ↔ Product (1:n)
Category.hasMany(Product, { foreignKey: 'category_id', as: 'products' });
Product.belongsTo(Category, { foreignKey: 'category_id', as: 'category' });

// Product ↔ CartItem (1:n)
Product.hasMany(CartItem, { foreignKey: 'product_id', as: 'cartItems' });
CartItem.belongsTo(Product, { foreignKey: 'product_id', as: 'product' });

// Order ↔ OrderItem (1:n)
Order.hasMany(OrderItem, { foreignKey: 'order_id', as: 'items' });
OrderItem.belongsTo(Order, { foreignKey: 'order_id', as: 'order' });

// Order ↔ Logistics (1:1)
Order.hasOne(Logistics, { foreignKey: 'order_id', as: 'logistics' });
Logistics.belongsTo(Order, { foreignKey: 'order_id', as: 'order' });

// Product ↔ OrderItem
Product.hasMany(OrderItem, { foreignKey: 'product_id', as: 'orderItems' });
OrderItem.belongsTo(Product, { foreignKey: 'product_id', as: 'product' });

// LogisticsMethod ↔ Logistics (1:n)
LogisticsMethod.hasMany(Logistics, { foreignKey: 'method', as: 'logistics' });
Logistics.belongsTo(LogisticsMethod, { foreignKey: 'method', as: 'methodInfo' });

async function testConnection() {
  try {
    await sequelize.authenticate();
    console.log('[db] 数据库连接成功');
  } catch (err) {
    console.error('[db] 数据库连接失败：', err.message);
    throw err;
  }
}

module.exports = {
  sequelize,
  testConnection,
  User,
  Address,
  Region,
  Category,
  Product,
  CartItem,
  Order,
  OrderItem,
  Logistics,
  LogisticsMethod,
};
