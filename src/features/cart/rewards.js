const range = (from, to) => Array.from({ length: to - from + 1 }, (_, i) => from + i);

export const rewards = [
  {
    id: 'free-garlic-bread',
    threshold: 20,
    title: 'Free Garlic Bread',
    subtitle: 'Plain Garlic Bread — 10"',
    allowedItems: [43],
    variantLabel: '10"',
    defaultItemId: 43,
  },
  {
    id: 'free-cheesy-tomato-garlic-bread',
    threshold: 25,
    title: 'Free Cheesy or Tomato Garlic Bread',
    subtitle: 'Choose Cheesy or Tomato Garlic Bread — 10"',
    allowedItems: [44, 45],
    variantLabel: '10"',
    defaultItemId: 44,
  },
  {
    id: 'free-10-pizza',
    threshold: 35,
    title: 'Free Any 10" Pizza',
    subtitle: 'Choose any pizza from the menu — 10"',
    allowedItems: range(1, 40),
    variantLabel: '10"',
    defaultItemId: 1,
  },
  {
    id: 'free-12-pizza',
    threshold: 40,
    title: 'Free Any 12" Pizza',
    subtitle: 'Choose any pizza from the menu — 12"',
    allowedItems: range(1, 40),
    variantLabel: '12"',
    defaultItemId: 1,
  },
];

export const rewardMap = Object.fromEntries(rewards.map((reward) => [reward.id, reward]));
