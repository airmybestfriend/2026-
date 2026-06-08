// 路由配置：用户端、商家端、管理员端三套路由
import { createRouter, createWebHistory } from 'vue-router';

const routes = [
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/auth/Login.vue'),
    meta: { title: '登录', public: true },
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('@/views/auth/Register.vue'),
    meta: { title: '注册', public: true },
  },
  {
    path: '/',
    redirect: '/home',
  },
  // 用户端
  {
    path: '/home',
    component: () => import('@/layouts/UserLayout.vue'),
    meta: { role: 'user' },
    children: [
      {
        path: '',
        name: 'home',
        component: () => import('@/views/user/Home.vue'),
        meta: { title: '首页' },
      },
      {
        path: 'products',
        name: 'products',
        component: () => import('@/views/user/Products.vue'),
        meta: { title: '商品列表' },
      },
      {
        path: 'products/:id',
        name: 'product-detail',
        component: () => import('@/views/user/ProductDetail.vue'),
        meta: { title: '商品详情' },
      },
      {
        path: 'cart',
        name: 'cart',
        component: () => import('@/views/user/Cart.vue'),
        meta: { title: '购物车' },
      },
      {
        path: 'orders',
        name: 'orders',
        component: () => import('@/views/user/Orders.vue'),
        meta: { title: '我的订单' },
      },
      {
        path: 'profile',
        name: 'profile',
        component: () => import('@/views/user/Profile.vue'),
        meta: { title: '个人中心' },
      },
    ],
  },
  // 商家端
  {
    path: '/merchant',
    component: () => import('@/layouts/MerchantLayout.vue'),
    meta: { role: 'merchant' },
    children: [
      {
        path: '',
        redirect: '/merchant/products',
      },
      {
        path: 'products',
        name: 'merchant-products',
        component: () => import('@/views/merchant/Products.vue'),
        meta: { title: '商品管理' },
      },
      {
        path: 'orders',
        name: 'merchant-orders',
        component: () => import('@/views/merchant/Orders.vue'),
        meta: { title: '订单管理' },
      },
    ],
  },
  // 管理员端
  {
    path: '/admin',
    component: () => import('@/layouts/AdminLayout.vue'),
    meta: { role: 'admin' },
    children: [
      {
        path: '',
        redirect: '/admin/overview',
      },
      {
        path: 'overview',
        name: 'admin-overview',
        component: () => import('@/views/admin/Overview.vue'),
        meta: { title: '系统概览' },
      },
      {
        path: 'users',
        name: 'admin-users',
        component: () => import('@/views/admin/Users.vue'),
        meta: { title: '用户管理' },
      },
      {
        path: 'review',
        name: 'admin-review',
        component: () => import('@/views/admin/Review.vue'),
        meta: { title: '商品审核' },
      },
      {
        path: 'orders',
        name: 'admin-orders',
        component: () => import('@/views/admin/Orders.vue'),
        meta: { title: '订单监控' },
      },
    ],
  },
  // 404
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFound.vue'),
    meta: { title: '页面不存在', public: true },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
