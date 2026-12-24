import { makeItem, p } from './helpers';

// Items 160–213: The Indian Kitchen, Rice, Dum Biryani, Naan, Desserts, Drinks
export const menuPart4 = [
  makeItem(160, 'starters', 'Chicken Pakora', p(4.9), 'Served with our house sauce or mayo.'),
  makeItem(161, 'starters', 'Veg Pakora', p(4.5), 'Served with mayo.', { v: true }),
  makeItem(162, 'starters', 'Chicken 65', p(4.99), 'South Indian fried chicken, papadum & pickle.', { badges: ['HOUSE'] }),
  makeItem(163, 'starters', 'Tawa Fish', p(6.5), 'Griddled spiced fish, served with mayo.'),
  makeItem(164, 'starters', 'Godfather Sharing Platter', p(9.9), 'Chicken pakora, veg pakora, papadums & dips.', { badges: ['TO SHARE'] }),
  makeItem(165, 'starters', 'Chicken Soup', p(3.9), ''),
  makeItem(166, 'starters', 'Pappadam & Pickles', p(3.99), '', { v: true }),

  makeItem(167, 'tandoori', 'Tandoori Chicken', [
    { label: 'Qtr', price: 5.99 },
    { label: 'Half', price: 8.99 },
    { label: 'Full', price: 11.99 },
  ], '', { badges: ['HOUSE'] }),
  makeItem(168, 'tandoori', 'Tandoori Lamb Chops', p(7.9), 'One portion.'),
  makeItem(169, 'tandoori', 'Tandoori Beef', p(7.5), '5 pieces.'),
  makeItem(170, 'tandoori', 'Tandoori Prawn', p(8.5), 'One portion.'),
  makeItem(171, 'tandoori', 'Devil Tandoori Chicken', [
    { label: 'Half', price: 11.99 },
    { label: 'Full', price: 14.99 },
  ], 'Chips and salad.'),
  makeItem(172, 'tandoori', 'Devil Tandoori Lamb Chops', p(8.5), ''),
  makeItem(173, 'tandoori', 'Devil Tandoori Beef', p(7.9), ''),
  makeItem(174, 'tandoori', 'Mixed Devil', p(15.99), 'Chicken, lamb chops, beef & prawn.', { badges: ['TO SHARE'] }),

  makeItem(175, 'south-indian-curry', 'Butter Chicken', p(9.9), 'Mild, creamy, tomato & butter gravy.', { badges: ['HOUSE'], featured: true }),
  makeItem(176, 'south-indian-curry', 'Chicken Korma', p(9.9), 'Mild, coconut & almond.'),
  makeItem(177, 'south-indian-curry', 'Chicken Chettinad', p(9.9), 'South Indian, dark roasted spice.'),
  makeItem(178, 'south-indian-curry', 'Chicken Madras', p(9.9), 'Extra hot.'),
  makeItem(179, 'south-indian-curry', 'Chicken Jalfrezi', p(9.9), 'Cooked with green peppers.'),
  makeItem(180, 'south-indian-curry', 'South Indian Garlic Chicken', p(9.9), 'Cooked with fresh garlic & spices.', { badges: ['NEW'] }),
  makeItem(181, 'south-indian-curry', 'Lamb Bhuna', p(10.9), 'Medium strength, rather dry.'),
  makeItem(182, 'south-indian-curry', 'Lamb Tikka Chettinad (Dry)', p(10.9), ''),
  makeItem(183, 'south-indian-curry', 'Lamb of Legend', p(11.9), '', { badges: ['NEW'], needsVerification: true }),
  makeItem(184, 'south-indian-curry', 'South Indian Beef Curry', p(10.9), 'Slow-cooked Kerala-style beef.', { badges: ['HOUSE'] }),
  makeItem(185, 'south-indian-curry', 'Beef Chukka Tikka (Dry)', p(10.9), ''),
  makeItem(186, 'south-indian-curry', 'Veg Curry', p(8.5), '', { v: true }),
  makeItem(187, 'south-indian-curry', 'Paneer Butter Masala', p(8.5), 'Mild, creamy tomato & butter gravy.', { v: true }),

  makeItem(188, 'rice', 'Plain Rice', p(2.8), '', { v: true }),
  makeItem(189, 'rice', 'Jeera Rice', p(3.5), 'Cumin-tempered basmati.', { v: true }),
  makeItem(190, 'rice', 'Egg Rice', p(4.0), ''),
  makeItem(191, 'rice', 'Veg Rice', p(4.5), '', { v: true }),
  makeItem(192, 'rice', 'Mushroom Rice', p(4.5), '', { v: true }),
  makeItem(193, 'rice', 'Chicken Rice', p(5.5), ''),
  makeItem(194, 'rice', 'Lamb Rice', p(6.0), ''),
  makeItem(195, 'rice', 'Prawn Rice', p(4.8), ''),

  makeItem(196, 'dum-biryani', 'Chicken Biryani', p(10.9), '', { imageKey: 'biryani' }),
  makeItem(197, 'dum-biryani', 'Lamb Biryani', p(11.9), '', { imageKey: 'biryani' }),
  makeItem(198, 'dum-biryani', 'Prawn Biryani', p(11.9), '', { imageKey: 'biryani' }),
  makeItem(199, 'dum-biryani', 'Dum Biryani', p(12.9), 'Sealed pot, served with raita & gulab jamun.', { badges: ['WEEKEND SPECIAL'], featured: true, imageKey: 'biryani' }),

  makeItem(200, 'naan', 'Butter Naan', p(2.5), '', { v: true }),
  makeItem(201, 'naan', 'Garlic Naan', p(2.9), '', { v: true }),
  makeItem(202, 'naan', 'Chilli Naan', p(2.9), '', { v: true }),
  makeItem(203, 'naan', 'Peshwari Naan', p(3.2), 'Sweet, with coconut & almond.', { v: true }),

  makeItem(204, 'desserts', 'Gulab Jamun', p(3.5), 'Warm milk dumplings in rose syrup.', { badges: ['NEW'], imageKey: 'dessert' }),
  makeItem(205, 'desserts', 'Kids Dessert Pizza', p(3.9), 'Sweet 7″ base with mango & honey.', { badges: ['NEW'], imageKey: 'dessert' }),
  makeItem(206, 'desserts', 'Strawberry Cheesecake', p(3.5), '', { imageKey: 'dessert' }),
  makeItem(207, 'desserts', 'Chocolate Fudge Cake', p(3.5), '', { imageKey: 'dessert' }),
  makeItem(208, 'desserts', 'Orange Chocolate Cake', p(3.5), '', { imageKey: 'dessert' }),
  makeItem(209, 'desserts', 'Carrot Cake', p(3.5), '', { imageKey: 'dessert' }),

  makeItem(210, 'drinks', 'Mango Lassi', p(2.9), 'Chilled mango yoghurt drink.', { badges: ['NEW'], imageKey: 'drink' }),
  makeItem(211, 'drinks', 'Soft Drinks (Cans)', p(1.2), 'Coke, Diet Coke, Pepsi, Dr. Pepper, Fanta, Lilt.', { imageKey: 'drink' }),
  makeItem(212, 'drinks', 'Soft Drinks (1.5Ltr Bottle)', p(2.8), 'Coke, Diet Coke.', { imageKey: 'drink' }),
  makeItem(213, 'drinks', 'Water', p(1.0), '', { imageKey: 'drink' }),
];
