import { categoryMap, categoryVisual } from './categories';
import { menuPart1 } from './menuPart1';
import { menuPart2 } from './menuPart2';
import { menuPart3 } from './menuPart3';
import { menuPart4 } from './menuPart4';

const withImages = (items) =>
  items.map((item) => ({
    ...item,
    categoryName: categoryMap[item.category]?.name || item.category,
    image: `/images/menu/${String(item.imageKey || categoryVisual[item.category] || 'spread').replace(/\.webp$/i, '')}.webp`,
  }));

export const menuItems = withImages([...menuPart1, ...menuPart2, ...menuPart3, ...menuPart4]);

export const menuItemMap = Object.fromEntries(menuItems.map((item) => [item.id, item]));

export const featuredItemIds = [25, 32, 64, 82, 85, 87, 102, 175];

export const verificationItems = menuItems.filter((item) => item.needsVerification);

export const vegetarianItems = menuItems.filter((item) => item.vegetarian);
