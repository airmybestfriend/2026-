// 业务服务层入口：统一导出所有 service
// 后续 controller 仅引用本入口，避免深路径 import

const userService = require('./user/user.service');
const authService = require('./auth/auth.service');
const productService = require('./product/product.service');
const categoryService = require('./category/category.service');
const regionService = require('./region/region.service');
const addressService = require('./user/address.service');
const cartService = require('./cart/cart.service');
const orderService = require('./order/order.service');
const logisticsService = require('./logistics/logistics.service');
const merchantService = require('./merchant/merchant.service');
const adminService = require('./admin/admin.service');

module.exports = {
  userService,
  authService,
  productService,
  categoryService,
  regionService,
  addressService,
  cartService,
  orderService,
  logisticsService,
  merchantService,
  adminService,
};
