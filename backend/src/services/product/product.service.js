// 商品服务：列表、详情、首页推荐、关键字搜索
const { Op } = require('sequelize');
const { Product, Category } = require('../../models');
const BizError = require('../../utils/bizError');
const { normalizePagination } = require('../_common');

/**
 * 商品列表（公开）
 * @param {object} query { keyword?, categoryId?, region?, status?, page?, pageSize?, sortBy?, sortOrder? }
 */
async function listProducts(query) {
  const { page, pageSize, limit, offset } = normalizePagination(query);
  const where = { status: query.status || 'on_shelf' };

  if (query.region) where.region = query.region;
  if (query.categoryId) where.category_id = query.categoryId;
  if (query.keyword) {
    where.name = { [Op.like]: `%${query.keyword}%` };
  }

  const order = [];
  if (query.sortBy === 'price') order.push(['price', query.sortOrder === 'asc' ? 'ASC' : 'DESC']);
  else order.push(['created_at', 'DESC']);

  const { rows, count } = await Product.scope('active').findAndCountAll({
    where,
    limit,
    offset,
    order,
  });
  return { list: rows, pagination: { page, pageSize, total: count, totalPages: Math.ceil(count / pageSize) } };
}

/**
 * 商品详情
 * @param {number} id
 */
async function getProduct(id) {
  const product = await Product.scope('active').findByPk(id, {
    include: [{ model: Category, as: 'category' }],
  });
  if (!product) {
    throw new BizError(1004, '商品不存在', null, 404);
  }
  return product;
}

/**
 * 首页推荐：按 is_featured + sales_count 排序
 * @param {object} query { region?, limit? }
 */
async function listFeatured(query) {
  const limit = Math.min(parseInt(query.limit, 10) || 10, 50);
  const where = { status: 'on_shelf', is_featured: 1 };
  if (query.region) where.region = query.region;
  return Product.scope('active').findAll({
    where,
    limit,
    order: [['sales_count', 'DESC']],
  });
}

module.exports = { listProducts, getProduct, listFeatured };
