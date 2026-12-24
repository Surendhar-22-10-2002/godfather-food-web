import { createSelector } from '@reduxjs/toolkit';
import { categories } from './data/categories';
import { menuItemMap, menuItems } from './data/menuData';

export const selectMenuItems = () => menuItems;

export const selectMenuItemById = (id) => menuItemMap[id];

export const selectCategories = () => categories;

export const selectFilteredMenu = createSelector(
  [(items) => items, (_items, filters) => filters],
  (items, { category = 'all', query = '', vegetarianOnly = false, newOnly = false, sort = 'menu' }) => {
    const q = query.trim().toLowerCase();
    let result = items.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (vegetarianOnly && !item.vegetarian) return false;
      if (newOnly && !(item.badges || []).includes('NEW')) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        String(item.id) === q ||
        item.categoryName.toLowerCase().includes(q)
      );
    });

    if (sort === 'price-asc') result = [...result].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') result = [...result].sort((a, b) => b.price - a.price);
    if (sort === 'name') result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    return result;
  },
);

export const selectGroupedMenu = createSelector([(items) => items], (items) => {
  const groups = {};
  for (const item of items) {
    if (!groups[item.category]) groups[item.category] = [];
    groups[item.category].push(item);
  }
  return groups;
});

export const formatPrice = (value) =>
  new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(Number(value) || 0);

export const getVariantLabel = (item, variant) => {
  if (!variant) return '';
  if (item.category === 'pizzas' || item.category === 'garlic-bread' || item.category === 'calzones') {
    return `${variant.label} pizza${item.id >= 41 ? '' : ''}`;
  }
  if (item.category === 'kebabs') return variant.label === 'Med' ? 'Medium' : 'Large';
  if (item.category === 'burgers') return variant.label === '¼lb' ? '¼lb' : '½lb';
  return variant.label;
};
