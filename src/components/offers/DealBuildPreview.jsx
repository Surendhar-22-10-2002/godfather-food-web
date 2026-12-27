import { Check, ChefHat } from 'lucide-react';
import { menuItemMap } from '../../features/menu/data/menuData';

const C = {
  paper: '#FBF7EF',
  cream: '#F3EBD9',
  deep: '#E8DCC4',
  gold: '#C8A66B',
  goldLight: '#E2C999',
  goldDeep: '#A8864B',
};

/* ------------------------------------------------------------------ */
/*  Presentation config: which dropdowns become build slots + extras   */
/* ------------------------------------------------------------------ */

const DEAL_PREVIEW_CONFIG = {
  'offer-1': {
    slots: ['pizza1', 'pizza2', 'pizza3'],
    extras: [['fries', 'French fries ×2']],
  },
  'offer-2': {
    slots: ['pizza1', 'pizza2', 'pizza3', 'garlic'],
    extras: [['fries', 'French fries ×2'], ['bottle', '1.5L Coke']],
  },
  'offer-3': {
    slots: ['pizza1', 'pizza2', 'pizza3', 'garlic'],
    extras: [['fries', 'French fries ×2'], ['bottle', '1.5L Coke']],
  },
  'offer-4': {
    slots: ['burger1', 'burger2'],
    extras: [['fries', 'French fries ×2'], ['can', '2 cans']],
  },
  'offer-5': {
    slots: ['pizza'],
    extras: [['doner', 'Doner meat & chips ×2'], ['salad', 'Salad & sauce']],
  },
  'offer-6': {
    slots: ['pizza1', 'pizza2', 'garlic'],
    extras: [['fries', 'Large cheesy chips'], ['bottle', '1.5L soft drink']],
  },
  'offer-7': {
    slots: ['side1', 'side2'],
    extras: [['grill', 'Mixed grill & chicken'], ['bottle', '1.5L soft drink']],
  },
  'offer-8': {
    slots: ['pizza', 'riceOrNaan'],
    extras: [['curry', 'Butter chicken'], ['fries', 'Fries'], ['dessert', 'Gulab jamun']],
  },
  'offer-9': {
    slots: ['pizza', 'curry', 'riceOrNaan', 'cansOrDessert'],
    extras: [],
  },
  'offer-10': {
    slots: ['naan1', 'naan2'],
    extras: [
      ['grill', 'Tandoori chicken'],
      ['pakora', 'Chicken pakora'],
      ['rice', 'Jeera rice'],
      ['can', '2 cans'],
    ],
  },
  'offer-11': {
    slots: ['curry1', 'curry2', 'rice1', 'rice2', 'naan1', 'naan2'],
    extras: [['papadum', 'Papadums & pickle']],
  },
  'offer-12': {
    slots: ['biryani'],
    extras: [['pakora', 'Chicken pakora'], ['papadum', 'Papadum & pickle'], ['can', 'Can of drink']],
  },
  'offer-13': {
    slots: ['biryani1', 'biryani2'],
    extras: [['pakora', 'Chicken & veg pakora'], ['papadum', 'Papadum & pickle'], ['can', '2 cans']],
  },
  'offer-14': {
    slots: ['biryani'],
    extras: [['papadum', 'Papadum'], ['raita', 'Raita'], ['dessert', 'Gulab jamun']],
  },
  'munch-1': {
    slots: ['burger'],
    extras: [['fries', 'Chips'], ['doner', 'Doner meat'], ['can', 'Can of Pepsi'], ['mayo', 'Garlic mayo']],
  },
  'munch-2': {
    slots: ['wrap'],
    extras: [['fries', 'Curly fries or chips'], ['rings', 'Onion rings'], ['can', 'Can of Pepsi'], ['mayo', 'Garlic mayo']],
  },
  'munch-3': {
    slots: ['pizza'],
    extras: [['fries', 'Chips'], ['mayo', 'Garlic mayo'], ['cake', 'Chocolate fudge cake']],
  },
};

const CATEGORY_KIND = {
  pizzas: 'pizza',
  'garlic-bread': 'garlic',
  burgers: 'burger',
  wraps: 'wrap',
  'dum-biryani': 'biryani',
  'south-indian-curry': 'curry',
  rice: 'rice',
  naan: 'naan',
  desserts: 'dessert',
  drinks: 'drink',
  'side-orders': 'side',
};

function kindFromStepKey(key) {
  if (key.startsWith('pizza')) return 'pizza';
  if (key.startsWith('burger')) return 'burger';
  if (key.startsWith('wrap')) return 'wrap';
  if (key.startsWith('garlic')) return 'garlic';
  if (key.startsWith('biryani')) return 'biryani';
  if (key.startsWith('curry')) return 'curry';
  if (key.startsWith('riceOrNaan')) return 'riceOrNaan';
  if (key.startsWith('rice')) return 'rice';
  if (key.startsWith('naan')) return 'naan';
  if (key.startsWith('side')) return 'side';
  if (key.startsWith('cansOrDessert')) return 'cansOrDessert';
  return 'plate';
}

function kindForSlot(key, item) {
  if (item && CATEGORY_KIND[item.category]) return CATEGORY_KIND[item.category];
  return kindFromStepKey(key);
}

/* One scene per deal: every deal is a single big illustration on the board.
   - gather: picks merge into the same hero dish (one pizza with every
     selected pizza's toppings, one tall burger stack, one biryani bowl).
   - parts: extra picks join the same hero picture at [x, y, w, h] boxes in
     the 120x120 scene space (garlic bread on the pizza board, thali bowls,
     rice, naan, sides, desserts...).
   - single: a one-pick deal is one large dish. */
const DEAL_SCENES = {
  'offer-1': { hero: 'pizza', gather: ['pizza1', 'pizza2', 'pizza3'] },
  'offer-2': {
    hero: 'pizza',
    gather: ['pizza1', 'pizza2', 'pizza3'],
    parts: { garlic: [64, 64, 54, 54] },
  },
  'offer-3': {
    hero: 'pizza',
    gather: ['pizza1', 'pizza2', 'pizza3'],
    parts: { garlic: [64, 64, 54, 54] },
  },
  'offer-4': { hero: 'burger', gather: ['burger1', 'burger2'] },
  'offer-5': { hero: 'single' },
  'offer-6': {
    hero: 'pizza',
    gather: ['pizza1', 'pizza2'],
    parts: { garlic: [64, 64, 54, 54] },
  },
  'offer-7': {
    hero: 'platter',
    parts: { side1: [0, 4, 72, 74], side2: [48, 28, 72, 74] },
  },
  'offer-8': {
    hero: 'pizza',
    gather: ['pizza'],
    parts: { riceOrNaan: [60, 62, 58, 56] },
  },
  'offer-9': {
    hero: 'pizza',
    gather: ['pizza'],
    parts: {
      curry: [62, 0, 56, 56],
      riceOrNaan: [0, 60, 58, 58],
      cansOrDessert: [62, 64, 58, 56],
    },
  },
  'offer-10': {
    hero: 'platter',
    parts: { naan1: [0, 2, 72, 78], naan2: [48, 24, 72, 78] },
  },
  'offer-11': {
    hero: 'platter',
    parts: {
      curry1: [6, 0, 44, 42],
      curry2: [72, 0, 44, 42],
      rice1: [0, 56, 46, 48],
      rice2: [34, 62, 46, 48],
      naan1: [70, 34, 48, 44],
      naan2: [66, 68, 52, 46],
    },
  },
  'offer-12': { hero: 'biryani', gather: ['biryani'] },
  'offer-13': { hero: 'biryani', gather: ['biryani1', 'biryani2'] },
  'offer-14': { hero: 'biryani', gather: ['biryani'] },
  'munch-1': { hero: 'single' },
  'munch-2': { hero: 'single' },
  'munch-3': { hero: 'single' },
};

/* ------------------------------------------------------------------ */
/*  SVG primitives                                                     */
/* ------------------------------------------------------------------ */

function ArtFrame({ label, children }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className="deal-art"
      role="img"
      aria-label={label}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

function Layer({ i, children }) {
  return (
    <g className="deal-art-layer" style={{ '--layer-i': i }}>
      {children}
    </g>
  );
}

/* ------------------------------------------------------------------ */
/*  Single-hero scene primitives                                       */
/* ------------------------------------------------------------------ */

function HeroSvg({ label, viewBox = '0 0 120 120', children }) {
  return (
    <svg
      viewBox={viewBox}
      className="deal-hero-svg"
      role="img"
      aria-label={label}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      preserveAspectRatio="xMidYMid meet"
    >
      {children}
    </svg>
  );
}

function HeroBoard({ active }) {
  return (
    <g className="deal-hero-base" aria-hidden="true">
      <ellipse
        cx="60"
        cy="63"
        rx="58"
        ry="55"
        fill={active ? C.paper : 'none'}
        stroke="currentColor"
        strokeOpacity="0.55"
        strokeWidth="2"
        strokeDasharray={active ? undefined : '6 6'}
      />
      <ellipse cx="60" cy="63" rx="52" ry="49" stroke={C.gold} strokeWidth="2.4" strokeOpacity="0.7" />
    </g>
  );
}

function PlatterBase({ active }) {
  return (
    <g className="deal-hero-base" aria-hidden="true">
      <ellipse
        cx="60"
        cy="63"
        rx="58"
        ry="55"
        fill={active ? C.paper : 'none'}
        stroke="currentColor"
        strokeOpacity="0.55"
        strokeWidth="2"
        strokeDasharray={active ? undefined : '6 6'}
      />
      <ellipse cx="60" cy="63" rx="52" ry="49" stroke={C.gold} strokeWidth="2.4" strokeOpacity="0.72" />
      <ellipse cx="60" cy="63" rx="48" ry="45" stroke="currentColor" strokeOpacity="0.16" strokeWidth="1.4" />
    </g>
  );
}

function ArtPart({ kind, item, x = 0, y = 0, w = 120, h = 120 }) {
  return (
    <svg
      x={x}
      y={y}
      width={w}
      height={h}
      viewBox="0 0 120 120"
      overflow="visible"
      aria-hidden="true"
      focusable="false"
    >
      {renderArt(kind, item)}
    </svg>
  );
}

function GhostPart({ kind, x = 0, y = 0, w = 120, h = 120, backdrop = false }) {
  return (
    <svg
      x={x}
      y={y}
      width={w}
      height={h}
      viewBox="0 0 120 120"
      className="deal-ghost"
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray="5 5"
      overflow="visible"
    >
      {backdrop && (
        <ellipse
          cx="60"
          cy="64"
          rx="47"
          ry="45"
          style={{ fill: C.paper, fillOpacity: 0.94, stroke: 'none' }}
        />
      )}
      {GHOST_SHAPES[kind] || GHOST_SHAPES.plate}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Pizza                                                              */
/* ------------------------------------------------------------------ */

const PIZZA_SPOTS = [
  [60, 38], [82, 46], [84, 66], [70, 84], [48, 85], [31, 68], [35, 47],
  [60, 57], [73, 60], [47, 64], [60, 76], [75, 74], [45, 46], [90, 57],
  [30, 57], [60, 92],
];

const PIZZA_TOPPINGS = [
  ['pepperoni', /pepperoni/],
  ['salami', /salami/],
  ['ham', /\bham\b/],
  ['bacon', /bacon/],
  ['chicken', /chicken/],
  ['doner', /doner/],
  ['beef', /beef|bolognese|steak|burger/],
  ['seafood', /seafood/],
  ['tuna', /tuna/],
  ['pineapple', /pineapple/],
  ['sweetcorn', /sweetcorn/],
  ['mushroom', /mushroom/],
  ['pepper', /peppers?\b/],
  ['chilli', /\bchilli\b|spicy sauce/],
  ['onion', /onion/],
  ['jalapeno', /jalape/],
  ['olive', /olive/],
  ['tomato', /cherry tomato|sundried tomato/],
  ['feta', /\bfeta\b/],
  ['pesto', /pesto/],
  ['garlic', /garlic/],
];

function pizzaToppings(item) {
  const text = `${item.name} ${item.description || ''}`.toLowerCase();
  let list = PIZZA_TOPPINGS.filter(([, re]) => re.test(text)).map(([code]) => code);
  // House / house-special builds are fixed so every slice reads the same way.
  if (item.id === 1) list = ['tomato', 'cheese', 'herb'];
  if (item.id === 15) list = ['cheese', 'cheese', 'tomato'];
  if (item.id === 25) {
    list = ['pepperoni', 'salami', 'ham', 'bacon', 'chicken', 'doner', 'beef', 'mushroom', 'pepper', 'onion', 'olive', 'pineapple'];
  }
  if (item.id === 40) list = ['pepper', 'olive', 'tomato', 'mushroom'];
  if (item.id === 20) list = ['chicken', 'pepper', 'onion', 'topping'];
  if (list.length === 0) list = ['herb'];
  return list.slice(0, item.id === 25 ? 11 : 8);
}

function PizzaTopping({ code, x, y, rot }) {
  const t = `translate(${x} ${y}) rotate(${rot})`;
  switch (code) {
    case 'pepperoni':
      return (
        <g transform={t}>
          <circle r="6" fill={C.gold} fillOpacity="0.55" />
          <circle r="1.2" fill="currentColor" stroke="none" />
          <circle cx="-3" cy="2" r="0.8" fill="currentColor" stroke="none" />
          <circle cx="3" cy="-2" r="0.8" fill="currentColor" stroke="none" />
        </g>
      );
    case 'salami':
      return (
        <g transform={t}>
          <circle r="6.5" fill={C.deep} />
          <circle r="4" strokeWidth="1.4" />
          <circle cx="-2" cy="-1" r="0.7" fill="currentColor" stroke="none" />
          <circle cx="2" cy="2" r="0.7" fill="currentColor" stroke="none" />
        </g>
      );
    case 'ham':
      return <path transform={t} d="M-6 -5 H6 V0 Q3 5 0 0 Q-3 5 -6 0 Z" fill={C.deep} />;
    case 'bacon':
      return (
        <g transform={t}>
          <path d="M-8 0 Q-4 -5 0 0 T8 0" strokeWidth="5" stroke={C.goldLight} />
          <path d="M-8 0 Q-4 -5 0 0 T8 0" strokeWidth="1.6" />
        </g>
      );
    case 'chicken':
      return <path transform={t} d="M-6 -3 Q0 -7 6 -3 Q8 3 2 6 Q-5 7 -7 2 Z" fill={C.goldLight} fillOpacity="0.6" />;
    case 'doner':
      return <path transform={t} d="M-7 -3 Q-3 2 0 -1 T7 -3 Q5 4 0 5 T-7 4 Z" fill={C.gold} fillOpacity="0.45" />;
    case 'beef':
      return (
        <g transform={t}>
          <path d="M-6 -4 Q0 -6 6 -3 Q7 3 1 6 Q-6 6 -7 1 Z" fill={C.goldDeep} fillOpacity="0.4" />
          <path d="M-3 0 H3" strokeWidth="1.3" strokeOpacity="0.5" />
        </g>
      );
    case 'seafood':
      return (
        <g transform={t}>
          <path d="M-6 2 Q-4 -5 2 -5 Q6 -4 6 0 Q6 4 2 5 Q-2 5 -3 2 Q-5 1 -6 2 Z" fill={C.deep} />
          <path d="M2 -1 l3 2" strokeWidth="1.4" />
          <circle cx="-2" cy="-1" r="0.8" fill="currentColor" stroke="none" />
        </g>
      );
    case 'tuna':
      return (
        <g transform={t}>
          <path d="M-6 -3 Q-2 -6 2 -2 Q6 -5 7 0 Q4 3 0 1 Q-4 5 -6 1 Z" fill={C.goldLight} fillOpacity="0.7" />
          <path d="M-3 -1 q2 2 4 0 M0 2 q2 -2 4 0" strokeWidth="1.3" />
        </g>
      );
    case 'pineapple':
      return (
        <g transform={t}>
          <path d="M-6 4 L0 -6 L6 4 Q0 7 -6 4 Z" fill={C.goldLight} fillOpacity="0.7" />
          <path d="M0 -6 V4" strokeWidth="1.3" />
        </g>
      );
    case 'sweetcorn':
      return (
        <g transform={t}>
          <ellipse cx="-4" cy="1" rx="2.6" ry="2" fill={C.goldLight} />
          <ellipse cx="3" cy="-1" rx="2.6" ry="2" fill={C.goldLight} />
          <ellipse cx="1" cy="4" rx="2.6" ry="2" fill={C.goldLight} />
        </g>
      );
    case 'mushroom':
      return (
        <g transform={t}>
          <path d="M-7 2 Q-6 -6 0 -6 Q6 -6 7 2 Z" fill={C.paper} />
          <path d="M-1 2 V7 H1 V2" fill={C.paper} />
        </g>
      );
    case 'pepper':
      return (
        <g transform={t}>
          <path d="M-7 3 Q-2 -5 5 -3 Q8 0 4 4" strokeWidth="3.4" stroke={C.goldLight} />
          <path d="M-7 3 Q-2 -5 5 -3 Q8 0 4 4" strokeWidth="1.5" />
        </g>
      );
    case 'onion':
      return (
        <g transform={t}>
          <path d="M-7 3 A8 8 0 0 1 7 3" />
          <path d="M-4 3 A5 5 0 0 1 4 3" strokeWidth="1.6" />
        </g>
      );
    case 'jalapeno':
      return (
        <g transform={t}>
          <circle r="4.2" strokeWidth="2.2" />
          <circle r="1" fill="currentColor" stroke="none" />
        </g>
      );
    case 'olive':
      return (
        <g transform={t}>
          <ellipse rx="4" ry="3.2" />
          <ellipse rx="1.5" ry="1.1" strokeWidth="1.3" />
        </g>
      );
    case 'tomato':
      return (
        <g transform={t}>
          <circle r="5.2" fill={C.goldLight} fillOpacity="0.5" />
          <path d="M0 -5.2 V5.2 M-5.2 0 H5.2 M-3.7 -3.7 L3.7 3.7 M3.7 -3.7 L-3.7 3.7" strokeWidth="1.3" />
        </g>
      );
    case 'feta':
      return (
        <g transform={t}>
          <rect x="-5" y="-5" width="10" height="10" rx="1.5" fill={C.paper} />
          <path d="M-1 -5 V-1 H-5 M1 5 V1 H5" strokeWidth="1.3" />
        </g>
      );
    case 'pesto':
      return (
        <g transform={t}>
          <circle r="5" fill={C.gold} fillOpacity="0.4" />
          <path d="M-3 2 Q0 -5 4 -2 Q2 4 -3 2 Z" fill={C.paper} strokeWidth="1.5" />
        </g>
      );
    case 'chilli':
      return (
        <g transform={t}>
          <path d="M-6 -2 Q1 -6 6 0 Q3 3 -2 2 Q-5 2 -6 -2 Z" fill={C.goldDeep} fillOpacity="0.65" />
          <path d="M5 0 q3 -2 4 -5" strokeWidth="1.8" />
        </g>
      );
    case 'garlic':
      return (
        <g transform={t}>
          <ellipse rx="4" ry="5" fill={C.paper} />
          <path d="M0 -5 V5" strokeWidth="1.3" />
        </g>
      );
    case 'cheese':
      return (
        <g transform={t}>
          <path d="M-7 1 q3 -6 8 -3 q5 -4 7 1 q3 5 -3 6 q-6 2 -12 -1 z" fill={C.goldLight} fillOpacity="0.45" strokeWidth="1.8" />
          <circle cx="-1" cy="1.5" r="1" fill="currentColor" stroke="none" opacity="0.45" />
        </g>
      );
    case 'topping':
      return (
        <g transform={t}>
          <rect x="-5" y="-5" width="10" height="10" rx="2.5" fill={C.goldLight} fillOpacity="0.5" />
          <circle cx="-1.5" cy="-1" r="1" fill="currentColor" stroke="none" opacity="0.5" />
          <circle cx="2" cy="2" r="1" fill="currentColor" stroke="none" opacity="0.5" />
        </g>
      );
    default:
      return <path transform={t} d="M-5 3 Q-2 -4 5 -3 Q3 4 -5 3 Z" fill={C.goldLight} fillOpacity="0.5" strokeWidth="1.8" />;
  }
}

function pizzaSpread(item) {
  const base = pizzaToppings(item);
  // Spread sparse topping lists over the pie so every option looks fully topped.
  return base.length >= 6 ? base : Array.from({ length: 8 }, (_, idx) => base[idx % base.length]);
}

function pizzaIsBbq(item) {
  return `${item.name} ${item.description || ''}`.toLowerCase().includes('bbq');
}

function pizzaToppingNodes(item, itemIndex = 0, itemCount = 1) {
  const toppings = pizzaSpread(item);
  return toppings.map((code, idx) => {
    const spot =
      itemCount <= 1 ? idx % PIZZA_SPOTS.length : (idx * 2 + itemIndex * 5) % PIZZA_SPOTS.length;
    const [x, y] = PIZZA_SPOTS[spot];
    const rot = ((idx * 47 + itemIndex * 23) % 70) - 35;
    return <PizzaTopping key={`${code}-${idx}`} code={code} x={x} y={y} rot={rot} />;
  });
}

const PIZZA_SLICE_LINES = (
  <path
    d="M60 62 L60 18 M60 62 L96 44 M60 62 L92 84 M60 62 L60 106 M60 62 L28 84 M60 62 L24 44"
    strokeOpacity="0.24"
    strokeWidth="1.7"
    strokeDasharray="4 4"
  />
);

function PizzaArt({ item }) {
  const bbq = pizzaIsBbq(item);
  return (
    <ArtFrame label={item.name}>
      <Layer i={0}>
        <circle cx="60" cy="62" r="48" fill={C.deep} />
        <circle cx="60" cy="62" r="42.5" fill={C.cream} strokeDasharray="2 7" strokeWidth="1.8" />
      </Layer>
      <Layer i={1}>
        <circle cx="60" cy="62" r="35.5" fill={bbq ? C.goldDeep : C.gold} fillOpacity={bbq ? 0.32 : 0.28} />
      </Layer>
      <Layer i={2}>
        <path d="M31 52 Q38 36 54 31 Q74 24 88 39 Q99 53 93 70 Q87 88 68 92 Q45 96 34 80 Q25 65 31 52 Z" fill={C.paper} />
        <path d="M46 42 q5 -3 8 1 M72 45 q5 0 6 5 M61 76 q5 4 10 0" strokeOpacity="0.3" strokeWidth="1.8" />
      </Layer>
      <Layer i={3}>{pizzaToppingNodes(item)}</Layer>
      <Layer i={4}>{PIZZA_SLICE_LINES}</Layer>
    </ArtFrame>
  );
}

/* One big pizza on a serving board: every picked pizza layers its own
   toppings onto the same pie; extra parts (garlic bread, curry, rice/naan,
   dessert) join the same board as they are picked. */
function PizzaHero({ slots, pending, scene, label }) {
  const gatherKeys = scene.gather || [];
  const pizzas = slots.filter((slot) => gatherKeys.includes(slot.key) && slot.item);
  const parts = slots.filter((slot) => scene.parts && scene.parts[slot.key]);
  const pendingGather = pending && gatherKeys.includes(pending.key) ? pending : null;
  const hasAny = slots.some((slot) => slot.item);
  const bbq = pizzas.some((slot) => pizzaIsBbq(slot.item));
  const first = pizzas[0];
  const rest = pizzas.slice(1);

  return (
    <HeroSvg label={label}>
      <HeroBoard active={hasAny} />
      {first && (
        <g
          key={first.key}
          className="deal-part"
          data-step-key={first.key}
          data-state="filled"
          data-item-id={first.item.id}
          data-label={first.item.name}
          aria-hidden="true"
        >
          <Layer i={0}>
            <circle cx="60" cy="62" r="48" fill={C.deep} />
            <circle cx="60" cy="62" r="42.5" fill={C.cream} strokeDasharray="2 7" strokeWidth="1.8" />
          </Layer>
          <Layer i={1}>
            <circle cx="60" cy="62" r="35.5" fill={bbq ? C.goldDeep : C.gold} fillOpacity={bbq ? 0.32 : 0.28} />
          </Layer>
          <Layer i={2}>
            <path d="M31 52 Q38 36 54 31 Q74 24 88 39 Q99 53 93 70 Q87 88 68 92 Q45 96 34 80 Q25 65 31 52 Z" fill={C.paper} />
            <path d="M46 42 q5 -3 8 1 M72 45 q5 0 6 5 M61 76 q5 4 10 0" strokeOpacity="0.3" strokeWidth="1.8" />
          </Layer>
          <Layer i={4}>{pizzaToppingNodes(first.item, 0, pizzas.length)}</Layer>
        </g>
      )}
      {rest.map((slot, index) => (
        <g
          key={slot.key}
          className="deal-part"
          data-step-key={slot.key}
          data-state="filled"
          data-item-id={slot.item.id}
          data-label={slot.item.name}
          aria-hidden="true"
        >
          <Layer i={5 + index}>{pizzaToppingNodes(slot.item, index + 1, pizzas.length)}</Layer>
        </g>
      ))}
      {first && (
        <Layer key="slice-lines" i={3}>
          {PIZZA_SLICE_LINES}
        </Layer>
      )}
      {parts.map((slot) => {
        const [x, y, w, h] = scene.parts[slot.key];
        if (slot.item) {
          return (
            <g
              key={slot.key}
              className="deal-part"
              data-step-key={slot.key}
              data-state="filled"
              data-item-id={slot.item.id}
              data-label={slot.item.name}
              aria-hidden="true"
            >
              <ArtPart kind={slot.kind} item={slot.item} x={x} y={y} w={w} h={h} />
            </g>
          );
        }
        if (pending && pending.key === slot.key) {
          return (
            <g key={slot.key} className="deal-part" data-step-key={slot.key} data-state="pending">
              <GhostPart kind={kindFromStepKey(slot.key)} x={x} y={y} w={w} h={h} backdrop={hasAny} />
            </g>
          );
        }
        return null;
      })}
      {pendingGather && (
        <g key={pendingGather.key} className="deal-part" data-step-key={pendingGather.key} data-state="pending">
          {first ? (
            <g className="deal-ghost">
              {PIZZA_SPOTS.slice(0, 8).map(([x, y], i) => (
                <circle
                  key={i}
                  cx={x}
                  cy={y}
                  r="6.5"
                  strokeWidth="2.2"
                  style={{ fill: C.paper, fillOpacity: 0.7 }}
                />
              ))}
            </g>
          ) : (
            <GhostPart kind="pizza" />
          )}
        </g>
      )}
    </HeroSvg>
  );
}

/* ------------------------------------------------------------------ */
/*  Garlic bread                                                       */
/* ------------------------------------------------------------------ */

function GarlicBreadArt({ item }) {
  const t = `${item.name} ${item.description || ''}`.toLowerCase();
  const cheese = t.includes('cheese') || t.includes('mozzarella');
  const tomato = t.includes('tomato');
  const mushroom = t.includes('mushroom');
  const chilli = t.includes('chilli') || t.includes('jalape');
  const spots = [
    [36, 76], [52, 71], [68, 66], [84, 61],
    [38, 62], [54, 57], [70, 52], [86, 47],
  ];
  return (
    <ArtFrame label={item.name}>
      <Layer i={0}>
        <ellipse cx="60" cy="98" rx="46" ry="9" fill={C.paper} />
      </Layer>
      <Layer i={1}>
        <path d="M15 84 Q17 70 40 65 L93 48 Q107 44 109 54 Q111 64 99 68 L43 88 Q27 94 15 84 Z" fill={C.deep} />
      </Layer>
      <Layer i={2}>
        <path d="M14 67 Q19 55 44 49 L92 33 Q107 30 107 41 Q107 51 95 55 L44 72 Q26 79 14 67 Z" fill={C.cream} />
      </Layer>
      <Layer i={3}>
        {spots.map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <circle r="2" fill={C.gold} fillOpacity="0.7" strokeWidth="1.4" />
            <path d="M-6 -4 q2 -2 4 0 M4 3 q2 -2 4 0" strokeWidth="1.4" strokeOpacity="0.5" />
          </g>
        ))}
      </Layer>
      <Layer i={4}>
        {cheese &&
          spots.slice(0, 5).map(([x, y], i) => (
            <path
              key={`c${i}`}
              d={`M${x - 6} ${y + 1} q3 -5 7 -1 q4 -3 5 2 q-4 5 -9 2 z`}
              fill={C.goldLight}
              fillOpacity="0.75"
            />
          ))}
        {tomato &&
          spots.slice(2, 7).map(([x, y], i) => (
            <ellipse
              key={`t${i}`}
              cx={x}
              cy={y + 1}
              rx="6"
              ry="3"
              transform={`rotate(-18 ${x} ${y})`}
              fill={C.gold}
              fillOpacity="0.4"
            />
          ))}
        {mushroom &&
          spots.slice(1, 6).map(([x, y], i) => (
            <g key={`m${i}`} transform={`translate(${x} ${y}) rotate(-15)`}>
              <path d="M-6 1 Q-5 -5 0 -5 Q5 -5 6 1 Z" fill={C.paper} />
              <path d="M-1 1 V5 H1 V1" fill={C.paper} />
            </g>
          ))}
        {chilli &&
          spots.slice(3, 7).map(([x, y], i) => (
            <g key={`j${i}`} transform={`translate(${x} ${y})`}>
              <circle r="3.4" strokeWidth="1.8" />
              <path d="M-8 2 q4 -4 8 0" strokeWidth="2" stroke={C.goldDeep} />
            </g>
          ))}
      </Layer>
    </ArtFrame>
  );
}

/* ------------------------------------------------------------------ */
/*  Burger (exploded layer stack: bun, patty, cheese, salad, top bun)  */
/* ------------------------------------------------------------------ */

function bunBottomLayer() {
  return {
    id: 'bun-bottom',
    h: 18,
    render: (y) => (
      <>
        <path
          d={`M24 ${y + 2} Q24 ${y + 16} 40 ${y + 18} H80 Q96 ${y + 16} 96 ${y + 2} Q96 ${y - 2} 88 ${y - 2} H32 Q24 ${y - 2} 24 ${y + 2} Z`}
          fill={C.deep}
        />
        <path d={`M32 ${y + 7} H88`} strokeOpacity="0.32" strokeWidth="1.6" />
      </>
    ),
  };
}

function bunTopLayer() {
  return {
    id: 'bun-top',
    h: 26,
    render: (y) => (
      <>
        <path
          d={`M24 ${y + 26} Q24 ${y + 5} 44 ${y + 2} Q60 ${y - 3} 76 ${y + 2} Q95 ${y + 5} 96 ${y + 26} Z`}
          fill={C.goldLight}
          fillOpacity="0.5"
        />
        <path
          d={`M38 ${y + 11} q2 -2 4 0 M56 ${y + 7} q2 -2 4 0 M74 ${y + 12} q2 -2 4 0 M48 ${y + 19} q2 -2 4 0 M68 ${y + 20} q2 -2 4 0`}
          strokeWidth="1.7"
        />
      </>
    ),
  };
}

function burgerFillings(item) {
  const name = item.name.toLowerCase();
  const desc = (item.description || '').toLowerCase();
  const text = `${name} ${desc}`;
  const chicken = name.includes('chicken') && !name.includes('halloumi');
  const doner = name.includes('doner') || /doner/.test(desc);
  const hasBeef = /beef|steak/.test(text);
  const halloumi = name.includes('halloumi');
  const cheese =
    !halloumi && (name.includes('cheeseburger') || name.includes('cheese burger') || /\bcheese\b/.test(desc));
  const bacon = name.includes('bacon');
  const pineapple = name.includes('hawaiian') || /pineapple/.test(text);
  const pepperoniJalapeno =
    name.includes('godfather') || (/pepperoni/.test(text) && /jalape/.test(text));
  const lettuce = /lettuce|salad/.test(text);
  const tomato = /tomato/.test(text);
  const onion = /onion/.test(text);
  const pickle = /pickle/.test(text);
  const sauce = /mayo|mayonnaise|ketchup|burger sauce/.test(desc);

  const stack = [];

  const pushBeefPatty = () => {
    stack.push({
      id: 'patty-beef',
      h: 12,
      render: (y) => (
        <>
          <rect x="27" y={y} width="66" height="12" rx="6" fill={C.goldDeep} fillOpacity="0.34" />
          <path
            d={`M38 ${y + 3} V${y + 9} M50 ${y + 3} V${y + 9} M64 ${y + 3} V${y + 9} M78 ${y + 3} V${y + 9}`}
            strokeWidth="1.5"
            strokeOpacity="0.45"
          />
        </>
      ),
    });
  };

  if (chicken) {
    stack.push({
      id: 'patty-chicken',
      h: 12,
      render: (y) => (
        <>
          <path
            d={`M27 ${y + 5} Q28 ${y} 36 ${y} H84 Q93 ${y} 94 ${y + 5} Q95 ${y + 12} 86 ${y + 12} H34 Q25 ${y + 12} 27 ${y + 5} Z`}
            fill={C.goldLight}
            fillOpacity="0.6"
          />
          <path
            d={`M38 ${y + 3} l4 6 M52 ${y + 2} l4 7 M68 ${y + 2} l4 7 M82 ${y + 3} l4 6`}
            strokeWidth="1.5"
            strokeOpacity="0.55"
          />
        </>
      ),
    });
  }

  if (doner) {
    // Doner Burger stacks the beef patty under the shaved doner meat.
    if (hasBeef) pushBeefPatty();
    stack.push({
      id: 'patty-doner',
      h: 17,
      render: (y) => (
        <>
          <rect x="27" y={y + 7} width="66" height="10" rx="5" fill={C.goldDeep} fillOpacity="0.38" />
          <path d={`M26 ${y + 5} Q35 ${y} 44 ${y + 4} T62 ${y + 4} T80 ${y + 4} T94 ${y + 5}`} strokeWidth="4.2" stroke={C.gold} />
          <path d={`M26 ${y + 5} Q35 ${y} 44 ${y + 4} T62 ${y + 4} T80 ${y + 4} T94 ${y + 5}`} strokeWidth="1.5" />
        </>
      ),
    });
  } else if (!chicken || hasBeef) {
    pushBeefPatty();
  }

  if (cheese) {
    stack.push({
      id: 'cheese',
      h: 8,
      render: (y) => (
        <path
          d={`M27 ${y} H93 V${y + 4} Q88 ${y + 9} 83 ${y + 4} Q78 ${y + 10} 73 ${y + 5} Q68 ${y + 10} 63 ${y + 5} Q58 ${y + 10} 53 ${y + 5} Q48 ${y + 10} 43 ${y + 5} Q38 ${y + 10} 33 ${y + 4} Q31 ${y + 6} 27 ${y + 3} Z`}
          fill={C.goldLight}
          fillOpacity="0.88"
        />
      ),
    });
  }

  if (halloumi) {
    stack.push({
      id: 'halloumi',
      h: 12,
      render: (y) => (
        <>
          <rect x="30" y={y} width="60" height="11" rx="3" fill={C.paper} />
          <path
            d={`M38 ${y + 2} V${y + 9} M48 ${y + 2} V${y + 9} M72 ${y + 2} V${y + 9} M82 ${y + 2} V${y + 9}`}
            strokeWidth="1.6"
            stroke={C.goldDeep}
          />
        </>
      ),
    });
  } else if (pepperoniJalapeno) {
    stack.push({
      id: 'special',
      h: 10,
      render: (y) => (
        <>
          {[40, 62, 82].map((x) => (
            <g key={x} transform={`translate(${x} ${y + 5})`}>
              <circle r="5" fill={C.gold} fillOpacity="0.6" />
              <circle r="1" fill="currentColor" stroke="none" />
            </g>
          ))}
          {[52, 73].map((x) => (
            <g key={x} transform={`translate(${x} ${y + 5})`}>
              <circle r="3.4" strokeWidth="1.9" />
              <circle r="0.9" fill="currentColor" stroke="none" />
            </g>
          ))}
        </>
      ),
    });
  } else if (bacon) {
    stack.push({
      id: 'special',
      h: 9,
      render: (y) => (
        <>
          <path d={`M27 ${y + 2} q8 -5 16 0 t16 0 t16 0 t16 0`} strokeWidth="4.8" stroke={C.goldLight} />
          <path d={`M27 ${y + 2} q8 -5 16 0 t16 0 t16 0 t16 0`} strokeWidth="1.6" />
          <path d={`M31 ${y + 7} q8 -4 16 0 t16 0 t16 0 t12 0`} strokeWidth="3.6" stroke={C.gold} />
          <path d={`M31 ${y + 7} q8 -4 16 0 t16 0 t16 0 t12 0`} strokeWidth="1.4" />
        </>
      ),
    });
  } else if (pineapple) {
    stack.push({
      id: 'special',
      h: 8,
      render: (y) => (
        <>
          <ellipse cx="60" cy={y + 4} rx="25" ry="4.4" fill={C.goldLight} fillOpacity="0.65" />
          <ellipse cx="60" cy={y + 4} rx="9" ry="2" strokeWidth="1.6" />
        </>
      ),
    });
  }

  if (lettuce) {
    stack.push({
      id: 'lettuce',
      h: 10,
      render: (y) => (
        <>
          <path
            d={`M24 ${y + 8} C28 ${y} 37 ${y} 40 ${y + 6} C44 ${y - 1} 52 ${y - 1} 55 ${y + 6} C59 ${y - 1} 67 ${y - 1} 70 ${y + 6} C74 ${y - 1} 82 ${y - 1} 85 ${y + 6} C89 ${y} 95 ${y + 2} 96 ${y + 8} Z`}
            fill={C.paper}
          />
          <path d={`M38 ${y + 7} q4 -3 8 0 M62 ${y + 7} q4 -3 8 0`} strokeWidth="1.4" strokeOpacity="0.4" />
        </>
      ),
    });
  }

  if (tomato || onion || pickle) {
    stack.push({
      id: 'salad',
      h: 9,
      render: (y) => (
        <>
          {tomato && (
            <>
              <circle cx="38" cy={y + 4.5} r="5" fill={C.goldLight} fillOpacity="0.7" />
              <circle cx="38" cy={y + 4.5} r="2.4" strokeWidth="1.3" />
              <circle cx="84" cy={y + 4.5} r="5" fill={C.goldLight} fillOpacity="0.7" />
              <circle cx="84" cy={y + 4.5} r="2.4" strokeWidth="1.3" />
            </>
          )}
          {onion && (
            <>
              <path d={`M49 ${y + 8} A10 9 0 0 1 68 ${y + 8}`} strokeWidth="2" stroke={C.gold} />
              <path d={`M52 ${y + 8} A6 5.5 0 0 1 65 ${y + 8}`} strokeWidth="1.4" />
            </>
          )}
          {pickle && (
            <>
              <ellipse cx="74" cy={y + 5} rx="4.6" ry="3.2" fill={C.deep} />
              <ellipse cx="83" cy={y + 5} rx="4.6" ry="3.2" fill={C.deep} />
            </>
          )}
        </>
      ),
    });
  }

  if (sauce) {
    stack.push({
      id: 'sauce',
      h: 6,
      render: (y) => (
        <>
          <path d={`M29 ${y + 3} q7 -5 14 0 t14 0 t14 0 t14 0`} strokeWidth="4.2" stroke={C.goldLight} strokeOpacity="0.9" />
          <path d={`M29 ${y + 3} q7 -5 14 0 t14 0 t14 0 t14 0`} strokeWidth="1.5" />
        </>
      ),
    });
  }

  return stack;
}

function layoutStack(stack, centerY) {
  const total = stack.reduce((sum, layer) => sum + layer.h, 0);
  let cursor = centerY - total / 2;
  return {
    bottom: centerY + total / 2,
    placed: stack.map((layer) => {
      const y = cursor;
      cursor += layer.h;
      return { layer, y };
    }),
  };
}

function BurgerArt({ item }) {
  const stack = [bunBottomLayer(), ...burgerFillings(item), bunTopLayer()];
  const { placed } = layoutStack(stack, 60);
  return (
    <ArtFrame label={item.name}>
      {placed.map(({ layer, y }, idx) => (
        <Layer key={layer.id} i={idx}>
          {layer.render(y, layer.h)}
        </Layer>
      ))}
    </ArtFrame>
  );
}

/* One big burger: every picked burger stacks its own fillings under the same
   top bun, and the next pick shows as an empty layer outline in that stack. */
function BurgerHero({ slots, pending, label }) {
  const filled = slots.filter((slot) => slot.item);

  if (filled.length === 0) {
    return (
      <HeroSvg label={label}>
        <g
          key={(pending || slots[0]).key}
          className="deal-part"
          data-step-key={(pending || slots[0]).key}
          data-state="pending"
        >
          <g className="deal-ghost">{GHOST_SHAPES.burger}</g>
        </g>
      </HeroSvg>
    );
  }

  const stack = [bunBottomLayer()];
  filled.forEach((slot) => {
    burgerFillings(slot.item).forEach((layer) => {
      stack.push({ ...layer, id: `${slot.key}-${layer.id}`, partKey: slot.key, item: slot.item });
    });
  });
  if (pending) stack.push({ id: `pending-${pending.key}`, h: 15, partKey: pending.key, pending: true });
  stack.push(bunTopLayer());

  const stackHeight = stack.reduce((sum, layer) => sum + layer.h, 0);
  const viewH = Math.max(120, stackHeight + 22);
  const { placed, bottom } = layoutStack(stack, viewH / 2);
  const parts = [];
  let current = null;
  const flush = () => {
    if (current) {
      parts.push(current);
      current = null;
    }
  };
  placed.forEach(({ layer, y }) => {
    if (!layer.partKey) {
      flush();
      parts.push({ base: true, layer, y });
      return;
    }
    if (!current || current.key !== layer.partKey) {
      flush();
      current = { key: layer.partKey, item: layer.item, pending: !!layer.pending, layers: [] };
    }
    current.layers.push({ layer, y });
  });
  flush();

  let layerIdx = 0;
  return (
    <HeroSvg label={label} viewBox={`0 0 120 ${viewH}`}>
      <ellipse cx="60" cy={bottom - 2} rx="46" ry="6" fill={C.paper} strokeWidth="2" />
      {parts.map((part) => {
        if (part.base) {
          const { layer, y } = part;
          return (
            <Layer key={layer.id} i={layerIdx++}>
              {layer.render(y, layer.h)}
            </Layer>
          );
        }
        if (part.pending) {
          const { layer, y } = part.layers[0];
          return (
            <g
              key={part.key}
              className="deal-part"
              data-step-key={part.key}
              data-state="pending"
              aria-hidden="true"
            >
              <g className="deal-ghost">
                <rect x="27" y={y + 1} width="66" height={layer.h - 3} rx="6" />
              </g>
            </g>
          );
        }
        return (
          <g
            key={part.key}
            className="deal-part"
            data-step-key={part.key}
            data-state="filled"
            data-item-id={part.item.id}
            data-label={part.item.name}
            aria-hidden="true"
          >
            {part.layers.map(({ layer, y }) => (
              <Layer key={layer.id} i={layerIdx++}>
                {layer.render(y, layer.h)}
              </Layer>
            ))}
          </g>
        );
      })}
    </HeroSvg>
  );
}

/* ------------------------------------------------------------------ */
/*  Wrap                                                               */
/* ------------------------------------------------------------------ */

function wrapFillings(item) {
  const name = item.name.toLowerCase();
  const veg = name.includes('veg wrap') || (item.vegetarian && !name.includes('chips'));
  const chipsCheese = name.includes('chips & cheese');
  const popcorn = name.includes('popcorn');
  const chicken = name.includes('chicken') && !popcorn && !name.includes('strips');
  const tandoori = /tandoori/.test(`${name} ${item.description || ''}`.toLowerCase());
  const strips = name.includes('strips');
  const doner = name.includes('doner');
  const halloumi = name.includes('halloumi');
  const bacon = name.includes('bacon');
  const cheese = name.includes('cheese') && !halloumi && !chipsCheese;

  if (veg) {
    return (
      <>
        <path d="M45 38 Q49 26 58 30 Q56 40 47 42 Z" fill={C.goldLight} fillOpacity="0.6" />
        <path d="M62 40 Q64 27 75 29 Q75 39 67 42 Z" fill={C.gold} fillOpacity="0.5" />
        <g transform="translate(51 28) rotate(-18)">
          <path d="M-6 1 Q-5 -5 0 -5 Q5 -5 6 1 Z" fill={C.paper} />
          <path d="M-1 1 V5 H1 V1" fill={C.paper} />
        </g>
        <ellipse cx="69" cy="35" rx="2.6" ry="2" fill={C.goldLight} />
        <ellipse cx="77" cy="38" rx="2.6" ry="2" fill={C.goldLight} />
        <ellipse cx="45" cy="34" rx="2.6" ry="2" fill={C.goldLight} />
      </>
    );
  }
  if (chipsCheese) {
    return (
      <>
        {[[46, 26, -16], [54, 22, -4], [63, 23, 8], [71, 27, 18]].map(([x, y, r], i) => (
          <rect key={i} x="-3" y="-14" width="6" height="20" rx="3" transform={`translate(${x} ${y + 14}) rotate(${r})`} fill={C.goldLight} />
        ))}
        <path d="M42 34 q8 -8 16 -1 q8 -6 18 1 q-6 8 -17 5 q-10 2 -17 -5 Z" fill={C.gold} fillOpacity="0.55" />
      </>
    );
  }
  if (popcorn) {
    return (
      <>
        {[[44, 36], [54, 29], [66, 28], [77, 37], [60, 40], [70, 34]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <circle r="4.4" fill={C.goldLight} fillOpacity="0.7" />
            <circle cx="-1.4" cy="-1.2" r="0.7" fill="currentColor" stroke="none" />
          </g>
        ))}
      </>
    );
  }
  const shapes = [];
  if (strips) {
    [[46, 26, -10], [60, 22, 2], [73, 28, 14]].forEach(([x, y, r], i) => {
      shapes.push(
        <rect key={`s${i}`} x="-4.5" y="-15" width="9" height="26" rx="4.5" transform={`translate(${x} ${y + 16}) rotate(${r})`} fill={C.goldLight} fillOpacity="0.75" />,
      );
    });
  }
  if (chicken) {
    [[45, 34], [59, 29], [73, 35]].forEach(([x, y], i) => {
      shapes.push(
        <g key={`c${i}`} transform={`translate(${x} ${y})`}>
          <path
            d="M-6 -3 Q0 -7 6 -3 Q8 3 2 6 Q-5 7 -7 2 Z"
            fill={tandoori ? C.goldDeep : C.goldLight}
            fillOpacity={tandoori ? 0.55 : 0.7}
          />
          {tandoori && (
            <>
              <path d="M-3 -1 q3 2 6 0" strokeWidth="1.6" stroke={C.gold} />
              <circle cx="1" cy="2" r="0.8" fill="currentColor" stroke="none" />
            </>
          )}
        </g>,
      );
    });
  }
  if (doner) {
    [[52, 37], [68, 38], [61, 26]].forEach(([x, y], i) => {
      shapes.push(
        <path key={`d${i}`} transform={`translate(${x} ${y})`} d="M-8 -3 Q-4 2 0 -1 T8 -3 Q6 4 0 5 T-8 4 Z" fill={C.gold} fillOpacity="0.55" />,
      );
    });
  }
  if (halloumi) {
    shapes.push(
      <rect key="h" x="49" y="26" width="21" height="9" rx="2.5" transform="rotate(-8 59 30)" fill={C.paper} />,
    );
  }
  if (bacon) {
    shapes.push(
      <path key="b" d="M46 31 q6 -5 12 0 t12 0" strokeWidth="4.4" stroke={C.goldLight} />,
      <path key="bl" d="M46 31 q6 -5 12 0 t12 0" strokeWidth="1.5" />,
    );
  }
  if (cheese) {
    shapes.push(<path key="ch" d="M46 37 q7 -6 14 -1 q7 -4 14 2 q-8 6 -15 3 q-8 1 -13 -4 Z" fill={C.gold} fillOpacity="0.6" />);
  }
  if (shapes.length === 0) {
    shapes.push(
      <path key="fallback" transform="translate(60 32)" d="M-6 -3 Q0 -7 6 -3 Q8 3 2 6 Q-5 7 -7 2 Z" fill={C.goldLight} fillOpacity="0.7" />,
    );
  }
  return shapes;
}

function WrapArt({ item }) {
  const desc = (item.description || '').toLowerCase();
  const sauce = desc.includes('bbq') ? C.goldDeep : desc.includes('sweet chilli') ? C.gold : desc.includes('mint') ? C.goldDeep : C.paper;
  const sauceInk = sauce === C.paper;
  return (
    <ArtFrame label={item.name}>
      <Layer i={0}>
        <ellipse cx="60" cy="106" rx="38" ry="6" fill={C.paper} />
      </Layer>
      <Layer i={1}>
        <path d="M35 80 Q33 42 60 30 Q87 42 85 80 Z" fill={C.deep} />
        <path d="M44 74 Q44 48 60 38" strokeOpacity="0.35" strokeWidth="1.8" />
      </Layer>
      <Layer i={2}>
        <path d="M32 104 L43 66 H77 L88 104 Z" fill={C.paper} />
        <path d="M38 91 H82" strokeWidth="3" stroke={C.gold} />
        <path d="M60 66 V104" strokeOpacity="0.3" strokeWidth="1.5" />
      </Layer>
      <Layer i={3}>
        <ellipse cx="60" cy="40" rx="19" ry="7.5" fill={C.paper} />
        {wrapFillings(item)}
      </Layer>
      <Layer i={4}>
        <path
          d="M39 42 C42 32 48 32 51 39 C54 30 61 30 64 38 C67 30 74 31 77 39 C80 33 84 35 84 42 Z"
          fill={C.paper}
        />
        <path d="M44 40 q4 -3 8 0 M62 39 q4 -3 8 0" strokeWidth="1.4" strokeOpacity="0.4" />
      </Layer>
      <Layer i={5}>
        <path d="M42 35 q6 8 12 0 t12 0 t12 0" strokeWidth={sauceInk ? 3 : 2.6} stroke={sauce} />
        {sauceInk && <path d="M42 35 q6 8 12 0 t12 0 t12 0" strokeWidth="1.4" />}
        <circle cx="86" cy="47" r="2" fill={sauce} stroke="none" />
        <circle cx="33" cy="52" r="1.6" fill={sauce} stroke="none" />
      </Layer>
    </ArtFrame>
  );
}

/* ------------------------------------------------------------------ */
/*  Biryani                                                            */
/* ------------------------------------------------------------------ */

function BiryaniArt({ item }) {
  const name = item.name.toLowerCase();
  const prawn = name.includes('prawn');
  const lamb = name.includes('lamb');
  const mixed = item.id === 199;
  const protein = prawn ? 'prawn' : lamb ? 'lamb' : 'chicken';
  return (
    <ArtFrame label={item.name}>
      <Layer i={0}>
        <ellipse cx="60" cy="103" rx="40" ry="6" fill={C.paper} />
      </Layer>
      <Layer i={1}>
        <path d="M23 66 Q25 100 60 100 Q95 100 97 66 Z" fill={C.deep} />
        <path d="M20 72 q-8 4 0 10 M100 72 q8 4 0 10" strokeWidth="2" />
        <path d="M27 80 Q42 86 60 86 Q78 86 93 80" strokeOpacity="0.3" strokeWidth="1.6" />
      </Layer>
      <Layer i={2}>
        <path d="M27 66 Q31 44 47 38 Q58 28 70 35 Q89 42 93 66 Z" fill={C.paper} />
        <path
          d="M40 54 l4 -3 M52 46 l4 -3 M64 43 l4 -3 M76 51 l4 -3 M47 61 l4 -3 M70 59 l4 -3"
          strokeWidth="1.5"
          strokeOpacity="0.4"
        />
      </Layer>
      <Layer i={3}>
        {protein === 'prawn' ? (
          <>
            {[[44, 56, -12], [62, 48, 10], [76, 58, -6]].map(([x, y, r], i) => (
              <path
                key={i}
                transform={`translate(${x} ${y}) rotate(${r})`}
                d="M-7 2 Q-6 -6 1 -6 Q7 -6 7 0 Q7 4 3 4 Q0 4 0 1 Q0 -2 -2 0 Q-4 2 -7 2 Z"
                fill={C.goldLight}
                fillOpacity="0.8"
              />
            ))}
          </>
        ) : (
          [[44, 55], [62, 48], [76, 57], [54, 63]].map(([x, y], i) => {
            const dark = protein === 'lamb' || (mixed && i % 2 === 1);
            return (
              <path
                key={i}
                transform={`translate(${x} ${y}) rotate(${i * 18 - 20})`}
                d="M-7 -3 Q0 -7 7 -3 Q9 3 3 6 Q-5 7 -8 2 Z"
                fill={dark ? C.goldDeep : C.goldLight}
                fillOpacity={dark ? 0.5 : 0.75}
              />
            );
          })
        )}
      </Layer>
      <Layer i={4}>
        <path d="M38 50 q8 -6 16 -3 M60 42 q9 -4 16 2" strokeWidth="2" stroke={C.gold} />
        <path d="M50 36 q8 4 16 0" strokeWidth="1.6" stroke={C.gold} strokeOpacity="0.7" />
        <circle cx="50" cy="58" r="1.8" fill={C.goldLight} />
        <circle cx="68" cy="54" r="1.8" fill={C.goldLight} />
        <circle cx="84" cy="62" r="1.8" fill={C.goldLight} />
        <path d="M58 62 q3 -6 8 -3 q-2 6 -8 3 Z" fill={C.goldLight} fillOpacity="0.7" strokeWidth="1.7" />
      </Layer>
      <Layer i={5}>
        <path d="M46 26 q-6 -7 0 -14 M64 22 q6 -7 0 -14" strokeOpacity="0.35" strokeWidth="1.8" />
      </Layer>
    </ArtFrame>
  );
}

const BIRYANI_MEAT_SPOTS = [
  [[44, 55], [62, 48], [76, 57], [54, 63]],
  [[38, 60], [56, 43], [72, 64], [82, 52]],
];
const BIRYANI_PRAWN_SPOTS = [
  [[44, 56, -12], [62, 48, 10], [76, 58, -6]],
  [[50, 59, 14], [68, 53, -10], [82, 58, 6]],
];
const BIRYANI_GARNISH_SHIFT = ['', 'translate(6 3) rotate(8 60 50)'];

function BiryaniProtein({ item, variant = 0 }) {
  const name = item.name.toLowerCase();
  const prawn = name.includes('prawn');
  const lamb = name.includes('lamb');
  const mixed = item.id === 199;
  const protein = prawn ? 'prawn' : lamb ? 'lamb' : 'chicken';
  if (protein === 'prawn') {
    return (
      <>
        {BIRYANI_PRAWN_SPOTS[variant % 2].map(([x, y, r], i) => (
          <path
            key={i}
            transform={`translate(${x} ${y}) rotate(${r})`}
            d="M-7 2 Q-6 -6 1 -6 Q7 -6 7 0 Q7 4 3 4 Q0 4 0 1 Q0 -2 -2 0 Q-4 2 -7 2 Z"
            fill={C.goldLight}
            fillOpacity="0.8"
          />
        ))}
      </>
    );
  }
  return (
    <>
      {BIRYANI_MEAT_SPOTS[variant % 2].map(([x, y], i) => {
        const dark = protein === 'lamb' || (mixed && i % 2 === 1);
        return (
          <path
            key={i}
            transform={`translate(${x} ${y}) rotate(${i * 18 - 20 + variant * 25})`}
            d="M-7 -3 Q0 -7 7 -3 Q9 3 3 6 Q-5 7 -8 2 Z"
            fill={dark ? C.goldDeep : C.goldLight}
            fillOpacity={dark ? 0.5 : 0.75}
          />
        );
      })}
    </>
  );
}

function BiryaniGarnish() {
  return (
    <>
      <path d="M38 50 q8 -6 16 -3 M60 42 q9 -4 16 2" strokeWidth="2" stroke={C.gold} />
      <path d="M50 36 q8 4 16 0" strokeWidth="1.6" stroke={C.gold} strokeOpacity="0.7" />
      <circle cx="50" cy="58" r="1.8" fill={C.goldLight} />
      <circle cx="68" cy="54" r="1.8" fill={C.goldLight} />
      <circle cx="84" cy="62" r="1.8" fill={C.goldLight} />
      <path d="M58 62 q3 -6 8 -3 q-2 6 -8 3 Z" fill={C.goldLight} fillOpacity="0.7" strokeWidth="1.7" />
    </>
  );
}

/* One big biryani handi: each picked biryani adds its own protein pieces and
   garnish onto the same rice mound. */
function BiryaniHero({ slots, pending, label }) {
  const filled = slots.filter((slot) => slot.item);
  const hasAny = filled.length > 0;

  return (
    <HeroSvg label={label}>
      {hasAny && (
        <>
          <Layer key="b-plate" i={0}>
            <ellipse cx="60" cy="103" rx="40" ry="6" fill={C.paper} />
          </Layer>
          <Layer key="b-handi" i={1}>
            <path d="M23 66 Q25 100 60 100 Q95 100 97 66 Z" fill={C.deep} />
            <path d="M20 72 q-8 4 0 10 M100 72 q8 4 0 10" strokeWidth="2" />
            <path d="M27 80 Q42 86 60 86 Q78 86 93 80" strokeOpacity="0.3" strokeWidth="1.6" />
          </Layer>
          <Layer key="b-rice" i={2}>
            <path d="M27 66 Q31 44 47 38 Q58 28 70 35 Q89 42 93 66 Z" fill={C.paper} />
            <path
              d="M40 54 l4 -3 M52 46 l4 -3 M64 43 l4 -3 M76 51 l4 -3 M47 61 l4 -3 M70 59 l4 -3"
              strokeWidth="1.5"
              strokeOpacity="0.4"
            />
          </Layer>
        </>
      )}
      {filled.map((slot, k) => (
        <g
          key={slot.key}
          className="deal-part"
          data-step-key={slot.key}
          data-state="filled"
          data-item-id={slot.item.id}
          data-label={slot.item.name}
          aria-hidden="true"
        >
          <Layer i={3 + k * 2}>
            <BiryaniProtein item={slot.item} variant={k} />
          </Layer>
          <Layer i={4 + k * 2}>
            <g transform={BIRYANI_GARNISH_SHIFT[k % 2] || undefined}>
              <BiryaniGarnish />
            </g>
          </Layer>
        </g>
      ))}
      {hasAny && (
        <Layer key="b-steam" i={3 + filled.length * 2}>
          <path d="M46 26 q-6 -7 0 -14 M64 22 q6 -7 0 -14" strokeOpacity="0.35" strokeWidth="1.8" />
        </Layer>
      )}
      {pending && (
        <g
          key={pending.key}
          className="deal-part"
          data-step-key={pending.key}
          data-state="pending"
          aria-hidden="true"
        >
          {hasAny ? (
            <g className="deal-ghost">
              <path d="M34 58 Q30 34 60 22 Q90 34 86 58" />
              <path d="M46 18 q-6 -7 0 -14 M68 18 q6 -7 0 -14" />
            </g>
          ) : (
            <GhostPart kind="biryani" />
          )}
        </g>
      )}
    </HeroSvg>
  );
}

/* ------------------------------------------------------------------ */
/*  Curry                                                              */
/* ------------------------------------------------------------------ */

function CurryArt({ item }) {
  const name = item.name.toLowerCase();
  const desc = (item.description || '').toLowerCase();
  const text = `${name} ${desc}`;
  let gravy = C.gold;
  let gravyOpacity = 0.35;
  if (/butter|masala|korma/.test(text)) {
    gravy = C.goldLight;
    gravyOpacity = 0.85;
  } else if (/madras|chettinad|chukka|legend/.test(text)) {
    gravy = C.goldDeep;
    gravyOpacity = 0.42;
  } else if (/jalfrezi|garlic/.test(text)) {
    gravy = C.gold;
    gravyOpacity = 0.45;
  }
  const paneer = name.includes('paneer');
  const veg = item.vegetarian;
  const lamb = name.includes('lamb');
  const beef = name.includes('beef');
  const protein = paneer ? 'paneer' : veg ? 'veg' : lamb ? 'lamb' : beef ? 'beef' : 'chicken';
  const creamy = /butter|korma|masala/.test(text);
  const korma = /korma/.test(text);
  const butter = /butter/.test(text);
  const jalfrezi = /jalfrezi/.test(text);
  const garlic = /garlic/.test(text);
  const legend = /legend/.test(text);
  const dryDish = name.includes('(dry)');

  return (
    <ArtFrame label={item.name}>
      <Layer i={0}>
        <ellipse cx="60" cy="99" rx="43" ry="7" fill={C.paper} />
      </Layer>
      <Layer i={1}>
        <path d="M22 64 Q25 99 60 99 Q95 99 98 64 Z" fill={C.deep} />
        <path d="M31 82 Q45 88 60 88 Q75 88 89 82" strokeOpacity="0.3" strokeWidth="1.6" />
      </Layer>
      <Layer i={2}>
        <ellipse cx="60" cy="64" rx="38" ry="10" fill={C.paper} />
        <ellipse cx="60" cy="64" rx="32" ry="7.2" fill={gravy} fillOpacity={gravyOpacity} />
      </Layer>
      <Layer i={3}>
        {protein === 'paneer' &&
          [[45, 62], [60, 58], [74, 63], [55, 68]].map(([x, y], i) => (
            <rect key={i} x={x - 4.5} y={y - 4} width="9" height="8" rx="1.8" fill={C.paper} transform={`rotate(${i * 16 - 12} ${x} ${y})`} />
          ))}
        {protein === 'veg' && (
          <>
            <circle cx="46" cy="62" r="3" fill={C.goldLight} />
            <circle cx="58" cy="67" r="2.8" fill={C.goldLight} />
            <circle cx="70" cy="60" r="3" fill={C.goldLight} />
            <rect x="74" y="64" width="7" height="6" rx="1.5" fill={C.goldDeep} fillOpacity="0.4" transform="rotate(18 77 67)" />
            <circle cx="52" cy="59" r="2.6" fill={C.gold} fillOpacity="0.5" />
          </>
        )}
        {(protein === 'chicken' || protein === 'lamb' || protein === 'beef') &&
          [[45, 62], [61, 58], [75, 63], [53, 68]].map(([x, y], i) => (
            <path
              key={i}
              transform={`translate(${x} ${y}) rotate(${i * 22 - 16})`}
              d="M-6 -3 Q0 -6 6 -3 Q7 3 1 5 Q-6 5 -7 1 Z"
              fill={protein === 'lamb' ? C.goldDeep : C.goldLight}
              fillOpacity={protein === 'beef' ? 0.42 : 0.72}
            />
          ))}
      </Layer>
      <Layer i={4}>
        {creamy ? (
          <>
            <path d="M42 63 q9 -5 18 0 t18 0" strokeWidth="3.2" stroke={C.paper} />
            <path d="M42 63 q9 -5 18 0 t18 0" strokeWidth="1.3" strokeOpacity="0.45" />
            <path d="M58 55 q3 -6 8 -3 q-2 6 -8 3 Z" fill={C.goldLight} strokeWidth="1.7" />
            {butter && (
              <>
                <rect x="46" y="55" width="9" height="7" rx="1.6" transform="rotate(-14 50 58)" fill={C.goldLight} strokeWidth="1.6" />
                <path d="M49 56 l4 4" strokeWidth="1.2" />
              </>
            )}
            {korma &&
              [[44, 60, -20], [54, 55, 30], [66, 58, -8], [76, 65, 18], [52, 67, 8]].map(([x, y, r], i) => (
                <ellipse
                  key={i}
                  cx={x}
                  cy={y}
                  rx="4"
                  ry="1.6"
                  transform={`rotate(${r} ${x} ${y})`}
                  fill={C.paper}
                  strokeWidth="1.3"
                />
              ))}
          </>
        ) : (
          <>
            <path d="M48 54 q3 -6 8 -3 q-2 6 -8 3 Z" fill={C.goldLight} fillOpacity="0.7" strokeWidth="1.7" />
            <path d="M68 55 q3 -6 8 -3 q-2 6 -8 3 Z" fill={C.goldLight} fillOpacity="0.7" strokeWidth="1.7" />
            {/madras|chilli|hot/.test(text) && (
              <>
                <circle cx="58" cy="62" r="3.4" strokeWidth="1.9" />
                <path d="M58 58.6 q1 -3 4 -3" strokeWidth="1.6" />
              </>
            )}
            {jalfrezi &&
              [[42, 60, -18], [62, 66, 12], [76, 58, -8]].map(([x, y, r], i) => (
                <path
                  key={i}
                  transform={`translate(${x} ${y}) rotate(${r})`}
                  d="M-7 0 Q0 -4 7 0"
                  strokeWidth="3.2"
                  stroke={C.goldLight}
                />
              ))}
            {garlic &&
              [[46, 58], [60, 54], [72, 62], [54, 66]].map(([x, y], i) => (
                <g key={i} transform={`translate(${x} ${y}) rotate(${i * 28})`}>
                  <ellipse rx="3.2" ry="1.8" fill={C.paper} strokeWidth="1.3" />
                  <circle cx="4" cy="-2" r="0.9" fill={C.goldLight} stroke="none" />
                </g>
              ))}
            {legend && (
              <g transform="translate(74 55)">
                <circle r="5" fill={C.goldDeep} fillOpacity="0.35" strokeWidth="1.8" />
                <path d="M0 -5 V5 M-5 0 H5 M-3.5 -3.5 L3.5 3.5 M3.5 -3.5 L-3.5 3.5" strokeWidth="1.3" />
              </g>
            )}
            {dryDish &&
              [[42, 62], [56, 55], [66, 68], [80, 60], [70, 52]].map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r="1.5" fill={C.goldDeep} stroke="none" />
              ))}
          </>
        )}
      </Layer>
    </ArtFrame>
  );
}

/* ------------------------------------------------------------------ */
/*  Rice                                                               */
/* ------------------------------------------------------------------ */

function RiceArt({ item }) {
  const name = item.name.toLowerCase();
  const jeera = name.includes('jeera');
  const egg = name.includes('egg');
  const veg = name.includes('veg');
  const mushroom = name.includes('mushroom');
  const chicken = name.includes('chicken');
  const lamb = name.includes('lamb');
  const prawn = name.includes('prawn');

  return (
    <ArtFrame label={item.name}>
      <Layer i={0}>
        <ellipse cx="60" cy="93" rx="44" ry="9" fill={C.paper} />
      </Layer>
      <Layer i={1}>
        <path d="M22 89 Q25 62 44 50 Q58 38 74 48 Q94 58 98 89 Q60 100 22 89 Z" fill={C.paper} />
        <path d="M34 80 Q38 60 54 52" strokeOpacity="0.3" strokeWidth="1.6" />
        <path
          d="M42 74 l4 -3 M54 66 l4 -3 M66 62 l4 -3 M78 70 l4 -3 M50 84 l4 -3 M68 80 l4 -3 M82 82 l4 -3"
          strokeWidth="1.4"
          strokeOpacity="0.4"
        />
      </Layer>
      <Layer i={2}>
        {jeera &&
          [[44, 68], [58, 60], [74, 64], [52, 78], [68, 74], [84, 74], [63, 52]].map(([x, y], i) => (
            <path key={i} d={`M${x} ${y} q3 -3 6 -1`} strokeWidth="2" stroke={C.goldDeep} />
          ))}
        {egg &&
          [[46, 68, -22], [62, 60, 12], [76, 68, -8], [54, 80, 18]].map(([x, y, r], i) => (
            <rect key={i} x="-6" y="-2.4" width="12" height="4.8" rx="2.4" transform={`translate(${x} ${y}) rotate(${r})`} fill={C.goldLight} />
          ))}
        {veg && (
          <>
            {[[44, 68], [58, 60], [72, 64], [52, 80], [68, 76], [84, 74]].map(([x, y], i) => (
              <circle key={`p${i}`} cx={x} cy={y} r="2.4" fill={C.goldLight} />
            ))}
            {[[62, 72], [78, 82]].map(([x, y], i) => (
              <rect key={`r${i}`} x={x - 3} y={y - 2.4} width="6" height="4.8" rx="1.4" fill={C.gold} transform={`rotate(${i ? 24 : -14} ${x} ${y})`} />
            ))}
          </>
        )}
        {mushroom &&
          [[46, 68], [64, 58], [76, 70], [56, 82]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${i * 26 - 20})`}>
              <path d="M-6 1 Q-5 -5 0 -5 Q5 -5 6 1 Z" fill={C.deep} />
              <path d="M-1 1 V5 H1 V1" fill={C.paper} />
            </g>
          ))}
        {(chicken || lamb || prawn) &&
          (prawn
            ? [[46, 68], [66, 60], [78, 74]].map(([x, y], i) => (
                <path
                  key={i}
                  transform={`translate(${x} ${y}) rotate(${i * 20 - 15})`}
                  d="M-6 2 Q-5 -5 1 -5 Q6 -5 6 0 Q6 3 3 3 Q0 3 0 0 Q0 -2 -2 0 Q-4 2 -6 2 Z"
                  fill={C.goldLight}
                />
              ))
            : [[46, 68], [62, 58], [76, 68], [56, 82]].map(([x, y], i) => (
                <path
                  key={i}
                  transform={`translate(${x} ${y}) rotate(${i * 18 - 18})`}
                  d="M-6 -3 Q0 -6 6 -3 Q7 3 1 5 Q-6 5 -7 1 Z"
                  fill={lamb ? C.goldDeep : C.goldLight}
                  fillOpacity={lamb ? 0.5 : 0.75}
                />
              )))}
      </Layer>
      <Layer i={3}>
        <path d="M64 48 q3 -6 8 -3 q-2 6 -8 3 Z" fill={C.goldLight} strokeWidth="1.7" />
        <path d="M52 54 q2 -5 6 -3 q-1 5 -6 3 Z" fill={C.goldLight} strokeWidth="1.5" />
      </Layer>
    </ArtFrame>
  );
}

/* ------------------------------------------------------------------ */
/*  Naan                                                               */
/* ------------------------------------------------------------------ */

function NaanArt({ item }) {
  const name = item.name.toLowerCase();
  const garlic = name.includes('garlic');
  const chilli = name.includes('chilli');
  const peshwari = name.includes('peshwari');
  const blisters = [[46, 46], [72, 54], [52, 72], [78, 79], [62, 88], [64, 62]];
  return (
    <ArtFrame label={item.name}>
      <Layer i={0}>
        <ellipse cx="60" cy="99" rx="42" ry="8" fill={C.paper} />
      </Layer>
      <Layer i={1}>
        <path d="M60 22 Q78 26 88 48 Q96 70 86 88 Q74 100 60 98 Q46 100 34 88 Q24 70 32 48 Q42 26 60 22 Z" fill={C.deep} />
        <path d="M48 40 Q40 58 44 76" strokeOpacity="0.3" strokeWidth="1.6" />
      </Layer>
      <Layer i={2}>
        {blisters.map(([x, y], i) => (
          <ellipse
            key={i}
            cx={x}
            cy={y}
            rx={i % 2 ? 6 : 7}
            ry={i % 2 ? 4 : 4.5}
            fill={C.gold}
            fillOpacity="0.38"
            strokeWidth="1.6"
            transform={`rotate(${i * 24 - 30} ${x} ${y})`}
          />
        ))}
      </Layer>
      <Layer i={3}>
        {peshwari ? (
          <>
            {[[46, 52], [68, 48], [78, 68], [50, 78], [64, 86]].map(([x, y], i) => (
              <path
                key={i}
                transform={`translate(${x} ${y}) rotate(${i * 34 - 20})`}
                d="M-6 0 Q0 -4 6 0 Q0 4 -6 0 Z"
                fill={C.paper}
              />
            ))}
            <path d="M42 64 q18 -10 36 0 M48 84 q12 6 24 0" strokeWidth="1.8" stroke={C.goldDeep} strokeOpacity="0.6" />
          </>
        ) : (
          <>
            <path d="M44 56 q6 4 14 0 M64 74 q6 4 12 0" strokeWidth="1.8" stroke={C.paper} strokeOpacity="0.75" />
            {garlic &&
              [[48, 46], [66, 38], [74, 54], [54, 66], [80, 72], [60, 82], [44, 74]].map(([x, y], i) => (
                <g key={i} transform={`translate(${x} ${y}) rotate(${i * 31})`}>
                  <ellipse rx="2.8" ry="1.8" fill={C.paper} strokeWidth="1.5" />
                  <circle cx="5" cy="3" r="1.1" fill={C.goldLight} stroke="none" />
                </g>
              ))}
            {chilli &&
              [[48, 50], [66, 42], [76, 62], [54, 72], [68, 82]].map(([x, y], i) => (
                <g key={i} transform={`translate(${x} ${y}) rotate(${i * 24})`}>
                  <circle r="3.6" strokeWidth="1.9" />
                  <circle r="0.9" fill="currentColor" stroke="none" />
                </g>
              ))}
            {!garlic && !chilli && (
              <>
                <circle cx="52" cy="52" r="2.4" fill={C.gold} fillOpacity="0.6" />
                <circle cx="72" cy="64" r="2.4" fill={C.gold} fillOpacity="0.6" />
                <circle cx="60" cy="80" r="2.4" fill={C.gold} fillOpacity="0.6" />
                <path d="M58 44 q8 -4 14 2" strokeWidth="2" stroke={C.gold} />
              </>
            )}
            <path d="M60 32 q4 8 0 14" strokeWidth="1.7" strokeOpacity="0.45" />
          </>
        )}
      </Layer>
    </ArtFrame>
  );
}

/* ------------------------------------------------------------------ */
/*  Side orders (fries, rings, mushrooms, sides & dips)                */
/* ------------------------------------------------------------------ */

const FRY_STICKS = [
  [34, -12, 0], [42, 8, 1], [50, -5, 0], [58, 12, 1], [66, -8, 0],
  [74, 6, 1], [82, 14, 0], [46, 20, 1], [62, 0, 0], [78, -15, 1],
];

const LARGE_FRY_EXTRAS = [
  [40, -18, 1], [56, 16, 0], [72, -16, 1], [86, 2, 0], [50, 24, 0], [88, -8, 1],
];

function FriesPile({ y = 92, variant = 'straight', large = false }) {
  if (variant === 'curly') {
    return (
      <>
        {[36, 48, 60, 72, 84].map((x, i) => (
          <path
            key={x}
            d={`M${x} ${y} q-6 -9 0 -17 t0 -17 q-4 -5 0 -9`}
            strokeWidth="4.6"
            stroke={i % 2 ? C.goldLight : C.gold}
            strokeOpacity="0.8"
          />
        ))}
        {[36, 48, 60, 72, 84].map((x) => (
          <path key={`o${x}`} d={`M${x} ${y} q-6 -9 0 -17 t0 -17 q-4 -5 0 -9`} strokeWidth="1.8" />
        ))}
      </>
    );
  }
  if (variant === 'wedges') {
    return (
      <>
        {[[40, -18], [58, 4], [76, 20], [50, 24], [68, -14]].map(([x, r], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M-9 0 L-11 -40 Q0 -47 11 -40 L9 0 Z" fill={i % 2 ? C.goldLight : C.deep} fillOpacity="0.8" />
            <path d="M-9 -10 H9" strokeOpacity="0.3" strokeWidth="1.5" />
          </g>
        ))}
      </>
    );
  }
  const sticks = large ? [...FRY_STICKS, ...LARGE_FRY_EXTRAS] : FRY_STICKS;
  return (
    <>
      {sticks.map(([x, rot, tone], i) => (
        <g key={i} transform={`translate(${x} ${y + (i % 3) * 3}) rotate(${rot})`}>
          <rect x="-3.6" y="-46" width="7.2" height="48" rx="3.6" fill={tone ? C.goldLight : C.paper} fillOpacity="0.9" />
        </g>
      ))}
    </>
  );
}

function loadedToppings(name) {
  if (name.includes('godfather')) {
    return (
      <>
        {[[42, 64], [62, 58], [78, 68], [52, 76]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <circle r="5.4" fill={C.gold} fillOpacity="0.6" />
            <circle r="1.1" fill="currentColor" stroke="none" />
          </g>
        ))}
        <path d="M36 82 q8 -8 14 -6 M70 50 q6 6 14 4" strokeWidth="2.4" stroke={C.goldDeep} />
        <circle cx="56" cy="50" r="3" strokeWidth="1.8" />
        <circle cx="80" cy="80" r="3" strokeWidth="1.8" />
      </>
    );
  }
  if (name.includes('bbq chicken')) {
    return (
      <>
        {[[42, 62], [56, 54], [72, 60], [64, 74], [80, 74]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="4.2" fill={C.goldLight} fillOpacity="0.75" />
        ))}
        <path d="M38 78 q8 -8 16 -2 M66 46 q6 6 12 2" strokeWidth="2.4" stroke={C.goldDeep} />
        <path d="M50 42 a6 6 0 0 1 10 3 M74 84 a5 5 0 0 1 8 1" strokeWidth="1.8" />
      </>
    );
  }
  if (name.includes('doner')) {
    return (
      <>
        {[[48, 60, -10], [68, 56, 8], [60, 74, 0], [78, 70, 14]].map(([x, y, r], i) => (
          <path
            key={i}
            transform={`translate(${x} ${y}) rotate(${r})`}
            d="M-8 -3 Q-4 2 0 -1 T8 -3 Q6 4 0 5 T-8 4 Z"
            fill={C.gold}
            fillOpacity="0.55"
          />
        ))}
        <path d="M36 80 q8 -6 14 0 M68 44 q6 -5 12 0" strokeWidth="2" stroke={C.paper} />
        <circle cx="54" cy="44" r="3.2" strokeWidth="1.8" />
      </>
    );
  }
  if (name.includes('bacon')) {
    return (
      <>
        <path d="M36 72 q8 -7 16 -1 t16 -1 t14 -2" strokeWidth="4.6" stroke={C.goldLight} />
        <path d="M36 72 q8 -7 16 -1 t16 -1 t14 -2" strokeWidth="1.6" />
        <path d="M40 58 q8 -6 16 0 t16 -1 t12 -1" strokeWidth="4" stroke={C.gold} />
        <path d="M40 58 q8 -6 16 0 t16 -1 t12 -1" strokeWidth="1.4" />
      </>
    );
  }
  if (name.includes('grilled chicken') || name.includes('tandoori')) {
    return (
      <>
        {[[44, 62], [60, 54], [74, 64], [56, 76]].map(([x, y], i) => (
          <path
            key={i}
            transform={`translate(${x} ${y}) rotate(${i * 20 - 16})`}
            d="M-7 -3 Q0 -7 7 -3 Q9 3 3 6 Q-5 7 -8 2 Z"
            fill={C.goldLight}
            fillOpacity="0.75"
          />
        ))}
        {name.includes('tandoori') && <path d="M40 48 q20 -10 40 2" strokeWidth="2.4" stroke={C.goldDeep} />}
      </>
    );
  }
  return null;
}

function sideVariant(item) {
  const name = item.name.toLowerCase();
  if (name.includes('tub of sauce')) return 'sauce';
  if (name.includes('onion rings')) return 'rings';
  if (name.includes('mushroom')) return 'mushrooms';
  if (name.includes('hash brown')) return 'hashbrowns';
  if (name.includes('side salad')) return 'salad';
  if (name.includes('coleslaw')) return 'slaw';
  if (name.includes('pitta')) return 'pitta';
  if (name.includes('butty')) return 'butty';
  if (name.includes('scampi')) return 'scampi';
  return 'fries';
}

function sideLayers(item) {
  const name = item.name.toLowerCase();
  const desc = (item.description || '').toLowerCase();
  const text = `${name} ${desc}`;
  const variant = sideVariant(item);
  const layers = [];
  const plate = <ellipse cx="60" cy="100" rx="44" ry="8" fill={C.paper} />;

  if (variant === 'sauce') {
    layers.push(<ellipse cx="60" cy="102" rx="38" ry="6" fill={C.paper} />);
    layers.push(
      <>
        <path d="M34 58 H86 L79 100 Q60 106 41 100 Z" fill={C.deep} />
        <ellipse cx="60" cy="58" rx="26" ry="7" fill={C.paper} />
      </>,
    );
    layers.push(
      <>
        <ellipse cx="60" cy="59" rx="20" ry="5" fill={C.gold} fillOpacity="0.5" />
        <path d="M48 59 q6 -5 12 0 t12 0" strokeWidth="2.4" />
      </>,
    );
    return layers;
  }

  if (variant === 'rings') {
    const ring = (cy, rx) => (
      <>
        <ellipse cx="60" cy={cy} rx={rx} ry={rx * 0.42} fill={C.goldLight} fillOpacity="0.5" />
        <ellipse cx="60" cy={cy} rx={rx - 7} ry={(rx - 7) * 0.42} strokeWidth="1.8" />
      </>
    );
    layers.push(<ellipse cx="60" cy="101" rx="42" ry="7" fill={C.paper} />);
    layers.push(<g key="r1">{ring(84, 34)}</g>);
    layers.push(<g key="r2">{ring(64, 32)}</g>);
    layers.push(<g key="r3">{ring(44, 30)}</g>);
    return layers;
  }

  if (variant === 'mushrooms') {
    const creamy = name.includes('creamy');
    layers.push(plate);
    layers.push(
      <>
        <path d="M26 66 Q28 98 60 98 Q92 98 94 66 Z" fill={C.deep} />
        <ellipse cx="60" cy="66" rx="34" ry="8" fill={C.paper} />
      </>,
    );
    layers.push(
      <>
        {[[44, 64], [60, 58], [74, 66], [56, 74]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${i * 24 - 20})`}>
            <path d="M-10 2 Q-8 -9 0 -9 Q8 -9 10 2 Z" fill={C.goldLight} fillOpacity="0.6" />
            <path d="M-2 2 V8 H2 V2" fill={C.paper} />
            {!creamy && (
              <>
                <circle cx="-4" cy="-3" r="1" fill="currentColor" stroke="none" />
                <circle cx="3" cy="0" r="1" fill="currentColor" stroke="none" />
                <circle cx="0" cy="-6" r="1" fill="currentColor" stroke="none" />
              </>
            )}
          </g>
        ))}
        {creamy && <path d="M34 68 q26 -10 52 0" strokeWidth="2.4" stroke={C.gold} />}
      </>,
    );
    return layers;
  }

  if (variant === 'hashbrowns') {
    layers.push(plate);
    [[36, 84, -10], [84, 84, 10], [60, 62, 0]].forEach(([x, y, r]) => {
      layers.push(
        <g transform={`translate(${x} ${y}) rotate(${r})`}>
          <rect x="-22" y="-10" width="44" height="20" rx="8" fill={C.goldLight} fillOpacity="0.6" />
          <circle cx="-10" cy="-2" r="1.4" fill="currentColor" stroke="none" />
          <circle cx="4" cy="3" r="1.2" fill="currentColor" stroke="none" />
          <circle cx="12" cy="-3" r="1.3" fill="currentColor" stroke="none" />
        </g>,
      );
    });
    return layers;
  }

  if (variant === 'salad') {
    layers.push(plate);
    layers.push(
      <>
        <path d="M22 64 Q25 98 60 98 Q95 98 98 64 Z" fill={C.deep} />
        <ellipse cx="60" cy="64" rx="38" ry="8" fill={C.paper} />
      </>,
    );
    layers.push(
      <>
        <path d="M32 64 Q34 42 52 40 Q57 54 46 64 Z" fill={C.goldLight} fillOpacity="0.5" />
        <path d="M58 62 Q62 36 82 40 Q84 56 70 64 Z" fill={C.goldLight} fillOpacity="0.4" />
        <path d="M48 64 Q54 48 66 52 Q64 64 54 66 Z" fill={C.paper} />
        <circle cx="42" cy="60" r="5" fill={C.paper} />
        <circle cx="42" cy="60" r="2.5" strokeWidth="1.3" />
        <circle cx="74" cy="60" r="4.5" fill={C.goldLight} fillOpacity="0.7" />
        <circle cx="82" cy="64" r="3" strokeWidth="1.6" />
        <path d="M56 70 q4 -5 8 0" strokeWidth="1.6" />
      </>,
    );
    return layers;
  }

  if (variant === 'slaw') {
    layers.push(plate);
    layers.push(
      <>
        <path d="M24 66 Q27 98 60 98 Q93 98 96 66 Z" fill={C.deep} />
        <ellipse cx="60" cy="66" rx="36" ry="8" fill={C.paper} />
      </>,
    );
    layers.push(
      <>
        {[[40, 64, -22], [52, 58, 14], [66, 60, -8], [78, 66, 22], [48, 70, 8], [64, 72, -18], [74, 54, -4]].map(
          ([x, y, r], i) => (
            <path
              key={i}
              d="M-9 0 Q0 -6 9 0"
              strokeWidth={i % 2 ? 3 : 2.2}
              stroke={i % 2 ? C.goldLight : C.gold}
              transform={`translate(${x} ${y}) rotate(${r})`}
            />
          ),
        )}
        <path d="M46 64 q6 -4 12 0 M60 68 q6 -4 12 0" strokeWidth="1.4" />
      </>,
    );
    return layers;
  }

  if (variant === 'pitta') {
    layers.push(plate);
    layers.push(
      <>
        <path d="M22 66 Q22 36 60 34 Q98 36 98 66 Q98 92 60 92 Q22 92 22 66 Z" fill={C.deep} />
        <path d="M30 64 Q60 54 90 64" strokeWidth="1.8" strokeOpacity="0.45" />
      </>,
    );
    const garlic = name.includes('garlic');
    const salad = text.includes('salad');
    const cheese = text.includes('cheese');
    if (garlic || salad || cheese) {
      layers.push(
        <>
          {garlic && (
            <>
              <path d="M38 58 q8 -5 16 -1 M64 56 q8 -4 16 2" strokeWidth="2.8" stroke={C.gold} />
              <circle cx="52" cy="62" r="2.2" fill={C.goldLight} />
              <circle cx="72" cy="60" r="2.2" fill={C.goldLight} />
              <circle cx="62" cy="52" r="2" fill={C.goldLight} />
            </>
          )}
          {salad && (
            <>
              <path d="M36 54 Q40 38 54 40 Q54 52 44 58 Z" fill={C.paper} fillOpacity="0.8" />
              <path d="M66 56 Q68 38 84 42 Q84 54 72 58 Z" fill={C.goldLight} fillOpacity="0.55" />
              <circle cx="58" cy="58" r="3.6" fill={C.goldLight} fillOpacity="0.7" />
            </>
          )}
          {cheese && <path d="M42 56 q8 -6 16 -1 q8 -4 16 2 q-8 6 -16 3 q-8 1 -16 -4 Z" fill={C.goldLight} fillOpacity="0.85" />}
        </>,
      );
    }
    return layers;
  }

  if (variant === 'butty') {
    const doner = name.includes('doner');
    layers.push(plate);
    layers.push(
      <path d="M24 92 V68 Q24 60 34 60 H86 Q96 60 96 68 V92 Z" fill={C.deep} />,
    );
    if (doner) {
      layers.push(
        <>
          {[[42, 62, -10], [60, 58, 6], [76, 62, 12]].map(([x, y, r], i) => (
            <path
              key={i}
              transform={`translate(${x} ${y}) rotate(${r})`}
              d="M-9 -3 Q-4 2 0 -1 T9 -3 Q7 4 0 5 T-9 4 Z"
              fill={C.gold}
              fillOpacity="0.6"
            />
          ))}
          <path d="M40 52 q15 -8 34 0" strokeWidth="2.4" stroke={C.paper} />
        </>,
      );
    } else {
      layers.push(
        <>
          {[36, 43, 50, 57, 64, 71, 78, 85].map((x, i) => (
            <rect
              key={x}
              x="-3.4"
              y={44 + (i % 2) * 3}
              width="6.8"
              height="24"
              rx="3.4"
              transform={`translate(${x} 0) rotate(${i % 2 ? 7 : -6} ${x} 66)`}
              fill={C.goldLight}
              fillOpacity="0.85"
            />
          ))}
        </>,
      );
    }
    layers.push(
      <>
        <path d="M22 62 Q24 32 60 30 Q96 32 98 62 Q60 72 22 62 Z" fill={C.goldLight} fillOpacity="0.5" />
        <path d="M40 46 q2 -2 4 0 M58 42 q2 -2 4 0 M74 48 q2 -2 4 0" strokeWidth="1.7" />
      </>,
    );
    return layers;
  }

  if (variant === 'scampi') {
    layers.push(plate);
    layers.push(<FriesPile key="fries" y={86} />);
    layers.push(
      <>
        {[[42, 80, -14], [62, 72, 8], [78, 80, -6], [54, 90, 12]].map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
            <ellipse rx="10" ry="6" fill={C.goldLight} fillOpacity="0.7" />
            <circle cx="-4" cy="-1" r="1" fill="currentColor" stroke="none" />
            <circle cx="3" cy="2" r="1" fill="currentColor" stroke="none" />
          </g>
        ))}
      </>,
    );
    layers.push(
      <>
        <path d="M84 64 A12 12 0 0 1 98 74 L86 76 Z" fill={C.goldLight} fillOpacity="0.6" />
        <path d="M36 88 Q32 74 44 70 Q48 82 40 90 Z" fill={C.goldLight} fillOpacity="0.5" />
      </>,
    );
    return layers;
  }

  // Fries / chips / wedges / loaded variations
  const loaded = name.includes('loaded');
  const large = /\(lrg\)|large/.test(name);
  const cheesy = name.includes('cheesy') || desc.includes('cheese');
  const bolognese = name.includes('bolognese');
  const friesVariant = name.includes('curly') ? 'curly' : name.includes('wedge') ? 'wedges' : 'straight';
  layers.push(plate);
  layers.push(<FriesPile key="fries" y={92} variant={friesVariant} large={large} />);
  if (cheesy) {
    layers.push(
      <>
        <path d="M34 82 q10 -12 18 -8 t22 2 t14 -8" strokeWidth="5" stroke={C.goldLight} strokeOpacity="0.9" />
        <path d="M36 76 q12 -6 22 2 t24 -4" strokeWidth="2.4" />
        <path d="M40 86 q10 2 22 -3" strokeWidth="2" strokeOpacity="0.5" />
        {large && (
          <>
            <path d="M32 88 q12 4 26 -2 t26 1" strokeWidth="4.2" stroke={C.goldLight} strokeOpacity="0.8" />
            <path d="M44 72 q10 4 20 -2" strokeWidth="2.2" stroke={C.goldLight} strokeOpacity="0.7" />
          </>
        )}
      </>,
    );
  }
  if (bolognese) {
    layers.push(
      <>
        <path d="M38 74 Q60 58 82 72 Q78 86 60 88 Q42 88 38 74 Z" fill={C.goldDeep} fillOpacity="0.45" />
        <circle cx="52" cy="74" r="2.2" fill={C.gold} fillOpacity="0.7" />
        <circle cx="68" cy="78" r="2" fill={C.gold} fillOpacity="0.7" />
      </>,
    );
  }
  if (loaded) {
    const toppings = loadedToppings(name);
    if (toppings) layers.push(toppings);
  }
  return layers;
}

function SideArt({ item }) {
  return (
    <ArtFrame label={item.name}>
      {sideLayers(item).map((node, i) => (
        <Layer key={i} i={i}>
          {node}
        </Layer>
      ))}
    </ArtFrame>
  );
}

/* ------------------------------------------------------------------ */
/*  Desserts                                                           */
/* ------------------------------------------------------------------ */

function DessertArt({ item }) {
  const name = item.name.toLowerCase();

  if (item.id === 204 || name.includes('gulab')) {
    return (
      <ArtFrame label={item.name}>
        <Layer i={0}>
          <ellipse cx="60" cy="98" rx="40" ry="7" fill={C.paper} />
        </Layer>
        <Layer i={1}>
          <path d="M26 66 Q28 96 60 96 Q92 96 94 66 Z" fill={C.deep} />
          <ellipse cx="60" cy="66" rx="34" ry="8" fill={C.paper} />
        </Layer>
        <Layer i={2}>
          {[[46, 66], [63, 62], [77, 68]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <circle r="10.5" fill={C.goldDeep} fillOpacity="0.4" />
              <path d="M-5 -4 q3 -4 8 -2" strokeWidth="1.8" stroke={C.gold} />
            </g>
          ))}
        </Layer>
        <Layer i={3}>
          <path d="M38 54 q22 -8 44 0" strokeWidth="2.2" stroke={C.gold} />
          <path d="M44 52 l4 -5 M62 48 l5 -5 M76 53 l5 -4" strokeWidth="2" stroke={C.goldLight} />
          <circle cx="54" cy="58" r="1.4" fill={C.gold} stroke="none" />
          <circle cx="70" cy="58" r="1.4" fill={C.gold} stroke="none" />
        </Layer>
      </ArtFrame>
    );
  }

  if (item.id === 205 || name.includes('dessert pizza')) {
    return (
      <ArtFrame label={item.name}>
        <Layer i={0}>
          <ellipse cx="60" cy="98" rx="42" ry="8" fill={C.paper} />
        </Layer>
        <Layer i={1}>
          <circle cx="60" cy="60" r="40" fill={C.deep} />
          <circle cx="60" cy="60" r="32" fill={C.paper} />
        </Layer>
        <Layer i={2}>
          {[[44, 52, -20], [58, 42, 8], [72, 52, 16], [52, 68, -8], [70, 68, 22]].map(([x, y, r], i) => (
            <path
              key={i}
              transform={`translate(${x} ${y}) rotate(${r})`}
              d="M-7 2 Q0 -8 7 2 Q0 5 -7 2 Z"
              fill={C.gold}
              fillOpacity="0.65"
            />
          ))}
        </Layer>
        <Layer i={3}>
          <path d="M38 56 q10 10 20 0 t20 6" strokeWidth="2.4" stroke={C.goldDeep} />
          <path d="M60 60 L60 20 M60 60 L94 42 M60 60 L90 82 M60 60 L30 82 M60 60 L26 42" strokeOpacity="0.22" strokeWidth="1.6" strokeDasharray="4 4" />
        </Layer>
      </ArtFrame>
    );
  }

  const topping = name.includes('strawberry')
    ? 'strawberry'
    : name.includes('orange')
      ? 'orange'
      : name.includes('carrot')
        ? 'carrot'
        : 'chocolate';

  return (
    <ArtFrame label={item.name}>
      <Layer i={0}>
        <ellipse cx="60" cy="96" rx="44" ry="8" fill={C.paper} />
      </Layer>
      <Layer i={1}>
        <path d="M30 86 L48 52 H86 L94 86 Q60 97 30 86 Z" fill={C.deep} />
        <path d="M34 76 Q60 86 90 77" strokeOpacity="0.35" strokeWidth="1.6" />
      </Layer>
      <Layer i={2}>
        <path d="M48 52 L58 38 H96 L86 52 Z" fill={C.paper} />
        {topping === 'chocolate' && (
          <>
            <path d="M48 52 L58 38 H96 L86 52 Z" fill={C.goldDeep} fillOpacity="0.42" />
            <path d="M50 54 q6 9 11 2 q5 8 11 1 q6 8 11 0 q3 -3 5 -7" strokeWidth="2.4" stroke={C.goldDeep} />
            <path d="M58 42 q8 -4 14 0 M72 46 q6 -3 12 0" strokeWidth="1.6" strokeOpacity="0.5" />
          </>
        )}
        {topping === 'strawberry' && (
          <>
            <path d="M52 52 Q60 58 88 50" strokeWidth="2" stroke={C.goldLight} />
            {[[52, 38], [70, 34], [84, 42]].map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y})`}>
                <path d="M0 -7 Q8 -4 6 4 Q0 9 -6 4 Q-8 -4 0 -7 Z" fill={C.gold} fillOpacity="0.65" />
                <path d="M0 -7 q-2 -3 1 -4 M0 -7 q3 -3 4 -1" strokeWidth="1.6" />
              </g>
            ))}
          </>
        )}
        {topping === 'orange' && (
          <>
            <path d="M50 50 L58 38 H96 L88 50 Z" fill={C.goldDeep} fillOpacity="0.35" />
            <g transform="translate(70 36)">
              <circle r="11" fill={C.goldLight} fillOpacity="0.75" />
              <circle r="7.5" strokeWidth="1.6" />
              <path d="M0 -11 V11 M-11 0 H11 M-7.8 -7.8 L7.8 7.8 M7.8 -7.8 L-7.8 7.8" strokeWidth="1.3" />
            </g>
          </>
        )}
        {topping === 'carrot' && (
          <>
            <path d="M48 52 L58 38 H96 L86 52 Z" fill={C.paper} />
            <path d="M50 46 q10 4 18 -1 q8 4 16 -1" strokeWidth="2.2" stroke={C.paper} />
            <path d="M34 78 Q60 88 90 79" strokeWidth="3" stroke={C.paper} />
            <path d="M62 34 q8 -2 10 5 M78 36 q6 -1 8 4" strokeWidth="2" stroke={C.gold} />
            <circle cx="70" cy="40" r="2.2" fill={C.goldDeep} fillOpacity="0.5" />
          </>
        )}
      </Layer>
      <Layer i={3}>
        <path d="M34 90 Q60 98 90 90" strokeOpacity="0.35" strokeWidth="1.8" />
        {topping === 'chocolate' && (
          <g transform="translate(76 28)">
            <path d="M-8 0 q2 -6 8 -4 q4 4 -1 8 q-6 2 -7 -4 Z" fill={C.goldDeep} fillOpacity="0.5" />
          </g>
        )}
      </Layer>
    </ArtFrame>
  );
}

/* ------------------------------------------------------------------ */
/*  Drinks                                                             */
/* ------------------------------------------------------------------ */

function DrinkArt({ item }) {
  const text = `${item.name} ${item.description || ''}`.toLowerCase();
  const isBottle = item.id === 212 || /bottle|1\.5/.test(text);
  if (isBottle) {
    return (
      <ArtFrame label={item.name}>
        <Layer i={0}>
          <path d="M50 26 H70 V38 L80 50 V98 Q80 104 74 104 H46 Q40 104 40 98 V50 L50 38 Z" fill={C.paper} />
          <path d="M52 50 L48 56 V96" strokeOpacity="0.3" strokeWidth="1.6" />
        </Layer>
        <Layer i={1}>
          <rect x="40" y="60" width="40" height="24" fill={C.goldLight} fillOpacity="0.6" />
          <path d="M40 70 q10 -6 20 0 t20 0" strokeWidth="2" stroke={C.goldDeep} />
          <rect x="50" y="16" width="20" height="10" rx="2.5" fill={C.deep} />
        </Layer>
        <Layer i={2}>
          <circle cx="52" cy="92" r="2.2" strokeWidth="1.6" />
          <circle cx="66" cy="88" r="1.6" strokeWidth="1.6" />
          <path d="M56 56 q4 -4 8 0" strokeWidth="1.6" strokeOpacity="0.5" />
        </Layer>
      </ArtFrame>
    );
  }
  return (
    <ArtFrame label={item.name}>
      <Layer i={0}>
        <rect x="42" y="30" width="36" height="66" rx="8" fill={C.paper} />
        <ellipse cx="60" cy="32" rx="18" ry="5" fill={C.deep} />
        <path d="M44 92 Q60 100 76 92" strokeOpacity="0.35" strokeWidth="1.6" />
      </Layer>
      <Layer i={1}>
        <path d="M42 46 Q60 40 78 46 V78 Q60 84 42 78 Z" fill={C.goldLight} fillOpacity="0.62" />
        <path d="M42 62 q9 -6 18 0 t18 0" strokeWidth="2.2" stroke={C.goldDeep} />
      </Layer>
      <Layer i={2}>
        <ellipse cx="60" cy="28" rx="5" ry="2.4" strokeWidth="1.6" />
        <path d="M58 27 h4" strokeWidth="1.4" />
        <circle cx="86" cy="26" r="2" strokeWidth="1.5" />
        <circle cx="93" cy="36" r="1.4" strokeWidth="1.4" />
        <circle cx="88" cy="44" r="1" fill="currentColor" stroke="none" />
      </Layer>
    </ArtFrame>
  );
}

/* ------------------------------------------------------------------ */
/*  Pending-step ghost outlines                                        */
/* ------------------------------------------------------------------ */

const GHOST_SHAPES = {
  pizza: (
    <>
      <circle cx="60" cy="62" r="44" />
      <circle cx="60" cy="62" r="30" strokeDasharray="2 7" />
    </>
  ),
  burger: (
    <>
      <path d="M24 86 Q24 70 60 70 Q96 70 96 86 Q96 96 84 96 H36 Q24 96 24 86 Z" />
      <path d="M26 56 Q30 24 60 24 Q90 24 94 56 Z" />
      <path d="M24 64 q12 8 24 0 t24 0 t24 0" />
    </>
  ),
  wrap: (
    <>
      <path d="M36 84 Q34 42 60 28 Q86 42 84 84 Z" />
      <path d="M32 104 L44 64 H76 L88 104 Z" />
    </>
  ),
  garlic: (
    <g transform="rotate(-22 60 62)">
      <rect x="20" y="72" width="78" height="18" rx="9" />
      <rect x="26" y="48" width="66" height="17" rx="8.5" />
      <rect x="32" y="25" width="54" height="16" rx="8" />
    </g>
  ),
  biryani: (
    <>
      <path d="M24 68 Q26 100 60 100 Q94 100 96 68 Z" />
      <path d="M28 66 Q34 40 60 30 Q86 40 92 66 Z" />
      <path d="M48 24 q-6 -7 0 -14 M70 22 q6 -7 0 -14" />
    </>
  ),
  curry: (
    <>
      <ellipse cx="60" cy="98" rx="42" ry="7" />
      <path d="M22 64 Q25 98 60 98 Q95 98 98 64 Z" />
      <ellipse cx="60" cy="64" rx="34" ry="8" strokeDasharray="2 6" />
    </>
  ),
  rice: (
    <>
      <ellipse cx="60" cy="94" rx="44" ry="9" />
      <path d="M22 89 Q25 62 44 50 Q58 38 74 48 Q94 58 98 89 Q60 100 22 89 Z" />
    </>
  ),
  naan: (
    <>
      <ellipse cx="60" cy="99" rx="42" ry="8" />
      <path d="M60 22 Q78 26 88 48 Q96 70 86 88 Q74 100 60 98 Q46 100 34 88 Q24 70 32 48 Q42 26 60 22 Z" />
    </>
  ),
  riceOrNaan: (
    <>
      <path d="M18 62 Q20 86 46 86 Q72 86 74 62 Z" />
      <ellipse cx="46" cy="62" rx="24" ry="6" strokeDasharray="2 6" />
      <path d="M80 28 Q94 32 100 50 Q104 72 94 86 Q86 92 80 88 Q86 68 80 28 Z" />
    </>
  ),
  side: (
    <>
      <ellipse cx="60" cy="100" rx="42" ry="7" />
      <path d="M36 58 H84 L90 96 H30 Z" />
      <path d="M40 58 L42 34 M52 58 V28 M64 58 V30 M76 58 L74 36" />
    </>
  ),
  dessert: (
    <>
      <ellipse cx="60" cy="96" rx="42" ry="8" />
      <path d="M30 86 L48 54 H86 L94 86 Q60 96 30 86 Z" />
      <path d="M48 54 L58 40 H96 L86 54 Z" />
    </>
  ),
  drink: (
    <>
      <rect x="42" y="30" width="36" height="66" rx="8" />
      <ellipse cx="60" cy="32" rx="18" ry="5" />
      <path d="M42 48 Q60 42 78 48" />
    </>
  ),
  cansOrDessert: (
    <>
      <rect x="20" y="34" width="28" height="58" rx="7" />
      <path d="M20 50 Q34 44 48 50" />
      <path d="M64 92 L76 58 H100 L106 92 Z" />
      <path d="M76 58 L82 46 H106 L100 58 Z" />
    </>
  ),
  plate: (
    <>
      <circle cx="60" cy="62" r="44" />
      <circle cx="60" cy="62" r="24" strokeDasharray="2 7" />
    </>
  ),
};

/* ------------------------------------------------------------------ */
/*  Mini extra glyphs ("Also included")                                */
/* ------------------------------------------------------------------ */

const EXTRA_GLYPHS = {
  fries: (
    <>
      <path d="M6 10h12l-1.6 9H7.6z" />
      <path d="M8.5 10V4.5M12 10V3.5M15.5 10V5.5" />
    </>
  ),
  bottle: (
    <>
      <path d="M9.5 3h5v3.2l2.2 3.2V20H7.3V9.4l2.2-3.2z" />
      <path d="M7.3 13h9.4" />
    </>
  ),
  can: (
    <>
      <rect x="7.5" y="4.5" width="9" height="15" rx="2.4" />
      <path d="M7.5 8.5h9M7.5 15.5h9" />
    </>
  ),
  doner: (
    <>
      <path d="M4 20L20 4" />
      <path d="M8 8l3 3M12 4l3 3M12 12l3 3M16 8l3 3" />
    </>
  ),
  grill: (
    <>
      <path d="M3 21L21 3" />
      <rect x="8" y="11" width="6" height="4" rx="1" transform="rotate(-45 11 13)" />
      <rect x="13" y="6" width="6" height="4" rx="1" transform="rotate(-45 16 8)" />
    </>
  ),
  salad: (
    <>
      <path d="M4 12h16c0 5-3 8-8 8s-8-3-8-8z" />
      <path d="M9 9c-1-3 2-5 4-2 2-3 5-1 3 2" />
      <path d="M5 12l3 3M15 12l-3 3" />
    </>
  ),
  curry: (
    <>
      <path d="M4 11h16c0 5-3 8-8 8s-8-3-8-8z" />
      <path d="M9 8c0-2 2-2 2-4M14 8c0-2 2-2 2-4" />
    </>
  ),
  rice: (
    <>
      <path d="M4 13h16c0 4-3 7-8 7s-8-3-8-7z" />
      <path d="M6 13c2-4 10-4 12 0" />
      <path d="M9 9.5h.01M12 8h.01M15 9.5h.01" />
    </>
  ),
  dessert: (
    <>
      <path d="M5 19h14" />
      <path d="M7 19l3-9h7l2 9" />
      <path d="M10 10V7h5v3" />
    </>
  ),
  cake: (
    <>
      <path d="M4 19h16" />
      <path d="M6 19l3-9h8l2 9" />
      <path d="M10 10V7h5v3" />
      <path d="M9 14h7" />
    </>
  ),
  pakora: (
    <>
      <circle cx="8.5" cy="14" r="4" />
      <circle cx="15" cy="12.5" r="4.5" />
      <circle cx="11.5" cy="7.5" r="3" />
    </>
  ),
  papadum: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M8.5 10h.01M14 8.5h.01M12 14.5h.01M16 14h.01" />
    </>
  ),
  raita: (
    <>
      <path d="M4 11h16c0 5-3 8-8 8s-8-3-8-8z" />
      <path d="M9 14c2-2.5 4 2.5 6 0" />
    </>
  ),
  mayo: (
    <>
      <path d="M6 10h12l-1 9H7z" />
      <path d="M9 7c1-2 5-2 6 0" />
      <path d="M12 11v4" />
    </>
  ),
  rings: (
    <>
      <ellipse cx="12" cy="8" rx="5" ry="2.6" />
      <ellipse cx="12" cy="8" rx="2" ry="1" />
      <ellipse cx="12" cy="14" rx="6" ry="3" />
      <ellipse cx="12" cy="14" rx="2.5" ry="1.2" />
    </>
  ),
};

function ExtraGlyph({ kind }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="deal-extra-icon"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {EXTRA_GLYPHS[kind] || EXTRA_GLYPHS.salad}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Main preview                                                       */
/* ------------------------------------------------------------------ */

function renderArt(kind, item) {
  switch (kind) {
    case 'pizza':
      return <PizzaArt item={item} />;
    case 'garlic':
      return <GarlicBreadArt item={item} />;
    case 'burger':
      return <BurgerArt item={item} />;
    case 'wrap':
      return <WrapArt item={item} />;
    case 'biryani':
      return <BiryaniArt item={item} />;
    case 'curry':
      return <CurryArt item={item} />;
    case 'rice':
      return <RiceArt item={item} />;
    case 'naan':
      return <NaanArt item={item} />;
    case 'side':
      return <SideArt item={item} />;
    case 'dessert':
      return <DessertArt item={item} />;
    case 'drink':
      return <DrinkArt item={item} />;
    default:
      return (
        <ArtFrame label={item.name}>
          <Layer i={0}>
            <circle cx="60" cy="62" r="42" fill={C.deep} />
            <circle cx="60" cy="62" r="28" fill={C.paper} />
          </Layer>
        </ArtFrame>
      );
  }
}

/* One big platter: every picked option sits on the same platter as a part,
   with the next pick outlined where it will land. */
function PlatterHero({ slots, pending, scene, label }) {
  const hasAny = slots.some((slot) => slot.item);
  const partBox = (key) => scene.parts?.[key] || [8, 8, 104, 104];

  return (
    <HeroSvg label={label}>
      <PlatterBase active={hasAny} />
      {slots.map((slot) => {
        const [x, y, w, h] = partBox(slot.key);
        if (slot.item) {
          return (
            <g
              key={slot.key}
              className="deal-part"
              data-step-key={slot.key}
              data-state="filled"
              data-item-id={slot.item.id}
              data-label={slot.item.name}
              aria-hidden="true"
            >
              <ArtPart kind={slot.kind} item={slot.item} x={x} y={y} w={w} h={h} />
            </g>
          );
        }
        if (pending && pending.key === slot.key) {
          return (
            <g key={slot.key} className="deal-part" data-step-key={slot.key} data-state="pending">
              <GhostPart kind={kindFromStepKey(slot.key)} x={x} y={y} w={w} h={h} backdrop={hasAny} />
            </g>
          );
        }
        return null;
      })}
    </HeroSvg>
  );
}

/* One big single-dish deal (pizza box, wrap box, etc.). */
function SingleHero({ slot, pendingKey, label }) {
  return (
    <HeroSvg label={label}>
      {slot.item ? (
        <g
          key={slot.item.id}
          className="deal-part"
          data-step-key={slot.key}
          data-state="filled"
          data-item-id={slot.item.id}
          data-label={slot.item.name}
          aria-hidden="true"
        >
          {renderArt(slot.kind, slot.item)}
        </g>
      ) : (
        slot.key === pendingKey && (
          <g key={slot.key} className="deal-part" data-step-key={slot.key} data-state="pending">
            <GhostPart kind={kindFromStepKey(slot.key)} />
          </g>
        )
      )}
    </HeroSvg>
  );
}

export function DealBuildPreview({ deal, selections }) {
  const config = DEAL_PREVIEW_CONFIG[deal.id] || { slots: deal.steps.map((step) => step.key), extras: [] };
  const slots = config.slots.map((key) => {
    const raw = selections[key]?.[0] ?? '';
    const item = raw ? menuItemMap[Number(raw)] : null;
    return { key, item, kind: kindForSlot(key, item) };
  });
  const scene = DEAL_SCENES[deal.id] || { hero: slots.length === 1 ? 'single' : 'platter' };
  const extras = config.extras || [];
  const total = slots.length;
  const filled = slots.filter((slot) => slot.item).length;
  const ratio = total ? filled / total : 0;
  const complete = total > 0 && filled === total;
  const picked = slots.filter((slot) => slot.item);
  // Reveal one outline at a time: only the next option waiting to be picked
  // shows a dashed outline, and picking it adds the next outline on the hero.
  const pending = slots.find((slot) => !slot.item) ?? null;
  const nextPendingKey = pending?.key ?? null;
  const gather = scene.gather || [];
  const gatherPending = pending && gather.includes(pending.key) ? pending : null;
  const heroLabel = picked.length
    ? `${deal.title} build: ${picked.map((slot) => slot.item.name).join(', ')}`
    : `${deal.title} build: empty outline`;

  let heroNode;
  if (scene.hero === 'pizza') {
    heroNode = <PizzaHero slots={slots} pending={pending} scene={scene} label={heroLabel} />;
  } else if (scene.hero === 'burger') {
    heroNode = (
      <BurgerHero
        slots={slots.filter((slot) => gather.includes(slot.key))}
        pending={gatherPending}
        label={heroLabel}
      />
    );
  } else if (scene.hero === 'biryani') {
    heroNode = (
      <BiryaniHero
        slots={slots.filter((slot) => gather.includes(slot.key))}
        pending={gatherPending}
        label={heroLabel}
      />
    );
  } else if (scene.hero === 'platter') {
    heroNode = <PlatterHero slots={slots} pending={pending} scene={scene} label={heroLabel} />;
  } else {
    heroNode = <SingleHero slot={slots[0]} pendingKey={nextPendingKey} label={heroLabel} />;
  }

  return (
    <div
      className="deal-preview"
      data-complete={complete ? 'true' : 'false'}
      data-total={total}
      data-filled={filled}
      data-hero={scene.hero}
    >
      <div className="deal-preview-head">
        <span className="deal-preview-kicker">
          <ChefHat size={14} aria-hidden="true" />
          Live build
        </span>
        <span className="deal-preview-count" aria-live="polite">
          {filled} / {total} added
        </span>
      </div>
      <div className="deal-preview-meter" aria-hidden="true">
        <span style={{ transform: `scaleX(${ratio})` }} />
      </div>
      <div className="deal-preview-stage" role="group" aria-label={`${deal.title} live build preview`}>
        <div className="deal-board">
          <div className="deal-hero" data-hero={scene.hero}>
            {heroNode}
          </div>
        </div>
      </div>
      {picked.length > 0 && (
        <ul className="deal-preview-picks" aria-label="Items added to the build">
          {picked.map((slot) => (
            <li key={slot.key}>
              <Check size={11} aria-hidden="true" />
              {slot.item.name}
            </li>
          ))}
        </ul>
      )}
      {extras.length > 0 && (
        <div className="deal-preview-extras">
          <span className="deal-preview-extras-label">Also included</span>
          <ul className="deal-preview-extra-list">
            {extras.map(([glyph, label], index) => (
              <li key={`${glyph}-${index}`} className="deal-extra">
                <ExtraGlyph kind={glyph} />
                {label}
              </li>
            ))}
          </ul>
        </div>
      )}
      <p className={`deal-preview-hint ${complete ? 'is-complete' : ''}`} aria-live="polite">
        {complete
          ? 'Build complete — your deal is ready for the basket.'
          : 'Pick an option and its parts are added to the picture, one by one.'}
      </p>
    </div>
  );
}
