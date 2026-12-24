import { menuItemMap } from './menuData';

const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);
const pick = (key, label, from, count = 1) => ({ key, label, from, count });

const PIZZAS = range(1, 40);
const GARLIC_BREADS = range(43, 47);
const CURRIES = range(175, 187);
const RICES = range(188, 195);
const NAANS = range(200, 203);
const BIRYANIS = range(196, 199);
const SIDES = range(125, 153);
const DESSERTS = range(204, 209);
const CANS = [211];

const itemOptionLabel = (id) => {
  const item = menuItemMap[id];
  return item ? `#${item.id} ${item.name}` : `Item ${id}`;
};

export const offerGroups = [
  { id: 'pizza-burger', title: 'Pizza & Burger Deals', range: 'Offers 1–5' },
  { id: 'feasts', title: 'Feasts & Sharing Combos', range: 'Offers 6–9' },
  { id: 'indian', title: 'Indian Kitchen Specials', range: 'Offers 10–13' },
];

export const offers = [
  {
    id: 'offer-1',
    number: 1,
    group: 'pizza-burger',
    title: 'Pizza Trio',
    price: 28.99,
    description: 'Any 3 × 10" pizzas of your choice & 2 portions of French fries.',
    includes: ['3 × 10" pizzas', '2 portions of French fries'],
    steps: [
      pick('pizza1', 'Choose 10" pizza 1', PIZZAS),
      pick('pizza2', 'Choose 10" pizza 2', PIZZAS),
      pick('pizza3', 'Choose 10" pizza 3', PIZZAS),
    ],
    image: '/images/menu/pizza.webp',
  },
  {
    id: 'offer-2',
    number: 2,
    group: 'pizza-burger',
    title: 'Pizza Trio Plus',
    price: 31.99,
    description: 'Any 3 × 10" pizzas · any garlic bread · 2 fries & 1.5Ltr bottle of Coke.',
    includes: ['3 × 10" pizzas', 'Any garlic bread', '2 fries', '1.5Ltr bottle of Coke'],
    steps: [
      pick('pizza1', 'Choose 10" pizza 1', PIZZAS),
      pick('pizza2', 'Choose 10" pizza 2', PIZZAS),
      pick('pizza3', 'Choose 10" pizza 3', PIZZAS),
      pick('garlic', 'Choose garlic bread', GARLIC_BREADS),
    ],
    image: '/images/menu/pizza-slices.webp',
  },
  {
    id: 'offer-3',
    number: 3,
    group: 'pizza-burger',
    title: 'Big Pizza Trio',
    price: 36.99,
    description: 'Any 3 × 12" pizzas · any garlic bread · 2 fries & 1.5Ltr bottle of Coke.',
    includes: ['3 × 12" pizzas', 'Any garlic bread', '2 fries', '1.5Ltr bottle of Coke'],
    steps: [
      pick('pizza1', 'Choose 12" pizza 1', PIZZAS),
      pick('pizza2', 'Choose 12" pizza 2', PIZZAS),
      pick('pizza3', 'Choose 12" pizza 3', PIZZAS),
      pick('garlic', 'Choose garlic bread', GARLIC_BREADS),
    ],
    image: '/images/menu/pizza.webp',
  },
  {
    id: 'offer-4',
    number: 4,
    group: 'pizza-burger',
    title: 'Burger Duo',
    price: 16.99,
    description: 'Any 2 × ¼lb burgers (beef, cheese or chicken) · 2 fries & 2 cans of drink.',
    includes: ['2 × ¼lb burgers (beef, cheese or chicken)', '2 portions of fries', '2 cans of drink'],
    steps: [
      pick('burger1', 'Choose ¼lb burger 1', [67, 68, 71]),
      pick('burger2', 'Choose ¼lb burger 2', [67, 68, 71]),
    ],
    image: '/images/menu/burger.webp',
  },
  {
    id: 'offer-5',
    number: 5,
    group: 'pizza-burger',
    title: 'Pizza & Doner Combo',
    price: 23.99,
    description: 'Any 10" pizza & 2 × medium doner meat & chips, served with fresh salad & sauce.',
    includes: ['Any 10" pizza', '2 × medium doner meat & chips', 'Fresh salad & sauce'],
    steps: [pick('pizza', 'Choose 10" pizza', PIZZAS)],
    image: '/images/menu/kebab.webp',
  },
  {
    id: 'offer-6',
    number: 6,
    group: 'feasts',
    title: 'The Family Table',
    price: 41.99,
    description: 'Any 2 × 12" pizzas · any 12" garlic bread · large cheesy chips (134) & 1.5Ltr soft drink (212).',
    includes: ['2 × 12" pizzas', 'Any 12" garlic bread', 'Large cheesy chips', '1.5Ltr soft drink'],
    steps: [
      pick('pizza1', 'Choose 12" pizza 1', PIZZAS),
      pick('pizza2', 'Choose 12" pizza 2', PIZZAS),
      pick('garlic', 'Choose 12" garlic bread', GARLIC_BREADS),
    ],
    image: '/images/hero/hero-feast.webp',
  },
  {
    id: 'offer-7',
    number: 7,
    group: 'feasts',
    title: 'Grill Night For Two',
    price: 27.99,
    description: 'Mixed Grill (85) · Grilled Chicken (83) · any 2 side orders & 1.5Ltr bottle of soft drink (212).',
    includes: ['Mixed Grill', 'Grilled Chicken', 'Any 2 side orders', '1.5Ltr bottle of soft drink'],
    steps: [
      pick('side1', 'Choose side order 1', SIDES),
      pick('side2', 'Choose side order 2', SIDES),
    ],
    image: '/images/menu/grill.webp',
  },
  {
    id: 'offer-8',
    number: 8,
    group: 'feasts',
    title: 'Fusion Feast',
    price: 26.99,
    description: 'Any 12" pizza · Butter Chicken (175) · garlic naan (201) or rice · fries · Gulab Jamun (204). Serves 2–3.',
    includes: ['Any 12" pizza', 'Butter Chicken', 'Garlic naan or rice', 'Fries', 'Gulab Jamun', 'Serves 2–3'],
    steps: [
      pick('pizza', 'Choose 12" pizza', PIZZAS),
      pick('riceOrNaan', 'Choose garlic naan or rice', [201, ...RICES]),
    ],
    image: '/images/menu/feast.webp',
  },
  {
    id: 'offer-9',
    number: 9,
    group: 'feasts',
    title: 'Midweek Mix',
    price: 25.5,
    description: 'Any 10" pizza · any curry (175–187) · rice or naan · 2 cans (211) or dessert (204–209). Serves 2 people.',
    includes: ['Any 10" pizza', 'Any curry', 'Rice or naan', '2 cans or dessert', 'Serves 2 people'],
    steps: [
      pick('pizza', 'Choose 10" pizza', PIZZAS),
      pick('curry', 'Choose curry', CURRIES),
      pick('riceOrNaan', 'Choose rice or naan', [...RICES, ...NAANS]),
      pick('cansOrDessert', 'Choose 2 cans or a dessert', [...CANS, ...DESSERTS]),
    ],
    image: '/images/menu/feast.webp',
  },
  {
    id: 'offer-10',
    number: 10,
    group: 'indian',
    title: 'Tandoori Night (For 2)',
    price: 19.99,
    description: 'Half Tandoori Chicken (167) · Chicken Pakora (160) · 2 naan (200–203) · Jeera Rice (189) · 2 cans (211).',
    includes: ['Half Tandoori Chicken', 'Chicken Pakora', '2 naan', 'Jeera Rice', '2 cans'],
    steps: [
      pick('naan1', 'Choose naan 1', NAANS),
      pick('naan2', 'Choose naan 2', NAANS),
    ],
    image: '/images/menu/grill.webp',
  },
  {
    id: 'offer-11',
    number: 11,
    group: 'indian',
    title: 'Curry House Classic',
    price: 24.99,
    description: 'Any 2 curries (175–187) · 2 rice (188–195) · 2 naan (200–203) · papadums & pickle tray. Serves 2.',
    includes: ['2 curries', '2 rice', '2 naan', 'Papadums & pickle tray', 'Serves 2'],
    steps: [
      pick('curry1', 'Choose curry 1', CURRIES),
      pick('curry2', 'Choose curry 2', CURRIES),
      pick('rice1', 'Choose rice 1', RICES),
      pick('rice2', 'Choose rice 2', RICES),
      pick('naan1', 'Choose naan 1', NAANS),
      pick('naan2', 'Choose naan 2', NAANS),
    ],
    image: '/images/menu/biryani.webp',
  },
  {
    id: 'offer-12',
    number: 12,
    group: 'indian',
    title: 'Biryani Box (For 1)',
    price: 16.99,
    description: 'Complete box meal! Any biryani (196–199) · Chicken Pakora (160) · papadum, pickle tray & can (211).',
    includes: ['Any biryani', 'Chicken Pakora', 'Papadum, pickle tray & can'],
    steps: [pick('biryani', 'Choose your biryani', BIRYANIS)],
    image: '/images/menu/biryani.webp',
  },
  {
    id: 'offer-13',
    number: 13,
    group: 'indian',
    title: 'Biryani Box (For 2)',
    price: 21.99,
    description: 'Any 2 biryani (196–199) · Chicken & Veg Pakora (160, 161) · papadum, pickle tray & 2 cans (211).',
    includes: ['2 biryanis', 'Chicken & Veg Pakora', 'Papadum, pickle tray & 2 cans'],
    steps: [
      pick('biryani1', 'Choose biryani 1', BIRYANIS),
      pick('biryani2', 'Choose biryani 2', BIRYANIS),
    ],
    image: '/images/menu/biryani.webp',
  },
];

// Offer 14 appears in the source PDF variant alongside the 13 offers above.
// It is kept separately as a weekend-only special and clearly labelled.
export const weekendOffer = {
  id: 'offer-14',
  number: 14,
  group: 'indian',
  title: 'The Dum Biryani Feast',
  price: 12.99,
  weekendOnly: true,
  description:
    'Dum Biryani (choice of chicken or lamb) · papadum · raita · Gulab Jamun. One person, one pot, one price. Friday to Sunday only — limited pots each night, pre-order recommended.',
  includes: ['Dum Biryani — chicken or lamb', 'Papadum', 'Raita', 'Gulab Jamun'],
  steps: [pick('biryani', 'Choose chicken or lamb Dum Biryani', [196, 197])],
  image: '/images/menu/biryani.webp',
};

export const munchBoxOptions = [
  {
    id: 'munch-1',
    number: 'Option 1',
    title: 'Munch Box — Option 1',
    price: 11.99,
    description: 'Any ¼lb burger with chips, doner meat, can of Pepsi & garlic mayo.',
    includes: ['Any ¼lb burger', 'Chips', 'Doner meat', 'Can of Pepsi', 'Garlic mayo'],
    steps: [pick('burger', 'Choose your ¼lb burger', [67, 68, 69, 70, 71, 72, 73, 74, 75, 76])],
    image: '/images/menu/burger.webp',
  },
  {
    id: 'munch-2',
    number: 'Option 2',
    title: 'Munch Box — Option 2',
    price: 11.99,
    description: 'Any wrap with curly fries or chips, onion rings, can of Pepsi & garlic mayo.',
    includes: ['Any wrap', 'Curly fries or chips', 'Onion rings', 'Can of Pepsi', 'Garlic mayo'],
    steps: [pick('wrap', 'Choose your wrap', range(88, 102))],
    image: '/images/menu/wrap.webp',
  },
  {
    id: 'munch-3',
    number: 'Option 3',
    title: 'Munch Box — Option 3',
    price: 11.99,
    description: 'Any 10" pizza served with chips, garlic mayo & chocolate fudge cake.',
    includes: ['Any 10" pizza', 'Chips', 'Garlic mayo', 'Chocolate fudge cake'],
    steps: [pick('pizza', 'Choose your 10" pizza', PIZZAS)],
    image: '/images/menu/pizza.webp',
  },
];

export const allConfigurableDeals = [...offers, weekendOffer, ...munchBoxOptions];

export const dealMap = Object.fromEntries(allConfigurableDeals.map((deal) => [deal.id, deal]));

export const getDealOptions = (step) => step.from.map((id) => ({ value: String(id), label: itemOptionLabel(id) }));
