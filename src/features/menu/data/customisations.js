import { menuItemMap } from './menuData';

// "Make Your Bite" add-ons printed on the menu (not numbered menu items).
export const burgerAddons = [
  { key: 'toasted-bun', name: 'Toasted Bun Base', price: 3.99 },
  { key: 'beef-patty', name: 'Beef Patty', price: 1.99 },
  { key: 'chicken-fillet', name: 'Chicken Fillet', price: 1.95 },
  { key: 'gourmet-steak', name: 'Gourmet Steak', price: 4.5 },
  { key: 'grilled-chicken', name: 'Grilled Chicken', price: 4.99 },
  { key: 'tandoori-chicken', name: 'Tandoori Chicken', price: 4.99 },
  { key: 'fried-egg', name: 'Fried Egg', price: 1.99 },
  { key: 'bacon-strips', name: 'Bacon Strips', price: 0.99 },
  { key: 'fried-onion', name: 'Fried Onion', price: 0.99 },
  { key: 'fried-mushroom', name: 'Fried Mushroom', price: 0.95 },
  { key: 'halloumi-cheese', name: 'Halloumi Cheese', price: 1.49 },
  { key: 'cheddar-mozzarella', name: 'Cheddar & Mozzarella', price: 0.25 },
];

const pizzaAddonIds = [41, 42];

export function getExtrasForItem(item, variant) {
  if (!item) return [];
  if (item.category === 'pizzas' && item.id <= 40) {
    return pizzaAddonIds
      .map((id) => {
        const addon = menuItemMap[id];
        if (!addon) return null;
        const priceOption = addon.variants.find((v) => v.label === variant?.label) || addon.variants[0];
        if (!priceOption) return null;
        return {
          key: `pizza-${id}`,
          name: `${addon.name}${variant?.label ? ` (${variant.label})` : ''}`,
          price: priceOption.price,
          description: id === 42 ? 'Tell us your topping in the kitchen note below.' : addon.description,
        };
      })
      .filter(Boolean);
  }
  if (item.category === 'burgers' || item.category === 'gourmet-burgers') {
    return burgerAddons.map((addon) => ({ ...addon }));
  }
  return [];
}
