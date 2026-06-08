// 商品分类服务
const { Category } = require('../../models');

/**
 * 分类树（两级）
 */
async function getCategoryTree() {
  const all = await Category.scope('active').findAll({
    where: { is_active: 1 },
    order: [['sort_order', 'ASC'], ['id', 'ASC']],
  });
  const map = new Map();
  const roots = [];
  all.forEach((c) => {
    map.set(c.id, { id: c.id, name: c.name, parentId: c.parent_id, children: [] });
  });
  all.forEach((c) => {
    const node = map.get(c.id);
    if (c.parent_id) {
      const parent = map.get(c.parent_id);
      if (parent) parent.children.push(node);
      else roots.push(node);
    } else {
      roots.push(node);
    }
  });
  return roots;
}

module.exports = { getCategoryTree };
