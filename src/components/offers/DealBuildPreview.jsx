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
/*  Food palette + shared gradients (realistic filled illustration)     */
/* ------------------------------------------------------------------ */

const F = {
  line: '#3A2412',
  // pizza / italian
  tomato: '#D8402A',
  tomatoLight: '#EE6A4C',
  pepperoni: '#C8382A',
  pepperoniDark: '#8E2318',
  salami: '#B4443A',
  ham: '#E68F86',
  bacon: '#B9563B',
  baconFat: '#F3D2B8',
  doner: '#B96A38',
  bbq: '#6F3417',
  beef: '#8A5434',
  beefDark: '#5A3520',
  prawn: '#F08E72',
  tuna: '#D9B594',
  pineapple: '#F5C63C',
  pineappleDark: '#C98E22',
  corn: '#F7CE4A',
  mushroomCap: '#A98157',
  pepperRed: '#D8482E',
  pepperGreen: '#5E9A42',
  chilli: '#CC3B2A',
  onion: '#D9C1DD',
  onionPurple: '#8E5A8C',
  jalapeno: '#5E9A42',
  olive: '#3A3830',
  cheeseLight: '#FFE08A',
  feta: '#FAF4E4',
  pesto: '#6E9A48',
  garlic: '#F5E3BE',
  green: '#4E8A3E',
  greenLight: '#7CB25A',
  greenDark: '#35602B',
  // desserts / drinks
  choc: '#5A321C',
  chocDark: '#3A1E10',
  cream: '#FFF6E2',
  strawberry: '#D83244',
  sponge: '#E8B56C',
};

/* One hidden gradient sheet rendered once per preview; every art piece
   references these ids through url(#gf-...) so fills stay rich without
   repeating <defs> inside each small SVG. */
function SvgDefs() {
  return (
    <svg
      className="deal-svg-defs"
      width="0"
      height="0"
      aria-hidden="true"
      focusable="false"
      style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}
    >
      <defs>
        {/* Pizza + garlic bread */}
        <radialGradient id="gf-crust" cx="42%" cy="34%" r="72%">
          <stop offset="0%" stopColor="#F8D596" />
          <stop offset="55%" stopColor="#E9B566" />
          <stop offset="86%" stopColor="#D2913F" />
          <stop offset="100%" stopColor="#B8742C" />
        </radialGradient>
        <radialGradient id="gf-sauce" cx="45%" cy="40%" r="65%">
          <stop offset="0%" stopColor="#D84C2E" />
          <stop offset="70%" stopColor="#BE3620" />
          <stop offset="100%" stopColor="#9E2A18" />
        </radialGradient>
        <radialGradient id="gf-cheese" cx="42%" cy="36%" r="68%">
          <stop offset="0%" stopColor="#FFF4C8" />
          <stop offset="55%" stopColor="#FADB84" />
          <stop offset="100%" stopColor="#EFBE56" />
        </radialGradient>
        <linearGradient id="gf-chicken" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F9DFB4" />
          <stop offset="55%" stopColor="#E9B67A" />
          <stop offset="100%" stopColor="#CE8F50" />
        </linearGradient>

        {/* Burger */}
        <linearGradient id="gf-bun-heel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F5CB88" />
          <stop offset="100%" stopColor="#D8964A" />
        </linearGradient>
        <radialGradient id="gf-bun-top" cx="40%" cy="22%" r="82%">
          <stop offset="0%" stopColor="#FAD79B" />
          <stop offset="45%" stopColor="#E9AD5C" />
          <stop offset="85%" stopColor="#CE8938" />
          <stop offset="100%" stopColor="#B36F2A" />
        </radialGradient>
        <linearGradient id="gf-patty" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8A5632" />
          <stop offset="45%" stopColor="#6A3E22" />
          <stop offset="100%" stopColor="#4A2813" />
        </linearGradient>
        <radialGradient id="gf-crispy" cx="38%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#FAD68C" />
          <stop offset="52%" stopColor="#E6AE5C" />
          <stop offset="100%" stopColor="#BC7E34" />
        </radialGradient>
        <linearGradient id="gf-cheese-slice" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFE688" />
          <stop offset="60%" stopColor="#F8C24A" />
          <stop offset="100%" stopColor="#E9A62E" />
        </linearGradient>
        <linearGradient id="gf-halloumi" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF5D8" />
          <stop offset="100%" stopColor="#EBD097" />
        </linearGradient>
        <linearGradient id="gf-lettuce" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#B6D876" />
          <stop offset="100%" stopColor="#7DAE4A" />
        </linearGradient>
        <linearGradient id="gf-tortilla" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0%" stopColor="#F7DCAB" />
          <stop offset="55%" stopColor="#E9BE7E" />
          <stop offset="100%" stopColor="#D6A25E" />
        </linearGradient>

        {/* Sides */}
        <linearGradient id="gf-fry" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#E3A646" />
          <stop offset="35%" stopColor="#FFE59A" />
          <stop offset="65%" stopColor="#F6C763" />
          <stop offset="100%" stopColor="#D69132" />
        </linearGradient>
        <radialGradient id="gf-fried" cx="38%" cy="30%" r="78%">
          <stop offset="0%" stopColor="#FAD68E" />
          <stop offset="55%" stopColor="#E3A856" />
          <stop offset="100%" stopColor="#B8762E" />
        </radialGradient>
        <linearGradient id="gf-cheese-sauce" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFDE72" />
          <stop offset="55%" stopColor="#F4B43E" />
          <stop offset="100%" stopColor="#D98F26" />
        </linearGradient>
        <radialGradient id="gf-bolognese" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#CC572E" />
          <stop offset="55%" stopColor="#A43A1A" />
          <stop offset="100%" stopColor="#762510" />
        </radialGradient>
        <radialGradient id="gf-dip" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#FCE9B8" />
          <stop offset="65%" stopColor="#F0C670" />
          <stop offset="100%" stopColor="#DCA84C" />
        </radialGradient>
        <linearGradient id="gf-bread" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F4D096" />
          <stop offset="100%" stopColor="#D9A65E" />
        </linearGradient>

        {/* Biryani / curries / rice / naan */}
        <linearGradient id="gf-copper" x1="0" y1="0" x2="1" y2="0.2">
          <stop offset="0%" stopColor="#8E4E1E" />
          <stop offset="18%" stopColor="#D68E4B" />
          <stop offset="36%" stopColor="#F4C085" />
          <stop offset="52%" stopColor="#CE7F39" />
          <stop offset="78%" stopColor="#A05A24" />
          <stop offset="100%" stopColor="#743B15" />
        </linearGradient>
        <radialGradient id="gf-gravy" cx="45%" cy="40%" r="68%">
          <stop offset="0%" stopColor="#E08A3E" />
          <stop offset="60%" stopColor="#C4651F" />
          <stop offset="100%" stopColor="#964014" />
        </radialGradient>
        <radialGradient id="gf-gravy-cream" cx="45%" cy="38%" r="68%">
          <stop offset="0%" stopColor="#F8DDAF" />
          <stop offset="55%" stopColor="#EBBE80" />
          <stop offset="100%" stopColor="#D59A54" />
        </radialGradient>
        <radialGradient id="gf-gravy-dark" cx="45%" cy="40%" r="68%">
          <stop offset="0%" stopColor="#B0552B" />
          <stop offset="55%" stopColor="#853819" />
          <stop offset="100%" stopColor="#5A230F" />
        </radialGradient>
        <radialGradient id="gf-gravy-mid" cx="45%" cy="40%" r="68%">
          <stop offset="0%" stopColor="#D67A36" />
          <stop offset="55%" stopColor="#B0551F" />
          <stop offset="100%" stopColor="#853615" />
        </radialGradient>
        <radialGradient id="gf-rice" cx="42%" cy="34%" r="72%">
          <stop offset="0%" stopColor="#FFFEF7" />
          <stop offset="55%" stopColor="#F5E6C2" />
          <stop offset="100%" stopColor="#DFCA9A" />
        </radialGradient>
        <radialGradient id="gf-naan" cx="44%" cy="32%" r="74%">
          <stop offset="0%" stopColor="#F8D391" />
          <stop offset="55%" stopColor="#E9B466" />
          <stop offset="88%" stopColor="#CF8C40" />
          <stop offset="100%" stopColor="#B6722D" />
        </radialGradient>
        <radialGradient id="gf-porcelain" cx="42%" cy="34%" r="75%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="62%" stopColor="#F8F2E6" />
          <stop offset="100%" stopColor="#E2D6BF" />
        </radialGradient>

        {/* Serving board */}
        <linearGradient id="gf-wood" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7B5230" />
          <stop offset="45%" stopColor="#9E6D41" />
          <stop offset="75%" stopColor="#875A34" />
          <stop offset="100%" stopColor="#62401F" />
        </linearGradient>
        <radialGradient id="gf-parchment" cx="45%" cy="38%" r="72%">
          <stop offset="0%" stopColor="#FFFDF8" />
          <stop offset="68%" stopColor="#F7F0E1" />
          <stop offset="100%" stopColor="#E9DDC5" />
        </radialGradient>

        {/* Desserts + drinks */}
        <radialGradient id="gf-gloss" cx="35%" cy="28%" r="75%">
          <stop offset="0%" stopColor="#C97B36" />
          <stop offset="50%" stopColor="#964F1E" />
          <stop offset="100%" stopColor="#5E2B0E" />
        </radialGradient>
        <radialGradient id="gf-syrup" cx="45%" cy="40%" r="70%">
          <stop offset="0%" stopColor="#F6C46A" />
          <stop offset="65%" stopColor="#DF9A3C" />
          <stop offset="100%" stopColor="#B9741F" />
        </radialGradient>
        <linearGradient id="gf-sponge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F0C27C" />
          <stop offset="100%" stopColor="#D4924A" />
        </linearGradient>
        <linearGradient id="gf-carrot-sponge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D98A45" />
          <stop offset="100%" stopColor="#A65A26" />
        </linearGradient>
        <linearGradient id="gf-choco" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6E4126" />
          <stop offset="55%" stopColor="#4F2A15" />
          <stop offset="100%" stopColor="#35200F" />
        </linearGradient>
        <linearGradient id="gf-cheesecake" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFF8E8" />
          <stop offset="100%" stopColor="#F2E2C2" />
        </linearGradient>
        <linearGradient id="gf-biscuit" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#D9A55E" />
          <stop offset="100%" stopColor="#B47B39" />
        </linearGradient>
        <radialGradient id="gf-berry" cx="35%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#F8676E" />
          <stop offset="55%" stopColor="#D83244" />
          <stop offset="100%" stopColor="#A11E31" />
        </radialGradient>
        <linearGradient id="gf-berry-sauce" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E04352" />
          <stop offset="100%" stopColor="#B32639" />
        </linearGradient>
        <linearGradient id="gf-mango" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFD578" />
          <stop offset="55%" stopColor="#F8B444" />
          <stop offset="100%" stopColor="#E3922A" />
        </linearGradient>
        <linearGradient id="gf-orange" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFC55A" />
          <stop offset="100%" stopColor="#EE8A24" />
        </linearGradient>
        <linearGradient id="gf-icing" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFBF0" />
          <stop offset="100%" stopColor="#F3E6CC" />
        </linearGradient>
        <linearGradient id="gf-lassi" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFE09A" />
          <stop offset="55%" stopColor="#FBC060" />
          <stop offset="100%" stopColor="#EFA238" />
        </linearGradient>
        <linearGradient id="gf-glass" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.75" />
          <stop offset="50%" stopColor="#F4EFE4" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.65" />
        </linearGradient>
        <linearGradient id="gf-can" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0A4A38" />
          <stop offset="22%" stopColor="#0E6B53" />
          <stop offset="42%" stopColor="#159074" />
          <stop offset="60%" stopColor="#0C5C47" />
          <stop offset="100%" stopColor="#053325" />
        </linearGradient>
        <linearGradient id="gf-cola" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6E3418" />
          <stop offset="45%" stopColor="#3E1A0C" />
          <stop offset="100%" stopColor="#2A1007" />
        </linearGradient>
        <linearGradient id="gf-water" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#BFE2EF" />
          <stop offset="35%" stopColor="#EAF8FC" />
          <stop offset="65%" stopColor="#CBE9F4" />
          <stop offset="100%" stopColor="#9FCFE2" />
        </linearGradient>
      </defs>
    </svg>
  );
}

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
      {active ? (
        <>
          <ellipse cx="60" cy="64.5" rx="58" ry="55" fill="#3A2412" opacity="0.16" />
          <ellipse cx="60" cy="62" rx="58" ry="55" fill="url(#gf-wood)" />
          <ellipse cx="60" cy="62" rx="58" ry="55" fill="none" stroke="#4E3119" strokeOpacity="0.6" strokeWidth="1.3" />
          <ellipse cx="60" cy="62" rx="54.6" ry="51.6" fill="none" stroke="#F3D9AE" strokeOpacity="0.32" strokeWidth="1.3" />
          <g stroke="#3E2814" strokeOpacity="0.22" strokeWidth="0.8" fill="none">
            <path d="M7 48 Q40 42 60 44 Q88 46 112 40" />
            <path d="M6 74 Q44 80 74 76 Q96 74 114 78" />
            <path d="M28 108 Q54 102 90 106" />
            <path d="M30 16 Q62 20 92 15" />
          </g>
          <ellipse cx="60" cy="62" rx="50" ry="47" fill="url(#gf-parchment)" />
          <ellipse cx="60" cy="62" rx="50" ry="47" fill="none" stroke="#C8A66B" strokeOpacity="0.75" strokeWidth="1.2" />
          <ellipse
            cx="60"
            cy="62"
            rx="46.4"
            ry="43.4"
            fill="none"
            stroke="#B99A64"
            strokeOpacity="0.4"
            strokeWidth="0.7"
            strokeDasharray="2.4 3"
          />
        </>
      ) : (
        <>
          <ellipse
            cx="60"
            cy="62"
            rx="58"
            ry="55"
            fill="#FBF7EF"
            fillOpacity="0.5"
            stroke="currentColor"
            strokeOpacity="0.4"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          <ellipse cx="60" cy="62" rx="52" ry="49" stroke={C.gold} strokeWidth="2" strokeOpacity="0.55" />
        </>
      )}
    </g>
  );
}

function PlatterBase({ active }) {
  return (
    <g className="deal-hero-base" aria-hidden="true">
      {active ? (
        <>
          <ellipse cx="60" cy="64.5" rx="58" ry="55" fill="#3A2412" opacity="0.16" />
          <ellipse cx="60" cy="62" rx="58" ry="55" fill="url(#gf-wood)" />
          <ellipse cx="60" cy="62" rx="58" ry="55" fill="none" stroke="#4E3119" strokeOpacity="0.6" strokeWidth="1.3" />
          <ellipse cx="60" cy="62" rx="54.6" ry="51.6" fill="none" stroke="#F3D9AE" strokeOpacity="0.32" strokeWidth="1.3" />
          <g stroke="#3E2814" strokeOpacity="0.22" strokeWidth="0.8" fill="none">
            <path d="M7 48 Q40 42 60 44 Q88 46 112 40" />
            <path d="M6 74 Q44 80 74 76 Q96 74 114 78" />
            <path d="M28 108 Q54 102 90 106" />
            <path d="M30 16 Q62 20 92 15" />
          </g>
          <ellipse cx="60" cy="62" rx="50" ry="47" fill="url(#gf-parchment)" />
          <ellipse cx="60" cy="62" rx="50" ry="47" fill="none" stroke="#C8A66B" strokeOpacity="0.75" strokeWidth="1.2" />
          <ellipse
            cx="60"
            cy="62"
            rx="46.4"
            ry="43.4"
            fill="none"
            stroke="#B99A64"
            strokeOpacity="0.4"
            strokeWidth="0.7"
            strokeDasharray="2.4 3"
          />
        </>
      ) : (
        <>
          <ellipse
            cx="60"
            cy="62"
            rx="58"
            ry="55"
            fill="#FBF7EF"
            fillOpacity="0.5"
            stroke="currentColor"
            strokeOpacity="0.4"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          <ellipse cx="60" cy="62" rx="52" ry="49" stroke={C.gold} strokeWidth="2" strokeOpacity="0.55" />
        </>
      )}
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
      strokeWidth="2.2"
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

/* 15 evenly spaced topping spots: 8 on the outer ring, 7 inside. Each
   picked pizza gets its own 5 spots so toppings never pile on each other. */
const PIZZA_SPOTS = [
  [60, 32], [81, 41], [90, 62], [81, 83], [60, 92], [39, 83], [30, 62], [39, 41],
  [60, 45], [73, 51], [77, 66], [68, 77], [52, 77], [43, 66], [47, 51],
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
    list = ['pepperoni', 'salami', 'ham', 'bacon', 'chicken', 'doner', 'beef'];
  }
  if (item.id === 40) list = ['pepper', 'olive', 'tomato', 'mushroom'];
  if (item.id === 20) list = ['chicken', 'pepper', 'onion', 'topping'];
  if (list.length === 0) list = ['herb'];
  return list.slice(0, 5);
}

function pizzaSpread(item) {
  const base = pizzaToppings(item);
  return Array.from({ length: 5 }, (_, idx) => base[idx % base.length]);
}

function pizzaIsBbq(item) {
  return `${item.name} ${item.description || ''}`.toLowerCase().includes('bbq');
}

/* Realistic topping marks: each one is built from a few soft filled shapes. */
function PizzaTopping({ code, x, y, rot }) {
  const t = `translate(${x} ${y}) rotate(${rot})`;
  const edge = { stroke: F.line, strokeOpacity: 0.32, strokeWidth: 0.9 };
  switch (code) {
    case 'pepperoni':
      return (
        <g transform={t}>
          <circle r="7" fill={F.pepperoni} {...edge} />
          <circle cx="-2.6" cy="-1.8" r="1.5" fill={F.pepperoniDark} />
          <circle cx="2.5" cy="1.7" r="1.2" fill={F.pepperoniDark} />
          <circle cx="1.5" cy="-2.9" r="0.8" fill="#EE9A7E" />
        </g>
      );
    case 'salami':
      return (
        <g transform={t}>
          <circle r="7.2" fill={F.salami} {...edge} />
          <ellipse cx="-2.4" cy="1.6" rx="2" ry="1.1" fill="#E7B2A6" fillOpacity="0.8" transform="rotate(-24 -2.4 1.6)" />
          <ellipse cx="2.6" cy="-1.8" rx="1.8" ry="1" fill="#E7B2A6" fillOpacity="0.75" transform="rotate(20 2.6 -1.8)" />
        </g>
      );
    case 'ham':
      return (
        <g transform={t}>
          <path d="M-7.4 -4.4 Q0 -6 7.4 -4.2 Q8.6 1.8 4.8 4.6 Q-1 3.4 -6.8 5 Q-8.8 0 -7.4 -4.4 Z" fill={F.ham} {...edge} />
          <path d="M-4.4 -2.2 Q0.6 -3 4.6 -1.8" stroke="#F9CFC0" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      );
    case 'bacon':
      return (
        <g transform={t}>
          <path d="M-8 0 q4 -4.4 8 0 t8 0" stroke="#9E532B" strokeWidth="5.6" strokeLinecap="round" />
          <path d="M-8 0 q4 -4.4 8 0 t8 0" stroke={F.bacon} strokeWidth="3.6" strokeLinecap="round" />
          <path d="M-7 -0.6 q4 -3.4 7 -0.4 t7 -0.2" stroke={F.baconFat} strokeWidth="1.1" strokeLinecap="round" />
        </g>
      );
    case 'chicken':
      return (
        <g transform={t}>
          <path d="M-6.4 -3.4 Q0 -7.4 6.4 -3.4 Q8.2 2.6 2.6 5.8 Q-5 6.6 -7 1.6 Z" fill="url(#gf-chicken)" {...edge} />
          <ellipse cx="-1.6" cy="-2" rx="2.8" ry="1.5" fill="#FBE8C6" fillOpacity="0.6" />
          <path d="M2.2 2.8 q1.6 -1 3.2 -0.4" stroke="#A96F38" strokeOpacity="0.55" strokeWidth="1.1" strokeLinecap="round" />
        </g>
      );
    case 'doner':
      return (
        <g transform={t}>
          {[1.8, -1.8].map((dy) => (
            <g key={dy}>
              <path d={`M-7.6 ${dy} q3.8 -3.4 7.6 0 t7.6 0`} stroke="#8E4F25" strokeWidth="4.4" strokeLinecap="round" />
              <path d={`M-7.6 ${dy} q3.8 -3.4 7.6 0 t7.6 0`} stroke={F.doner} strokeWidth="2.8" strokeLinecap="round" />
              <path d={`M-6.4 ${dy - 0.4} q3.4 -2.6 6.6 -0.2`} stroke="#E9B782" strokeWidth="0.9" strokeLinecap="round" />
            </g>
          ))}
        </g>
      );
    case 'beef':
      return (
        <g transform={t}>
          <path d="M-6.8 -3.6 Q0 -7 6.8 -3.4 Q8.4 2.4 2.8 5.6 Q-4.8 6.4 -7.2 1.8 Z" fill={F.beef} {...edge} />
          <ellipse cx="-1.8" cy="-2.2" rx="2.6" ry="1.3" fill="#B8825B" fillOpacity="0.7" />
          <path d="M-4.6 2.6 q2.4 1 4.8 0.4" stroke={F.beefDark} strokeWidth="1" strokeLinecap="round" />
        </g>
      );
    case 'seafood':
      return (
        <g transform={t}>
          <path d="M-6.6 2.8 Q-6.6 -5.8 0.6 -6.2 Q6.8 -6.2 6.8 -0.2 Q6.8 4 2.8 3.8 Q-0.2 3.6 -0.4 0.8 Q-0.6 -1.8 -2.8 0.2 Q-4.6 2.2 -6.6 2.8 Z" fill={F.prawn} {...edge} />
          <path d="M-3 -4.4 q3 1 3.4 3.6 M0 -4.8 q2.6 1.2 3 3.4" stroke="#FBD5C5" strokeWidth="1" strokeLinecap="round" />
        </g>
      );
    case 'tuna':
      return (
        <g transform={t}>
          <path d="M-7 1.2 Q-5.6 -4.6 -0.4 -5.4 Q4.4 -6 6.8 -1.6 Q4 2.4 -0.6 1.4 Q-3.6 4.6 -7 1.2 Z" fill={F.tuna} {...edge} />
          <path d="M-3.4 -1.8 q2.6 -1.8 5.4 -0.4" stroke="#FBE4D0" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M-0.6 2.6 q2 -0.8 3.6 0" stroke="#C99570" strokeWidth="0.9" strokeLinecap="round" />
        </g>
      );
    case 'pineapple':
      return (
        <g transform={t}>
          <path d="M-6.8 4.4 L0 -6.4 L6.8 4.4 Q0 7.4 -6.8 4.4 Z" fill={F.pineapple} stroke={F.pineappleDark} strokeOpacity="0.6" strokeWidth="0.9" />
          <path d="M-3.4 2.8 Q0 -2.4 3.4 2.8" stroke="#FBE48E" strokeWidth="1.3" strokeLinecap="round" />
        </g>
      );
    case 'sweetcorn':
      return (
        <g transform={t}>
          {[[-3.6, 1.8, -12], [3.4, 2.2, 14], [0.2, -2.8, 4]].map(([cx, cy, r], i) => (
            <g key={i} transform={`translate(${cx} ${cy}) rotate(${r})`}>
              <ellipse rx="3" ry="2.3" fill={F.corn} stroke="#B98722" strokeOpacity="0.45" strokeWidth="0.7" />
              <ellipse cx="-0.7" cy="-0.6" rx="1.1" ry="0.6" fill="#FFE998" />
            </g>
          ))}
        </g>
      );
    case 'mushroom':
      return (
        <g transform={t}>
          <path d="M-1.9 1.8 V6.6 Q0 8 1.9 6.6 V1.8 Z" fill="#F2E6CF" stroke="#A58660" strokeOpacity="0.5" strokeWidth="0.8" />
          <path d="M-8 2.2 Q-7 -6.6 0 -6.8 Q7 -6.6 8 2.2 Q0 3.6 -8 2.2 Z" fill={F.mushroomCap} stroke="#7C5C38" strokeOpacity="0.45" strokeWidth="0.9" />
          <path d="M-5.4 -0.4 Q0 -3.8 5.4 -0.4" stroke="#C9A67B" strokeWidth="1.3" strokeLinecap="round" />
        </g>
      );
    case 'pepper':
      return (
        <g transform={t}>
          <path d="M-7.4 3.4 Q-3 -5.4 5.6 -3.4 Q8.8 -0.6 4.4 3.6" stroke="#A84E22" strokeWidth="5.4" strokeLinecap="round" />
          <path d="M-7.4 3.4 Q-3 -5.4 5.6 -3.4 Q8.8 -0.6 4.4 3.6" stroke={F.pepperRed} strokeWidth="3.4" strokeLinecap="round" />
          <path d="M-5.8 1.6 Q-2.6 -3.4 3.6 -2.4" stroke="#F7B486" strokeWidth="1" strokeLinecap="round" />
        </g>
      );
    case 'chilli':
      return (
        <g transform={t}>
          <path d="M5.6 -3 L7.6 -5.6" stroke={F.greenDark} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M-6.6 3.6 Q-2.4 -1.8 5.6 -3.6 Q8.4 -3.8 7.6 -1.2 Q3 0.8 0.4 2.6 Q-2.8 5 -6.6 3.6 Z" fill={F.chilli} stroke="#8E2016" strokeOpacity="0.5" strokeWidth="0.8" />
          <path d="M-3.4 2 Q0 -0.8 3.8 -1.6" stroke="#F2836C" strokeWidth="0.9" strokeLinecap="round" />
        </g>
      );
    case 'onion':
      return (
        <g transform={t}>
          <path d="M-7.4 4.6 A8 8 0 0 1 7.4 4.6" stroke="#A87AA4" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M-7.4 4.6 A8 8 0 0 1 7.4 4.6" stroke={F.onion} strokeWidth="1.6" strokeLinecap="round" />
          <path d="M-3.8 4.6 A4.6 4.6 0 0 1 3.8 4.6" stroke="#A87AA4" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M-3.8 4.6 A4.6 4.6 0 0 1 3.8 4.6" stroke={F.onion} strokeWidth="1.1" strokeLinecap="round" />
        </g>
      );
    case 'jalapeno':
      return (
        <g transform={t}>
          <circle r="4.9" fill={F.jalapeno} stroke="#43682C" strokeOpacity="0.6" strokeWidth="0.8" />
          <circle r="2.8" fill="#C9DE9E" />
          <circle cx="-0.8" cy="0.5" r="0.7" fill="#F8F0C4" />
          <circle cx="0.9" cy="-0.4" r="0.6" fill="#F8F0C4" />
        </g>
      );
    case 'olive':
      return (
        <g transform={t}>
          <ellipse rx="5.4" ry="4.2" fill={F.olive} stroke="#23211A" strokeOpacity="0.6" strokeWidth="0.8" />
          <ellipse rx="2.1" ry="1.5" fill="#EFD38E" />
          <path d="M-3.6 -2.4 Q-1.4 -3.6 1.4 -3.4" stroke="#726E5F" strokeWidth="0.9" strokeLinecap="round" />
        </g>
      );
    case 'tomato':
      return (
        <g transform={t}>
          <circle r="6" fill={F.tomato} stroke="#8E2A1A" strokeOpacity="0.5" strokeWidth="0.8" />
          <circle r="4.4" fill={F.tomatoLight} />
          <circle cx="-1.8" cy="-0.6" r="0.8" fill="#FBE2C2" />
          <circle cx="1.4" cy="-1.4" r="0.8" fill="#FBE2C2" />
          <circle cx="0.6" cy="1.8" r="0.8" fill="#FBE2C2" />
        </g>
      );
    case 'feta':
      return (
        <g transform={t}>
          <rect x="-5.2" y="-5.2" width="10.4" height="10.4" rx="1.6" fill={F.feta} stroke="#C8BDA6" strokeOpacity="0.7" strokeWidth="0.9" />
          <path d="M-5.2 2 L0 5.2 H5.2" fill="none" stroke="#E4DAC4" strokeWidth="1.6" />
          <path d="M-3.4 -3.4 L0.6 -4" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      );
    case 'pesto':
      return (
        <g transform={t}>
          <path d="M-6.4 2.8 Q-5.8 -5.4 0.8 -5.6 Q7 -5.4 6.6 1.4 Q5.6 5.8 0.4 5.8 Q-5.4 5.8 -6.4 2.8 Z" fill={F.pesto} stroke="#3E6428" strokeOpacity="0.5" strokeWidth="0.8" />
          <ellipse cx="-1.6" cy="-1.8" rx="2.4" ry="1.2" fill="#9BC072" fillOpacity="0.7" />
        </g>
      );
    case 'garlic':
      return (
        <g transform={t}>
          <ellipse rx="4.2" ry="5.8" fill={F.garlic} stroke="#C7A66C" strokeOpacity="0.7" strokeWidth="0.9" />
          <path d="M-1.4 -3.2 Q-2.4 0 -0.8 3.2" stroke="#FFF9EA" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      );
    case 'cheese':
      return (
        <g transform={t}>
          <path d="M-7.8 1 Q-5.4 -6 1.2 -5.6 Q6.8 -5.6 7.8 0.8 Q6.4 6 0 5.8 Q-6.6 5.8 -7.8 1 Z" fill={F.cheeseLight} stroke="#D6AC55" strokeOpacity="0.6" strokeWidth="0.9" />
          <ellipse cx="-1.4" cy="-1.6" rx="2.6" ry="1.4" fill="#FFFDF4" fillOpacity="0.7" />
        </g>
      );
    case 'topping':
      return (
        <g transform={t}>
          <path d="M-5.8 -3.4 Q0 -6.8 5.8 -3.2 Q7.4 2 2.4 5.2 Q-4.4 5.8 -6.4 1.6 Z" fill="#C98E58" stroke={F.line} strokeOpacity="0.35" strokeWidth="0.9" />
          <ellipse cx="-1.6" cy="-1.8" rx="2.2" ry="1.2" fill="#EBC49A" fillOpacity="0.7" />
        </g>
      );
    default:
      return (
        <g transform={t}>
          <path d="M-6.6 3.2 Q-4.4 -6 5.8 -4.6 Q4.4 5.4 -6.6 3.2 Z" fill={F.green} stroke="#35562A" strokeOpacity="0.5" strokeWidth="0.8" />
          <path d="M-4.6 2 Q-0.6 0.4 3.4 -2.6" stroke="#A9CC8A" strokeWidth="1.1" strokeLinecap="round" />
        </g>
      );
  }
}

function pizzaToppingNodes(item, itemIndex = 0) {
  const toppings = pizzaSpread(item);
  return toppings.map((code, idx) => {
    const [x, y] = PIZZA_SPOTS[(itemIndex * 5 + idx * 3) % PIZZA_SPOTS.length];
    const rot = ((idx * 40 + itemIndex * 25) % 60) - 30;
    return <PizzaTopping key={`${code}-${idx}`} code={code} x={x} y={y} rot={rot} />;
  });
}

function pizzaBase(bbq) {
  return (
    <>
      <circle cx="60" cy="62" r="46" fill="url(#gf-crust)" stroke="#9C6832" strokeOpacity="0.55" strokeWidth="1.1" />
      {/* puffed cornicione + charred blisters */}
      <circle cx="60" cy="62" r="43" fill="none" stroke="#F9E2B8" strokeOpacity="0.5" strokeWidth="2.2" />
      <circle cx="60" cy="62" r="40.8" fill="none" stroke="#B47534" strokeOpacity="0.35" strokeWidth="1" />
      {[
        [32, 34, -35], [62, 21, 10], [88, 34, 30], [96, 66, 70], [44, 102, -15],
        [28, 86, 60], [20, 56, -60], [76, 100, 25], [17, 72, 15], [74, 16, -8],
      ].map(([cx, cy, r], i) => (
        <ellipse
          key={i}
          cx={cx}
          cy={cy}
          rx="3.6"
          ry="1.9"
          fill="#8E5A28"
          fillOpacity={i % 2 ? 0.42 : 0.32}
          transform={`rotate(${r} ${cx} ${cy})`}
        />
      ))}
      {/* tomato sauce */}
      <circle cx="60" cy="62" r="39" fill="url(#gf-sauce)" />
      <circle cx="60" cy="62" r="38.4" fill="none" stroke="#7E1F10" strokeOpacity="0.35" strokeWidth="1" />
      {/* melted mozzarella with soft overflow bumps */}
      {Array.from({ length: 16 }, (_, i) => {
        const a = (i / 16) * Math.PI * 2;
        return (
          <ellipse
            key={i}
            cx={60 + Math.cos(a) * 35.4}
            cy={62 + Math.sin(a) * 35.4}
            rx={i % 3 === 0 ? 4.2 : 3}
            ry={i % 3 === 0 ? 3.4 : 2.6}
            fill="#EFBE56"
          />
        );
      })}
      <circle cx="60" cy="62" r="36" fill="url(#gf-cheese)" />
      {/* baked cheese mottling */}
      {[
        [42, 48, 9, 5, -24], [72, 42, 8, 4.4, 18], [50, 76, 10, 5, 12],
        [78, 70, 8, 4.4, -16], [61, 59, 12, 5.5, 6],
      ].map(([cx, cy, rx, ry, r], i) => (
        <ellipse
          key={i}
          cx={cx}
          cy={cy}
          rx={rx}
          ry={ry}
          fill={i % 2 ? '#E7A93F' : '#FFFBEA'}
          fillOpacity={i % 2 ? 0.22 : 0.36}
          transform={`rotate(${r} ${cx} ${cy})`}
        />
      ))}
      {/* glossy melted highlights */}
      <path d="M42 42 Q54 33 69 37 Q78 40 78 47 Q68 42 56 46 Q46 50 42 42 Z" fill="#FFFDF0" fillOpacity="0.5" />
      <ellipse cx="74" cy="76" rx="10" ry="3.6" fill="#FFF8DC" fillOpacity="0.35" transform="rotate(28 74 76)" />
      {/* herb flecks baked into the cheese */}
      {[[31, 60, 10], [63, 28, -20], [91, 58, 70], [45, 95, 20], [86, 87, -30]].map(([x, y, r], i) => (
        <path
          key={i}
          d="M-2.8 0 Q0 -2 2.8 0 Q0 2 -2.8 0 Z"
          fill={i % 2 ? F.pesto : F.greenDark}
          fillOpacity="0.6"
          transform={`translate(${x} ${y}) rotate(${r})`}
        />
      ))}
      {bbq && (
        <>
          <path d="M29 57 q8 -8 17 -2 t17 -3 t17 3 t14 -4" stroke="#6F3417" strokeOpacity="0.6" strokeWidth="1.9" strokeLinecap="round" />
          <path d="M31 73 q8 6 16 0 t16 2 t15 -2 t9 1" stroke="#6F3417" strokeOpacity="0.45" strokeWidth="1.7" strokeLinecap="round" />
        </>
      )}
    </>
  );
}

const PIZZA_SLICE_LINES = (
  <g stroke="#A56F30" strokeOpacity="0.42" strokeWidth="1">
    <path d="M60 26 V98" />
    <path d="M24 62 H96" />
    <path d="M35 37 L85 87" />
    <path d="M85 37 L35 87" />
  </g>
);

function PizzaArt({ item }) {
  const bbq = pizzaIsBbq(item);
  return (
    <ArtFrame label={item.name}>
      <Layer i={0}>
        <ellipse cx="60" cy="108" rx="42" ry="6" fill="#2C1B0C" opacity="0.16" />
        {pizzaBase(bbq)}
      </Layer>
      <Layer i={1}>{PIZZA_SLICE_LINES}</Layer>
      <Layer i={2}>{pizzaToppingNodes(item)}</Layer>
    </ArtFrame>
  );
}

/* One big pizza on a serving board: every picked pizza layers its own five
   toppings onto free spots on the same pie; extra parts (garlic bread,
   curry, rice/naan, dessert) join the same board as they are picked. */
function PizzaHero({ slots, pending, scene, label }) {
  const gatherKeys = scene.gather || [];
  const pizzas = slots.filter((slot) => gatherKeys.includes(slot.key) && slot.item);
  const parts = slots.filter((slot) => scene.parts && scene.parts[slot.key]);
  const pendingGather = pending && gatherKeys.includes(pending.key) ? pending : null;
  const hasAny = slots.some((slot) => slot.item);
  const bbq = pizzas.some((slot) => pizzaIsBbq(slot.item));
  const first = pizzas[0];
  const rest = pizzas.slice(1);
  const pendingSpots = Array.from(
    { length: 5 },
    (_, j) => PIZZA_SPOTS[(pizzas.length * 5 + j * 3) % PIZZA_SPOTS.length],
  );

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
          <Layer i={0}>{pizzaBase(bbq)}</Layer>
          <Layer i={1}>{PIZZA_SLICE_LINES}</Layer>
          <Layer i={2}>{pizzaToppingNodes(first.item, 0)}</Layer>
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
          <Layer i={3 + index}>{pizzaToppingNodes(slot.item, index + 1)}</Layer>
        </g>
      ))}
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
              {pendingSpots.map(([x, y], i) => (
                <circle key={i} cx={x} cy={y} r="6.5" strokeWidth="2.2" />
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
  const parsley = (x, y) => (
    <path key={`${x}-${y}`} d={`M${x} ${y} q1.2 -1.6 2.6 -0.6`} stroke={F.green} strokeWidth="1.3" strokeLinecap="round" />
  );
  return (
    <ArtFrame label={item.name}>
      <Layer i={0}>
        <ellipse cx="58" cy="92" rx="43" ry="6.5" fill="#2C1B0C" opacity="0.18" transform="rotate(-14 58 92)" />
      </Layer>
      <Layer i={1}>
        <g transform="rotate(-16 60 64)">
          {/* back slice */}
          <rect x="23" y="38" width="70" height="22" rx="11" fill="url(#gf-crust)" stroke="#9C6832" strokeOpacity="0.5" strokeWidth="1" />
          <rect x="26.5" y="41.5" width="63" height="15" rx="7.5" fill="#F8E3AE" />
          <ellipse cx="50" cy="47" rx="15" ry="3" fill="#FFF2C6" fillOpacity="0.65" />
          <ellipse cx="78" cy="51" rx="6" ry="2" fill="#C99A58" fillOpacity="0.35" />
          {/* front slice */}
          <rect x="15" y="62" width="90" height="24" rx="12" fill="url(#gf-crust)" stroke="#9C6832" strokeOpacity="0.5" strokeWidth="1" />
          <rect x="18.5" y="65.5" width="83" height="17" rx="8.5" fill="#F9E6B6" />
          <ellipse cx="52" cy="71" rx="21" ry="3.6" fill="#FFF4CC" fillOpacity="0.7" />
          <ellipse cx="82" cy="77" rx="8" ry="2.2" fill="#C99A58" fillOpacity="0.32" />
        </g>
      </Layer>
      <Layer i={2}>
        <g transform="rotate(-16 60 64)">
          {cheese && (
            <>
              <path d="M28 64 Q34 57 46 60 Q58 55 68 60 Q80 56 89 64 Q90 71 82 72 Q72 78 62 72 Q50 78 40 73 Q27 72 28 64 Z" fill="url(#gf-cheese)" fillOpacity="0.96" stroke="#CFA24C" strokeOpacity="0.5" strokeWidth="0.9" />
              <ellipse cx="45" cy="64.5" rx="9" ry="2" fill="#FFF8DE" fillOpacity="0.65" />
              <ellipse cx="72" cy="67" rx="7" ry="1.8" fill="#FFF8DE" fillOpacity="0.5" />
            </>
          )}
          {tomato && (
            <>
              {[[36, 69, -12], [47, 63, 8], [58, 72, 14], [70, 64, -6], [82, 70, 10]].map(([x, y, r], i) => (
                <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
                  <rect x="-4" y="-3.4" width="8" height="6.8" rx="2" fill={F.tomato} stroke="#8E2A1A" strokeOpacity="0.45" strokeWidth="0.7" />
                  <ellipse cx="-1" cy="-1" rx="1.8" ry="0.9" fill="#F28B6A" fillOpacity="0.8" />
                </g>
              ))}
            </>
          )}
          {mushroom &&
            [[40, 70, -14], [60, 65, 8], [79, 71, 16]].map(([x, y, r]) => (
              <g key={x} transform={`translate(${x} ${y}) rotate(${r})`}>
                <path d="M-2 1 V5 Q0 6.2 2 5 V1 Z" fill="#F4E8D0" stroke="#A58660" strokeOpacity="0.5" strokeWidth="0.8" />
                <path d="M-7.4 1.6 Q-6 -6 0 -6.2 Q6 -6 7.4 1.6 Q0 2.8 -7.4 1.6 Z" fill={F.mushroomCap} stroke="#7C5C38" strokeOpacity="0.45" strokeWidth="0.8" />
              </g>
            ))}
          {chilli &&
            [[42, 68], [60, 73], [76, 67]].map(([x, y], i) => (
              <g key={x} transform={`translate(${x} ${y})`}>
                <circle r="4.4" fill={i % 2 ? F.jalapeno : F.chilli} stroke="#5A3A1D" strokeOpacity="0.4" strokeWidth="0.8" />
                <circle r="2.2" fill={i % 2 ? '#C9DE9E' : '#F7C7A8'} />
              </g>
            ))}
          {!cheese && !tomato && !mushroom && !chilli && (
            <>
              {[[32, 69], [44, 74], [56, 67], [68, 73], [80, 69], [50, 70], [74, 77]].map(([x, y]) => (
                <rect key={`${x}-${y}`} x={x - 1.6} y={y - 1.4} width="3.2" height="2.8" rx="1.2" fill={F.garlic} stroke="#CBA96B" strokeOpacity="0.5" strokeWidth="0.5" />
              ))}
            </>
          )}
          {parsley(34, 77)}
          {parsley(62, 63)}
          {parsley(86, 72)}
          {parsley(52, 76)}
        </g>
      </Layer>
    </ArtFrame>
  );
}


/* ------------------------------------------------------------------ */
/*  Burger (realistic layer stack: bun, patty, fillings, top bun)      */
/* ------------------------------------------------------------------ */

function bunBottomLayer() {
  return {
    id: 'bun-bottom',
    h: 16,
    render: (y) => (
      <>
        <path
          d={`M25 ${y + 3.4} Q25 ${y + 14.6} 40 ${y + 16.4} H80 Q95 ${y + 14.6} 95 ${y + 3.4} Q95 ${y - 0.4} 86 ${y - 0.4} H34 Q25 ${y - 0.4} 25 ${y + 3.4} Z`}
          fill="url(#gf-bun-heel)"
          stroke="#9A6630"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <path d={`M31 ${y + 4.6} H89`} stroke="#F8DCAC" strokeOpacity="0.55" strokeWidth="1.4" strokeLinecap="round" />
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
          d={`M25 ${y + 25.5} Q25 ${y + 6.4} 43 ${y + 2.8} Q60 ${y - 1.6} 77 ${y + 2.8} Q95 ${y + 6.4} 95 ${y + 25.5} Z`}
          fill="url(#gf-bun-top)"
          stroke="#9A6430"
          strokeOpacity="0.5"
          strokeWidth="1"
        />
        <ellipse cx="47" cy={y + 9} rx="12" ry="4" fill="#FFF0CE" fillOpacity="0.34" transform={`rotate(-12 47 ${y + 9})`} />
        {[
          [39, 15, -24], [51, 9.5, 12], [63, 6.6, -8], [72, 11.6, 18], [82, 17.6, -14], [58, 19, 26], [68, 20, -20],
        ].map(([cx, dy, r], i) => (
          <ellipse
            key={i}
            cx={cx}
            cy={y + dy}
            rx="2.5"
            ry="1.25"
            fill="#FFF5DE"
            stroke="#D2A05E"
            strokeWidth="0.5"
            transform={`rotate(${r} ${cx} ${y + dy})`}
          />
        ))}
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

  const stack = [];

  const pushBeefPatty = () => {
    stack.push({
      id: 'patty-beef',
      h: 11,
      render: (y) => (
        <>
          <rect x="27" y={y + 0.5} width="66" height="11" rx="5.5" fill="url(#gf-patty)" stroke="#5A341A" strokeOpacity="0.5" strokeWidth="1" />
          <path d={`M33 ${y + 3.4} H87`} stroke="#C08A5E" strokeOpacity="0.4" strokeWidth="1.4" strokeLinecap="round" />
          <path d={`M38 ${y + 8} q6 1.4 12 0.4 M56 ${y + 8.4} q7 1.4 14 0.2 M76 ${y + 7.8} q4 1 8 0`} stroke="#4E2D16" strokeOpacity="0.45" strokeWidth="1.2" strokeLinecap="round" />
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
            d={`M27 ${y + 6.2} Q27 ${y + 1.2} 34 ${y + 1.2} H86 Q93 ${y + 1.2} 93 ${y + 6.2} Q93 ${y + 11.4} 86 ${y + 11.4} H34 Q27 ${y + 11.4} 27 ${y + 6.2} Z`}
            fill="url(#gf-crispy)"
            stroke="#A8733A"
            strokeOpacity="0.55"
            strokeWidth="1"
          />
          <path d={`M33 ${y + 3.6} q4 -2 8 -0.4 M50 ${y + 3.2} q4 -1.8 8 -0.2 M68 ${y + 3.6} q4 -2 8 -0.4 M40 ${y + 9.2} q4 1.4 8 0.2 M62 ${y + 9.4} q5 1.4 9 0.2 M80 ${y + 9} q3 1 6 0.2`} stroke="#B67C3C" strokeOpacity="0.6" strokeWidth="1.2" strokeLinecap="round" />
        </>
      ),
    });
  }

  if (doner) {
    // Doner Burger stacks the beef patty under the shaved doner meat.
    if (hasBeef) pushBeefPatty();
    stack.push({
      id: 'patty-doner',
      h: 15,
      render: (y) => (
        <>
          {[0, 1, 2].map((i) => {
            const yy = y + 3.6 + i * 4.2;
            const d = `M26 ${yy} q8.5 -4.6 17 0 t17 0 t17 0 t17 0`;
            return (
              <g key={i}>
                <path d={d} stroke="#8A4A22" strokeWidth="5.2" strokeLinecap="round" />
                <path d={d} stroke={i % 2 ? '#C68043' : F.doner} strokeWidth="3.4" strokeLinecap="round" />
                <path d={`M29 ${yy - 0.4} q7 -3.4 14 -0.2 t15 -0.2 t15 0`} stroke="#EBC08A" strokeOpacity="0.7" strokeWidth="0.9" strokeLinecap="round" />
              </g>
            );
          })}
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
        <>
          <path
            d={`M27 ${y + 0.6} H93 V${y + 3.8} Q88 ${y + 9} 83 ${y + 4} Q78 ${y + 9.4} 72 ${y + 4.6} Q66 ${y + 9.6} 60 ${y + 4.6} Q54 ${y + 9.6} 48 ${y + 4.6} Q42 ${y + 9.4} 37 ${y + 4} Q32 ${y + 9} 27 ${y + 3.8} Z`}
            fill="url(#gf-cheese-slice)"
            stroke="#C28B26"
            strokeOpacity="0.55"
            strokeWidth="1"
          />
          <path d={`M32 ${y + 2.4} H88`} stroke="#FFF4C8" strokeOpacity="0.6" strokeWidth="1.2" strokeLinecap="round" />
        </>
      ),
    });
  }

  if (halloumi) {
    stack.push({
      id: 'halloumi',
      h: 11,
      render: (y) => (
        <>
          <rect x="31" y={y + 0.6} width="58" height="10" rx="2.6" fill="url(#gf-halloumi)" stroke="#C9B183" strokeOpacity="0.6" strokeWidth="1" />
          <path d={`M40 ${y + 2.6} V${y + 8.6} M60 ${y + 2.4} V${y + 8.6} M80 ${y + 2.6} V${y + 8.6}`} stroke="#B08246" strokeOpacity="0.75" strokeWidth="1.6" strokeLinecap="round" />
          <path d={`M34 ${y + 4.4} H86`} stroke="#F0C57E" strokeOpacity="0.55" strokeWidth="1.4" strokeLinecap="round" />
        </>
      ),
    });
  } else if (pepperoniJalapeno) {
    stack.push({
      id: 'special',
      h: 10,
      render: (y) => (
        <>
          {[41, 60, 79].map((x, i) => (
            <g key={x}>
              <circle cx={x} cy={y + 5 + (i % 2) * 0.6} r="4.6" fill={F.pepperoni} stroke="#8E2A1E" strokeOpacity="0.5" strokeWidth="0.8" />
              <circle cx={x - 1.4} cy={y + 4 + (i % 2) * 0.6} r="1" fill={F.pepperoniDark} />
            </g>
          ))}
          {[50, 70].map((x) => (
            <g key={x}>
              <circle cx={x} cy={y + 6.4} r="3.6" fill={F.jalapeno} stroke="#43682C" strokeOpacity="0.55" strokeWidth="0.8" />
              <circle cx={x} cy={y + 6.4} r="1.8" fill="#C9DE9E" />
            </g>
          ))}
        </>
      ),
    });
  } else if (bacon) {
    stack.push({
      id: 'special',
      h: 10,
      render: (y) => (
        <>
          {[0, 1].map((i) => {
            const yy = y + 3.4 + i * 3.6;
            const d = `M28 ${yy} q8.5 -4.6 17 0 t17 0 t17 0 t15 0`;
            return (
              <g key={i}>
                <path d={d} stroke="#9E532B" strokeWidth="4.6" strokeLinecap="round" />
                <path d={d} stroke={F.bacon} strokeWidth="2.8" strokeLinecap="round" />
                <path d={`M30 ${yy - 0.4} q7 -3.4 14 -0.2 t15 0 t15 -0.2 t14 0`} stroke={F.baconFat} strokeOpacity="0.85" strokeWidth="0.9" strokeLinecap="round" />
              </g>
            );
          })}
        </>
      ),
    });
  } else if (pineapple) {
    stack.push({
      id: 'special',
      h: 9,
      render: (y) => (
        <>
          {[42, 60, 78].map((x) => (
            <path
              key={x}
              d={`M${x - 8} ${y + 7.8} L${x} ${y + 1.6} L${x + 8} ${y + 7.8} Z`}
              fill={F.pineapple}
              stroke={F.pineappleDark}
              strokeOpacity="0.55"
              strokeWidth="0.9"
            />
          ))}
        </>
      ),
    });
  }

  if (lettuce) {
    stack.push({
      id: 'lettuce',
      h: 9,
      render: (y) => (
        <>
          <path
            d={`M26 ${y + 6.4} C29 ${y + 0.6} 36 ${y + 0.2} 40 ${y + 5} C44 ${y - 1} 52 ${y - 1} 56 ${y + 5} C60 ${y - 1} 68 ${y - 1} 72 ${y + 5} C76 ${y - 0.4} 83 ${y + 0.4} 86 ${y + 5} C89 ${y + 1} 93 ${y + 2} 94 ${y + 6.6} Q60 ${y + 10.4} 26 ${y + 8} Z`}
            fill="url(#gf-lettuce)"
            stroke="#3F622E"
            strokeOpacity="0.45"
            strokeWidth="1"
          />
          <path d={`M32 ${y + 6.4} q7 -2.6 13 0 M54 ${y + 6.6} q7 -2.6 13 0 M75 ${y + 6.4} q6 -2 11 0`} stroke="#D5E8B6" strokeOpacity="0.55" strokeWidth="1.1" strokeLinecap="round" />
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
              <circle cx="38" cy={y + 4.6} r="4.8" fill={F.tomato} stroke="#8E2A1A" strokeOpacity="0.5" strokeWidth="0.8" />
              <circle cx="38" cy={y + 4.6} r="3.2" fill={F.tomatoLight} />
              <circle cx="48.4" cy={y + 5} r="4.8" fill={F.tomato} stroke="#8E2A1A" strokeOpacity="0.5" strokeWidth="0.8" />
              <circle cx="48.4" cy={y + 5} r="3.2" fill={F.tomatoLight} />
            </>
          )}
          {onion && (
            <>
              <path d={`M55 ${y + 7.6} A9 7.6 0 0 1 72 ${y + 7.6}`} stroke="#A87AA4" strokeWidth="3.6" strokeLinecap="round" />
              <path d={`M55 ${y + 7.6} A9 7.6 0 0 1 72 ${y + 7.6}`} stroke={F.onion} strokeWidth="1.8" strokeLinecap="round" />
            </>
          )}
          {pickle && (
            <>
              <ellipse cx="79.4" cy={y + 4.8} rx="4.4" ry="3.4" fill="#7C9F45" stroke="#4F6C28" strokeOpacity="0.55" strokeWidth="0.8" />
              <ellipse cx="79.4" cy={y + 4.8} rx="2.2" ry="1.6" fill="#C9DE9E" />
              <ellipse cx="86.6" cy={y + 5.2} rx="4" ry="3.1" fill="#7C9F45" stroke="#4F6C28" strokeOpacity="0.55" strokeWidth="0.8" />
              <ellipse cx="86.6" cy={y + 5.2} rx="2" ry="1.4" fill="#C9DE9E" />
            </>
          )}
        </>
      ),
    });
  }

  return stack;
}

/* Layers are authored bottom-up (heel bun first, crown bun last) and also
   painted in that order, so the stack is laid out from the bottom up. */
function layoutStack(stack, centerY) {
  const total = stack.reduce((sum, layer) => sum + layer.h, 0);
  let cursor = centerY + total / 2;
  return {
    bottom: centerY + total / 2,
    placed: stack.map((layer) => {
      cursor -= layer.h;
      return { layer, y: cursor };
    }),
  };
}

function BurgerArt({ item }) {
  const stack = [bunBottomLayer(), ...burgerFillings(item), bunTopLayer()];
  const { placed, bottom } = layoutStack(stack, 58);
  return (
    <ArtFrame label={item.name}>
      <ellipse cx="60" cy={Math.min(114, bottom + 2)} rx="38" ry="5.5" fill="#2C1B0C" opacity="0.16" />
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
  const viewH = Math.max(120, stackHeight + 20);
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
      <ellipse cx="60" cy={bottom - 1} rx="42" ry="5.5" fill="#2C1B0C" opacity="0.18" />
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
                <rect x="28" y={y + 1} width="64" height={layer.h - 3} rx="6" />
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
  const desc = (item.description || '').toLowerCase();
  const text = `${name} ${desc}`;
  const veg = name.includes('veg wrap') || (item.vegetarian && !name.includes('chips'));
  const chipsCheese = name.includes('chips & cheese');
  const popcorn = name.includes('popcorn');
  const chicken = name.includes('chicken') && !popcorn && !name.includes('strips');
  const tandoori = /tandoori/.test(text);
  const strips = name.includes('strips');
  const doner = name.includes('doner');
  const halloumi = name.includes('halloumi');
  const bacon = name.includes('bacon');
  const cheese = name.includes('cheese') && !halloumi && !chipsCheese;
  const edge = { stroke: F.line, strokeOpacity: 0.32, strokeWidth: 0.8 };

  if (veg) {
    return (
      <>
        <path d="M42 38 Q44 23 55 26 Q57 36 47 41 Z" fill={F.greenLight} stroke="#3F622E" strokeOpacity="0.45" strokeWidth="0.8" />
        <path d="M59 40 Q61 24 73 27 Q74 38 65 42 Z" fill={F.pepperRed} stroke="#A84E22" strokeOpacity="0.45" strokeWidth="0.8" />
        <g transform="translate(68 40) rotate(-15)">
          <path d="M-1.8 1 V5 Q0 6.2 1.8 5 V1 Z" fill="#F4E8D0" {...edge} />
          <path d="M-6.8 1.6 Q-5.4 -5.4 0 -5.6 Q5.4 -5.4 6.8 1.6 Z" fill={F.mushroomCap} {...edge} />
        </g>
        {[[49, 34], [77, 34], [63, 35]].map(([x, y]) => (
          <ellipse key={x} cx={x} cy={y} rx="2.8" ry="2.2" fill={F.corn} stroke="#B98722" strokeOpacity="0.5" strokeWidth="0.6" />
        ))}
      </>
    );
  }
  if (chipsCheese) {
    return (
      <>
        {[[49, 42, -14], [58, 38, 0], [67, 41, 12]].map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
            <rect x="-3.4" y="-21" width="6.8" height="24" rx="3.2" fill="url(#gf-fry)" stroke="#B98332" strokeOpacity="0.5" strokeWidth="0.8" />
            <path d="M-1.4 -18 V0" stroke="#FFF0C4" strokeOpacity="0.6" strokeWidth="1.2" strokeLinecap="round" />
          </g>
        ))}
        <path d="M42 36 Q50 30 58 35 Q67 30 78 37 Q76 45 66 46 Q55 49 45 44 Q40 41 42 36 Z" fill="url(#gf-cheese-sauce)" stroke="#C28B26" strokeOpacity="0.5" strokeWidth="0.8" />
      </>
    );
  }
  if (popcorn) {
    return (
      <>
        {[[46, 34], [58, 29], [70, 31], [77, 39]].map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="5.4" fill="url(#gf-crispy)" stroke="#A8733A" strokeOpacity="0.55" strokeWidth="0.8" />
            <path d={`M${x - 2.4} ${y - 1} q2 -1.6 4 0`} stroke="#FBE2AE" strokeOpacity="0.75" strokeWidth="1.1" strokeLinecap="round" />
          </g>
        ))}
      </>
    );
  }
  const shapes = [];
  if (strips) {
    [[48, 42, -10], [61, 38, 2], [73, 43, 12]].forEach(([x, y, r], i) => {
      shapes.push(
        <g key={`s${i}`} transform={`translate(${x} ${y}) rotate(${r})`}>
          <rect x="-4.4" y="-22" width="8.8" height="26" rx="4.2" fill="url(#gf-crispy)" stroke="#A8733A" strokeOpacity="0.55" strokeWidth="0.8" />
          <path d="M-2 -18 V0" stroke="#FBE2AE" strokeOpacity="0.6" strokeWidth="1.1" strokeLinecap="round" />
        </g>,
      );
    });
  }
  if (chicken) {
    [[47, 35], [60, 30], [73, 36]].forEach(([x, y], i) => {
      shapes.push(
        <g key={`c${i}`} transform={`translate(${x} ${y}) rotate(${i * 18 - 16})`}>
          <path d="M-6.4 -3.4 Q0 -7.4 6.4 -3.4 Q8.2 2.6 2.6 5.8 Q-5 6.4 -7 1.6 Z" fill={tandoori ? '#C4653A' : 'url(#gf-chicken)'} {...edge} />
          <ellipse cx="-1.6" cy="-2" rx="2.4" ry="1.3" fill={tandoori ? '#E9A478' : '#FBE8C6'} fillOpacity="0.6" />
          {tandoori && <path d="M-3 1.6 q3 1 6 -0.2" stroke="#8E3D1C" strokeOpacity="0.5" strokeWidth="1" strokeLinecap="round" />}
        </g>,
      );
    });
  }
  if (doner) {
    [[52, 37], [68, 38]].forEach(([x, y], i) => {
      shapes.push(
        <g key={`d${i}`} transform={`translate(${x} ${y}) rotate(${i ? 8 : -8})`}>
          <path d="M-8 -1 q4 -3.6 8 0 t8 0" stroke="#8A4A22" strokeWidth="4.6" strokeLinecap="round" />
          <path d="M-8 -1 q4 -3.6 8 0 t8 0" stroke={F.doner} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M-6.6 -1.6 q3.4 -2.6 6.6 -0.2" stroke="#E9B782" strokeWidth="0.9" strokeLinecap="round" />
        </g>,
      );
    });
  }
  if (halloumi) {
    shapes.push(
      <g key="h" transform="rotate(-8 60 30)">
        <rect x="47" y="23" width="26" height="10.4" rx="2.2" fill="url(#gf-halloumi)" stroke="#C9B183" strokeOpacity="0.6" strokeWidth="0.9" />
        <path d="M53 25.4 V31 M63 25.2 V31 M72 25.4 V31" stroke="#B08246" strokeOpacity="0.7" strokeWidth="1.4" strokeLinecap="round" />
      </g>,
    );
  }
  if (bacon) {
    shapes.push(
      <g key="b" transform="translate(0 1)">
        <path d="M44 32 q6 -5.4 12 0 t12 0 t8 0" stroke="#9E532B" strokeWidth="4.6" strokeLinecap="round" />
        <path d="M44 32 q6 -5.4 12 0 t12 0 t8 0" stroke={F.bacon} strokeWidth="2.8" strokeLinecap="round" />
        <path d="M46 31.4 q5 -4 10 -0.4 t10 -0.2" stroke={F.baconFat} strokeWidth="0.9" strokeLinecap="round" />
      </g>,
    );
  }
  if (cheese) {
    shapes.push(
      <path key="ch" d="M43 38 Q51 31 60 36 Q69 30 78 38 Q74 46 66 44 Q56 49 47 43 Q42 41 43 38 Z" fill="url(#gf-cheese-slice)" stroke="#C28B26" strokeOpacity="0.55" strokeWidth="0.8" />,
    );
  }
  if (shapes.length === 0) {
    shapes.push(
      <g key="fallback" transform="translate(60 33)">
        <path d="M-6.4 -3.4 Q0 -7.4 6.4 -3.4 Q8.2 2.6 2.6 5.8 Q-5 6.4 -7 1.6 Z" fill="url(#gf-chicken)" {...edge} />
      </g>,
    );
  }
  return shapes;
}

function WrapArt({ item }) {
  const desc = (item.description || '').toLowerCase();
  const sauce = desc.includes('bbq')
    ? '#7A3A1B'
    : desc.includes('sweet chilli')
      ? '#C4492A'
      : desc.includes('mint')
        ? '#6E9C58'
        : '#F4E4BE';
  return (
    <ArtFrame label={item.name}>
      <Layer i={0}>
        <ellipse cx="60" cy="108" rx="34" ry="5.5" fill="#2C1B0C" opacity="0.17" />
      </Layer>
      <Layer i={1}>
        {/* toasted tortilla cone */}
        <path d="M36 100 Q33 74 38 50 Q60 36 82 50 Q87 74 84 100 Q60 108 36 100 Z" fill="url(#gf-tortilla)" stroke="#A8723A" strokeOpacity="0.5" strokeWidth="1" />
        <path d="M38 92 Q36 72 40 52 Q44 60 43 76 Q43 88 44 97 Z" fill="#FBE7C0" fillOpacity="0.45" />
        <path d="M74 52 Q82 66 81 88 Q80 95 78 100 Q86 90 84 62 Q83 54 78 48 Z" fill="#B47A3C" fillOpacity="0.3" />
        {/* griddle char marks */}
        {[
          [48, 66, -30, 7, 3], [70, 76, 24, 8, 3.2], [58, 86, -6, 6, 2.6],
          [64, 58, 12, 5, 2.4], [45, 86, 18, 5, 2.4],
        ].map(([cx, cy, r, rx, ry], i) => (
          <ellipse
            key={i}
            cx={cx}
            cy={cy}
            rx={rx}
            ry={ry}
            fill="#9E6330"
            fillOpacity={i % 2 ? 0.3 : 0.22}
            transform={`rotate(${r} ${cx} ${cy})`}
          />
        ))}
        <path d="M44 98 Q58 88 68 74" stroke="#B27C42" strokeOpacity="0.45" strokeWidth="1.4" strokeLinecap="round" fill="none" />
        <path d="M74 72 Q78 84 76 96" stroke="#B27C42" strokeOpacity="0.35" strokeWidth="1.2" strokeLinecap="round" fill="none" />
      </Layer>
      <Layer i={2}>
        <ellipse cx="60" cy="47" rx="21" ry="9" fill="#9C6A36" />
        <ellipse cx="60" cy="46.4" rx="19" ry="7.8" fill="#7A4E26" />
        <ellipse cx="60" cy="45.6" rx="17" ry="6.6" fill="#5E3A1A" />
      </Layer>
      <Layer i={3}>
        {/* lettuce ruffle tucked behind the filling */}
        <path d="M37 50 C39 40 45 39 48 46 C51 36 58 35 61 44 C64 35 71 35 74 44 C77 38 81 40 83 50 Q60 60 37 50 Z" fill="url(#gf-lettuce)" stroke="#3F622E" strokeOpacity="0.45" strokeWidth="0.9" />
      </Layer>
      <Layer i={4}>{wrapFillings(item)}</Layer>
      <Layer i={5}>
        {/* front tortilla lip folding over the filling base */}
        <path d="M37 49 Q46 56 60 55 Q74 56 83 49 Q86 60 82 72 Q60 82 38 72 Q34 60 37 49 Z" fill="url(#gf-tortilla)" stroke="#A8723A" strokeOpacity="0.5" strokeWidth="1" />
        <path d="M40 54 Q60 62 80 54" stroke="#F9E6C0" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" fill="none" />
        <path d="M42 68 Q52 60 60 66 Q70 60 78 68 Q74 78 60 76 Q48 78 42 68 Z" fill="#F7DCAE" fillOpacity="0.55" />
        <path d="M40 92 Q60 100 80 92" stroke="#A8723A" strokeOpacity="0.35" strokeWidth="1.4" strokeLinecap="round" fill="none" />
      </Layer>
      <Layer i={6}>
        <path d="M43 33 q6 7 11 0 t11 0 t10 0" stroke={sauce} strokeWidth="2.8" strokeLinecap="round" fill="none" />
      </Layer>
    </ArtFrame>
  );
}


/* ------------------------------------------------------------------ */
/*  Biryani                                                            */
/* ------------------------------------------------------------------ */

const BIRYANI_MEAT_SPOTS = [
  [[45, 55], [63, 48], [77, 57]],
  [[39, 59], [57, 44], [74, 63]],
];
const BIRYANI_PRAWN_SPOTS = [
  [[45, 57, -12], [64, 49, 10]],
  [[52, 60, 14], [70, 54, -10]],
];
const BIRYANI_GARNISH_SHIFT = ['', 'translate(5 3) rotate(6 60 50)'];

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
          <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
            <path d="M-7 2.4 Q-6.8 -5.8 0.6 -6.2 Q7 -6.2 7 -0.4 Q7 4 3 3.8 Q0 3.6 -0.2 0.8 Q-0.4 -1.8 -2.6 0.2 Q-4.4 2.2 -7 2.4 Z" fill={F.prawn} stroke="#B5654A" strokeOpacity="0.5" strokeWidth="0.9" />
            <path d="M-3 -4.4 q3 1 3.4 3.6 M0.2 -4.8 q2.6 1.2 3 3.4" stroke="#FBD9CA" strokeWidth="1.1" strokeLinecap="round" />
          </g>
        ))}
      </>
    );
  }
  return (
    <>
      {BIRYANI_MEAT_SPOTS[variant % 2].map(([x, y], i) => {
        const dark = protein === 'lamb' || (mixed && i % 2 === 1);
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${i * 20 - 20 + variant * 25})`}>
            <path
              d="M-7 -3.4 Q0 -7.6 7 -3.4 Q9 2.8 2.8 6 Q-5.2 6.8 -7.8 2 Z"
              fill={dark ? '#8C5636' : 'url(#gf-chicken)'}
              stroke={F.line}
              strokeOpacity="0.35"
              strokeWidth="0.9"
            />
            <ellipse cx="-1.8" cy="-2" rx="2.8" ry="1.4" fill={dark ? '#B57F58' : '#FBE8C6'} fillOpacity="0.62" />
            {dark && <path d="M-3.6 2.4 q3 1.2 6 0.2" stroke="#5E381F" strokeOpacity="0.5" strokeWidth="1" strokeLinecap="round" />}
          </g>
        );
      })}
    </>
  );
}

function BiryaniGarnish() {
  return (
    <>
      <path d="M56 62 q4 -7 10 -4 q-2 7 -10 4 Z" fill={F.green} stroke="#35562A" strokeOpacity="0.5" strokeWidth="0.8" />
      <path d="M52 58 q-5 -5 -9 -2 q3 6 9 2 Z" fill={F.greenLight} stroke="#35562A" strokeOpacity="0.4" strokeWidth="0.7" />
      <path d="M38 51 q7 -5 14 -2 M62 44 q7 -3 13 1" stroke="#B87832" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M46 48 l3 -2 M70 47 l3 -1" stroke="#D98B2E" strokeWidth="1.2" strokeLinecap="round" fill="none" />
    </>
  );
}

const BIRYANI_HANDI = (
  <>
    <path d="M24 62 Q26 99 60 99 Q94 99 96 62 Z" fill="url(#gf-copper)" stroke="#7E4A1D" strokeOpacity="0.55" strokeWidth="1" />
    <path d="M33 72 Q35 88 46 94" stroke="#F5CE96" strokeOpacity="0.4" strokeWidth="2.2" strokeLinecap="round" fill="none" />
    <path d="M20 67 q-7 2 -6 8 q1 5 7 4 M100 67 q7 2 6 8 q-1 5 -7 4" stroke="#8A5422" strokeWidth="2.8" strokeLinecap="round" fill="none" />
    <ellipse cx="60" cy="62" rx="38" ry="8.6" fill="#D99B54" stroke="#8A5422" strokeOpacity="0.55" strokeWidth="1" />
    <ellipse cx="60" cy="62" rx="34" ry="6.8" fill="#7A461B" />
  </>
);

const BIRYANI_RICE = (
  <>
    <path d="M28 62 Q30 48 42 42 Q49 32 60 28 Q70 30 78 39 Q90 45 92 62 Q60 72 28 62 Z" fill="url(#gf-rice)" stroke="#C9B68E" strokeOpacity="0.5" strokeWidth="0.9" />
    <path d="M34 58 Q44 67 60 69 Q78 67 86 58" stroke="#D5BE90" strokeOpacity="0.55" strokeWidth="2.2" strokeLinecap="round" fill="none" />
    <ellipse cx="50" cy="43" rx="10" ry="4" fill="#FFFDF6" fillOpacity="0.5" transform="rotate(-24 50 43)" />
    <ellipse cx="62" cy="53" rx="11" ry="4.6" fill="#F2C56B" fillOpacity="0.34" />
    <ellipse cx="76" cy="56" rx="8" ry="3.4" fill="#F2C56B" fillOpacity="0.3" />
    {[
      [36, 52, -14], [45, 43, -6], [52, 35, 8], [60, 31, -2], [68, 36, 12], [77, 43, -10],
      [83, 52, 8], [72, 60, -12], [58, 62, 6], [46, 58, -8], [64, 48, 10], [40, 60, 4],
    ].map(([x, y, r], i) => (
      <path
        key={i}
        d="M0 0 q2 -1.4 4.2 -0.2"
        stroke={i % 3 === 0 ? '#FFFDF6' : '#E3CFA8'}
        strokeOpacity={i % 3 === 0 ? 0.85 : 0.7}
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
        transform={`translate(${x} ${y}) rotate(${r})`}
      />
    ))}
  </>
);

const BIRYANI_PLATE = (
  <>
    <ellipse cx="60" cy="102" rx="45" ry="7" fill="#2C1B0C" opacity="0.15" />
    <ellipse cx="60" cy="100" rx="43" ry="6.6" fill="#B57A3C" stroke="#7E4A1D" strokeOpacity="0.4" strokeWidth="1" />
  </>
);

function BiryaniArt({ item }) {
  return (
    <ArtFrame label={item.name}>
      <Layer i={0}>{BIRYANI_PLATE}</Layer>
      <Layer i={1}>{BIRYANI_HANDI}</Layer>
      <Layer i={2}>{BIRYANI_RICE}</Layer>
      <Layer i={3}>
        <BiryaniProtein item={item} variant={0} />
      </Layer>
      <Layer i={4}>
        <BiryaniGarnish />
      </Layer>
    </ArtFrame>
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
            {BIRYANI_PLATE}
          </Layer>
          <Layer key="b-handi" i={1}>
            {BIRYANI_HANDI}
          </Layer>
          <Layer key="b-rice" i={2}>
            {BIRYANI_RICE}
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
  let gravy = 'gf-gravy';
  if (/butter|masala|korma/.test(text)) {
    gravy = 'gf-gravy-cream';
  } else if (/madras|chettinad|chukka|legend/.test(text)) {
    gravy = 'gf-gravy-dark';
  } else if (/jalfrezi|garlic/.test(text)) {
    gravy = 'gf-gravy-mid';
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
        <ellipse cx="60" cy="101" rx="44" ry="6.4" fill="#2C1B0C" opacity="0.15" />
        <ellipse cx="60" cy="98" rx="43" ry="7.6" fill="#C08644" stroke="#7E4A1D" strokeOpacity="0.4" strokeWidth="1" />
      </Layer>
      <Layer i={1}>
        <path d="M21 62 Q23 96 60 96 Q97 96 99 62 Z" fill="url(#gf-copper)" stroke="#7E4A1D" strokeOpacity="0.55" strokeWidth="1" />
        <path d="M30 70 Q32 86 44 92" stroke="#F5CE96" strokeOpacity="0.4" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <path d="M16 66 q-7 2 -5 8 q2 5 8 3 M104 66 q7 2 5 8 q-2 5 -8 3" stroke="#8A5422" strokeWidth="3" strokeLinecap="round" fill="none" />
      </Layer>
      <Layer i={2}>
        <ellipse cx="60" cy="62" rx="38" ry="9" fill="#D99B54" stroke="#8A5422" strokeOpacity="0.55" strokeWidth="1" />
        <ellipse cx="60" cy="62" rx="34" ry="7.4" fill={`url(#${gravy})`} />
        <ellipse cx="60" cy="62" rx="33" ry="6.8" fill="none" stroke="#4A260E" strokeOpacity="0.22" strokeWidth="1.4" />
        <ellipse cx="51" cy="59" rx="12" ry="2.6" fill="#FFF3D0" fillOpacity="0.24" />
      </Layer>
      <Layer i={3}>
        {protein === 'paneer' &&
          [[46, 62, -8], [62, 58, 10], [76, 63, -4]].map(([x, y, r], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
              <rect x="-5.6" y="-4.8" width="11.2" height="9.6" rx="1.6" fill="#FFF7E2" stroke="#D3B377" strokeOpacity="0.6" strokeWidth="0.9" />
              <path d="M-3.4 -2.4 H3.4" stroke="#F0D9A6" strokeWidth="1.4" strokeLinecap="round" fill="none" />
              <path d="M-3.6 2 Q0 3 3.4 1.6" stroke="#C79A54" strokeOpacity="0.5" strokeWidth="0.9" strokeLinecap="round" fill="none" />
            </g>
          ))}
        {protein === 'veg' && (
          <>
            <circle cx="45" cy="62" r="4" fill={F.green} stroke="#43682C" strokeOpacity="0.5" strokeWidth="0.8" />
            <rect x="54" y="63" width="8" height="7" rx="1.8" fill="#E87A33" stroke="#A84E22" strokeOpacity="0.5" strokeWidth="0.8" transform="rotate(12 58 66.5)" />
            <circle cx="70" cy="60" r="4.4" fill="#F2DFA8" stroke="#C9AD6C" strokeOpacity="0.5" strokeWidth="0.8" />
            <circle cx="79" cy="64" r="3.4" fill={F.greenLight} stroke="#43682C" strokeOpacity="0.45" strokeWidth="0.7" />
          </>
        )}
        {(protein === 'chicken' || protein === 'lamb' || protein === 'beef') &&
          [[45, 62], [62, 58], [77, 63]].map(([x, y], i) => {
            const fill = protein === 'lamb' ? '#8C5636' : protein === 'beef' ? '#74432A' : 'url(#gf-chicken)';
            const hi = protein === 'lamb' ? '#B57F58' : protein === 'beef' ? '#9A6544' : '#FBE8C6';
            return (
              <g key={i} transform={`translate(${x} ${y}) rotate(${i * 22 - 16})`}>
                <path d="M-6.6 -3.2 Q0 -7.2 6.6 -3.2 Q8.4 2.6 2.6 5.8 Q-5 6.4 -7.4 1.8 Z" fill={fill} stroke={F.line} strokeOpacity="0.35" strokeWidth="0.9" />
                <ellipse cx="-1.8" cy="-1.9" rx="2.6" ry="1.3" fill={hi} fillOpacity="0.62" />
                <path d="M-3.4 2.6 q3 1 5.8 0" stroke={protein === 'chicken' ? '#A96F38' : '#4E2E18'} strokeOpacity="0.45" strokeWidth="1" strokeLinecap="round" fill="none" />
              </g>
            );
          })}
      </Layer>
      <Layer i={4}>
        {creamy ? (
          <>
            <path d="M40 63 q9 -5.4 18 0 t18 0" stroke="#FFF8E8" strokeOpacity="0.85" strokeWidth="2.6" strokeLinecap="round" fill="none" />
            {butter && (
              <rect x="47" y="53" width="10" height="7.4" rx="1.8" transform="rotate(-14 52 56.7)" fill="#FBE08A" stroke="#D9B24E" strokeOpacity="0.6" strokeWidth="0.8" />
            )}
            {korma && (
              <>
                <ellipse cx="48" cy="64" rx="3.6" ry="2" fill="#FFF4DE" stroke="#D9BE94" strokeWidth="0.6" transform="rotate(-18 48 64)" />
                <ellipse cx="66" cy="57" rx="3.6" ry="2" fill="#FFF4DE" stroke="#D9BE94" strokeWidth="0.6" transform="rotate(16 66 57)" />
                <ellipse cx="78" cy="66" rx="3.2" ry="1.8" fill="#FFF4DE" stroke="#D9BE94" strokeWidth="0.6" transform="rotate(-8 78 66)" />
              </>
            )}
            {!korma && (
              <path d="M64 57 q3 -6.4 8.4 -3.6 q-1.8 6.4 -8.4 3.6 Z" fill={F.green} stroke="#35562A" strokeOpacity="0.45" strokeWidth="0.8" />
            )}
          </>
        ) : (
          <>
            <path d="M54 57 q3 -6.4 8.4 -3.6 q-1.8 6.4 -8.4 3.6 Z" fill={F.green} stroke="#35562A" strokeOpacity="0.45" strokeWidth="0.8" />
            {/madras|chilli|hot/.test(text) && (
              <g transform="translate(66 63)">
                <circle r="3.8" fill={F.chilli} stroke="#7E1D16" strokeOpacity="0.5" strokeWidth="0.8" />
                <circle r="1.8" fill="#F7C7A8" />
              </g>
            )}
            {jalfrezi && (
              <>
                <path d="M38 61 Q44 56 50 61" stroke={F.green} strokeWidth="3.6" strokeLinecap="round" fill="none" />
                <path d="M70 65 Q76 60 82 65" stroke={F.pepperRed} strokeWidth="3.6" strokeLinecap="round" fill="none" />
              </>
            )}
            {garlic && (
              <>
                <ellipse cx="48" cy="60" rx="3.4" ry="1.9" fill={F.garlic} stroke="#C7A66C" strokeOpacity="0.6" strokeWidth="0.6" transform="rotate(-18 48 60)" />
                <ellipse cx="72" cy="62" rx="3.4" ry="1.9" fill={F.garlic} stroke="#C7A66C" strokeOpacity="0.6" strokeWidth="0.6" transform="rotate(22 72 62)" />
              </>
            )}
            {legend && (
              <g transform="translate(74 56)">
                <circle r="5" fill="#F2C14E" fillOpacity="0.75" stroke="#B8862A" strokeOpacity="0.5" strokeWidth="0.8" />
                <circle r="2" fill="#FBE29A" />
              </g>
            )}
            {dryDish && (
              <>
                <circle cx="46" cy="64" r="1.6" fill="#5E3214" fillOpacity="0.6" />
                <circle cx="71" cy="58" r="1.4" fill="#5E3214" fillOpacity="0.6" />
                <circle cx="58" cy="66" r="1.2" fill="#5E3214" fillOpacity="0.5" />
              </>
            )}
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
        <ellipse cx="60" cy="103" rx="42" ry="5.5" fill="#2C1B0C" opacity="0.15" />
        <ellipse cx="60" cy="94" rx="46" ry="14" fill="url(#gf-porcelain)" stroke="#C4B59A" strokeOpacity="0.55" strokeWidth="1" />
        <ellipse cx="60" cy="93" rx="36" ry="9.6" fill="#F1E6D2" />
      </Layer>
      <Layer i={1}>
        <ellipse cx="60" cy="90" rx="37" ry="8.6" fill="#B7A279" fillOpacity="0.38" />
        <path d="M20 88 Q22 70 38 58 Q48 46 58 40 Q66 37 72 43 Q84 51 92 64 Q99 74 100 88 Q82 97 60 97 Q38 97 20 88 Z" fill="url(#gf-rice)" stroke="#D2BF98" strokeOpacity="0.5" strokeWidth="0.9" />
        <path d="M27 86 Q34 76 44 72 M72 86 Q84 82 92 76" stroke="#D9C59B" strokeOpacity="0.5" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        {[
          [32, 74, -18], [42, 64, -8], [50, 52, 10], [58, 46, -4], [68, 44, 14], [78, 54, -10],
          [84, 66, 8], [90, 78, -12], [76, 76, 12], [64, 64, -14], [52, 74, 6], [40, 84, -6],
          [68, 86, 10], [54, 86, -12], [80, 86, 4],
        ].map(([x, y, r], i) => (
          <path
            key={i}
            d="M0 0 q2.2 -1.6 4.6 -0.2"
            stroke={i % 3 === 0 ? '#FFFDF6' : '#E4D2AC'}
            strokeOpacity={i % 3 === 0 ? 0.85 : 0.7}
            strokeWidth="1.3"
            strokeLinecap="round"
            fill="none"
            transform={`translate(${x} ${y}) rotate(${r})`}
          />
        ))}
        <ellipse cx="46" cy="62" rx="13" ry="5" fill="#FFFDF8" fillOpacity="0.5" transform="rotate(-28 46 62)" />
      </Layer>
      <Layer i={2}>
        {jeera &&
          [[46, 72, -24], [54, 64, 18], [64, 72, -12], [72, 62, 26], [60, 80, 8], [78, 78, -18]].map(([x, y, r], i) => (
            <ellipse key={i} cx={x} cy={y} rx="2.4" ry="0.9" fill="#7A4A24" transform={`rotate(${r} ${x} ${y})`} />
          ))}
        {egg &&
          [[48, 72, -14], [64, 62, 10], [74, 76, -6]].map(([x, y, r], i) => (
            <path
              key={i}
              d="M-8 0 Q-6 -4.4 0 -4 Q6 -4.6 8 0 Q5 4 0 3.6 Q-6 4.4 -8 0 Z"
              fill="#F7D66E"
              stroke="#D9B048"
              strokeOpacity="0.55"
              strokeWidth="0.8"
              transform={`translate(${x} ${y}) rotate(${r})`}
            />
          ))}
        {veg && (
          <>
            {[[46, 68], [66, 58], [56, 78], [82, 74], [40, 78]].map(([x, y]) => (
              <circle key={`p${x}`} cx={x} cy={y} r="3.4" fill={F.green} stroke="#43682C" strokeOpacity="0.5" strokeWidth="0.8" />
            ))}
            {[[54, 62, 12], [74, 68, -10], [64, 82, 8]].map(([x, y, r]) => (
              <rect key={`c${x}`} x={x - 3.2} y={y - 3.2} width="6.4" height="6.4" rx="1.2" fill="#E87A33" stroke="#A84E22" strokeOpacity="0.5" strokeWidth="0.7" transform={`rotate(${r} ${x} ${y})`} />
            ))}
            {[[50, 84], [70, 54], [86, 80]].map(([x, y]) => (
              <ellipse key={`k${x}`} cx={x} cy={y} rx="2.8" ry="2.2" fill={F.corn} stroke="#B98722" strokeOpacity="0.5" strokeWidth="0.6" />
            ))}
          </>
        )}
        {mushroom &&
          [[48, 70, -16], [64, 60, 10], [76, 74, 20]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${i * 24 - 18})`}>
              <path d="M-2 1 V5.6 Q0 6.8 2 5.6 V1 Z" fill="#F4E8D0" stroke="#A58660" strokeOpacity="0.5" strokeWidth="0.8" />
              <path d="M-7.6 1.6 Q-6.2 -6 0 -6.2 Q6.2 -6 7.6 1.6 Q0 2.8 -7.6 1.6 Z" fill={F.mushroomCap} stroke="#7C5C38" strokeOpacity="0.45" strokeWidth="0.8" />
            </g>
          ))}
        {(chicken || lamb || prawn) &&
          (prawn
            ? [[48, 70], [68, 60]].map(([x, y], i) => (
                <g key={i} transform={`translate(${x} ${y}) rotate(${i * 24 - 10})`}>
                  <path d="M-6.8 2.4 Q-6.6 -5.8 0.6 -6.2 Q6.8 -6.2 6.8 -0.4 Q6.8 4 2.8 3.8 Q-0.2 3.6 -0.4 0.8 Q-0.6 -1.8 -2.6 0.2 Q-4.4 2.2 -6.8 2.4 Z" fill={F.prawn} stroke="#B5654A" strokeOpacity="0.5" strokeWidth="0.9" />
                  <path d="M-3 -4.4 q3 1 3.4 3.6" stroke="#FBD9CA" strokeWidth="1.1" strokeLinecap="round" fill="none" />
                </g>
              ))
            : [[48, 70], [65, 60], [76, 76]].map(([x, y], i) => (
                <g key={i} transform={`translate(${x} ${y}) rotate(${i * 20 - 16})`}>
                  <path d="M-6.6 -3.2 Q0 -7 6.6 -3.2 Q8.4 2.6 2.6 5.6 Q-5 6.2 -7.4 1.8 Z" fill={lamb ? '#8C5636' : 'url(#gf-chicken)'} stroke={F.line} strokeOpacity="0.35" strokeWidth="0.9" />
                  <ellipse cx="-1.8" cy="-1.9" rx="2.6" ry="1.3" fill={lamb ? '#B57F58' : '#FBE8C6'} fillOpacity="0.62" />
                </g>
              )))}
      </Layer>
      <Layer i={3}>
        <path d="M60 50 q4 -6.4 9.4 -3.4 q-2 6.4 -9.4 3.4 Z" fill={F.green} stroke="#35562A" strokeOpacity="0.45" strokeWidth="0.8" />
        <path d="M64 46 q5 -2 8 1" stroke="#4E7A39" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      </Layer>
    </ArtFrame>
  );
}

/* ------------------------------------------------------------------ */
/*  Naan                                                               */
/* ------------------------------------------------------------------ */

const NAAN_PATH =
  'M64 34 Q74 31 83 38 Q97 45 103 59 Q105 72 94 82 Q80 91 59 89 Q40 91 24 83 Q11 73 14 59 Q18 45 35 38 Q50 33 64 34 Z';

function NaanArt({ item }) {
  const name = item.name.toLowerCase();
  const garlic = name.includes('garlic');
  const chilli = name.includes('chilli');
  const peshwari = name.includes('peshwari');
  return (
    <ArtFrame label={item.name}>
      <Layer i={0}>
        <ellipse cx="60" cy="102" rx="38" ry="6" fill="#2C1B0C" opacity="0.15" />
        <ellipse cx="60" cy="96" rx="43" ry="12" fill="url(#gf-porcelain)" stroke="#C4B59A" strokeOpacity="0.5" strokeWidth="1" />
        <ellipse cx="60" cy="95" rx="33" ry="8" fill="#F1E6D2" />
      </Layer>
      <Layer i={1}>
        <g transform="rotate(-8 60 62)">
          <path d={NAAN_PATH} fill="url(#gf-naan)" stroke="#A86E36" strokeOpacity="0.55" strokeWidth="1.1" />
          <path d="M28 78 Q48 87 70 85 Q86 82 94 72" stroke="#965B26" strokeOpacity="0.32" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          {/* puffed dough bubbles */}
          {[
            [38, 50, 9, 4.6, -24], [68, 42, 8.4, 4.2, 14], [50, 70, 10, 4.8, 8],
            [82, 64, 8, 4, -16], [60, 56, 11, 5, 4], [26, 64, 6, 3.4, -10],
          ].map(([cx, cy, rx, ry, r], i) => (
            <ellipse
              key={i}
              cx={cx}
              cy={cy}
              rx={rx}
              ry={ry}
              fill="#FDEBC4"
              fillOpacity="0.36"
              transform={`rotate(${r} ${cx} ${cy})`}
            />
          ))}
        </g>
      </Layer>
      <Layer i={2}>
        <g transform="rotate(-8 60 62)">
          {/* charred tandoor blisters */}
          {[
            [36, 50, 6, 3.2, -20], [66, 39, 5.4, 2.8, 14], [86, 58, 6.4, 3.2, -10],
            [46, 75, 6, 3, 18], [64, 81, 5, 2.4, -6], [23, 68, 4.4, 2.4, 30],
            [74, 74, 4.6, 2.4, 8],
          ].map(([cx, cy, rx, ry, r], i) => (
            <ellipse
              key={i}
              cx={cx}
              cy={cy}
              rx={rx}
              ry={ry}
              fill="#7C4A20"
              fillOpacity={i % 2 ? 0.42 : 0.3}
              transform={`rotate(${r} ${cx} ${cy})`}
            />
          ))}
          <ellipse cx="52" cy="52" rx="22" ry="10" fill="#FFF6D8" fillOpacity="0.4" transform="rotate(-18 52 52)" />
          <ellipse cx="70" cy="72" rx="11" ry="4.6" fill="#FFF6D8" fillOpacity="0.3" transform="rotate(14 70 72)" />
        </g>
      </Layer>
      <Layer i={3}>
        <g transform="rotate(-8 60 62)">
          {peshwari ? (
            <>
              {[[48, 54, -20], [68, 46, 24], [60, 72, -6], [78, 62, 12]].map(([x, y, r], i) => (
                <path
                  key={i}
                  transform={`translate(${x} ${y}) rotate(${r})`}
                  d="M-7 0 Q0 -5 7 0 Q0 5 -7 0 Z"
                  fill="#FFF4DC"
                  stroke="#D9BE94"
                  strokeOpacity="0.7"
                  strokeWidth="0.8"
                />
              ))}
              {[[52, 44], [70, 64], [40, 66], [64, 78], [82, 54]].map(([x, y], i) => (
                <ellipse key={i} cx={x} cy={y} rx="2.6" ry="1.6" fill="#B87A48" transform={`rotate(${i * 30 - 20} ${x} ${y})`} />
              ))}
            </>
          ) : garlic ? (
            <>
              {[[48, 52], [62, 42], [72, 58], [56, 68], [42, 64], [68, 76], [80, 66]].map(([x, y], i) => (
                <rect
                  key={i}
                  x={x - 2}
                  y={y - 1.8}
                  width="4"
                  height="3.6"
                  rx="1.4"
                  fill={F.garlic}
                  stroke="#C9A96A"
                  strokeOpacity="0.65"
                  strokeWidth="0.5"
                  transform={`rotate(${i * 34 - 20} ${x} ${y})`}
                />
              ))}
              {[[54, 60], [70, 50], [46, 76], [78, 60], [38, 56]].map(([x, y]) => (
                <path key={x} d={`M${x} ${y} q1.4 -1.8 3 -0.6`} stroke={F.green} strokeWidth="1.3" strokeLinecap="round" fill="none" />
              ))}
            </>
          ) : chilli ? (
            <>
              {[[50, 52, -10], [68, 46, 12], [62, 72, 6], [80, 64, -8]].map(([x, y, r], i) => (
                <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
                  <circle r="4.4" fill={i % 2 ? F.jalapeno : F.chilli} stroke="#5A3A1D" strokeOpacity="0.4" strokeWidth="0.8" />
                  <circle r="2.2" fill={i % 2 ? '#C9DE9E' : '#F7C7A8'} />
                </g>
              ))}
              {[[58, 60], [44, 70], [76, 54], [40, 50]].map(([x, y]) => (
                <path key={x} d={`M${x} ${y} q1.4 -1.8 3 -0.6`} stroke={F.green} strokeWidth="1.3" strokeLinecap="round" fill="none" />
              ))}
            </>
          ) : (
            <>
              <path d="M40 56 Q52 44 68 48 Q76 50 78 56 Q66 52 54 56 Q46 60 40 56 Z" fill="#FFF8E0" fillOpacity="0.55" />
              <rect x="50" y="60" width="10" height="6.4" rx="1.8" fill="#FFE68A" stroke="#D9B24E" strokeOpacity="0.6" strokeWidth="0.7" transform="rotate(-14 55 63)" />
              <path d="M50 63 Q60 60 72 64" stroke="#FFF6D8" strokeOpacity="0.6" strokeWidth="1.4" strokeLinecap="round" fill="none" />
              {[[46, 72], [72, 52], [66, 80], [40, 62]].map(([x, y]) => (
                <path key={x} d={`M${x} ${y} q1.4 -1.8 3 -0.6`} stroke={F.green} strokeWidth="1.3" strokeLinecap="round" fill="none" />
              ))}
            </>
          )}
        </g>
      </Layer>
    </ArtFrame>
  );
}


/* ------------------------------------------------------------------ */
/*  Side orders (fries, rings, mushrooms, sides & dips)                */
/* ------------------------------------------------------------------ */

const PLATE_SHADOW = <ellipse cx="60" cy="103" rx="43" ry="5.5" fill="#2C1B0C" opacity="0.15" />;

const PLATE = (
  <>
    <ellipse cx="60" cy="97" rx="45" ry="14" fill="#B7A279" opacity="0.35" />
    <ellipse cx="60" cy="95" rx="45" ry="14" fill="url(#gf-porcelain)" stroke="#B9A98C" strokeOpacity="0.65" strokeWidth="1" />
    <ellipse cx="60" cy="95" rx="39" ry="11.4" fill="none" stroke="#D9CCB2" strokeOpacity="0.7" strokeWidth="1" />
    <ellipse cx="60" cy="94.6" rx="34" ry="9.2" fill="#F1E6D2" />
  </>
);

const FRY_STICKS = [
  [36, -14], [45, 4], [54, -7], [63, 9], [72, -5], [81, 12],
];

const LARGE_FRY_EXTRAS = [
  [41, -2], [59, 2], [70, 6], [88, -4],
];

function Chip({ x, y, rot, i }) {
  return (
    <g transform={`translate(${x} ${y + (i % 2) * 2}) rotate(${rot})`}>
      <rect x="-3.7" y="-44" width="7.4" height="46" rx="3.4" fill="url(#gf-fry)" stroke="#B98332" strokeOpacity="0.55" strokeWidth="0.8" />
      <path d="M-1.6 -39 V-1" stroke="#FFF2CA" strokeOpacity="0.6" strokeWidth="1.4" strokeLinecap="round" fill="none" />
      <path d="M1.6 -36 V-6" stroke="#C9923C" strokeOpacity="0.45" strokeWidth="1" strokeLinecap="round" fill="none" />
    </g>
  );
}

function FriesPile({ y = 92, variant = 'straight', large = false }) {
  if (variant === 'curly') {
    return (
      <>
        {[38, 51, 64, 77, 87].map((x) => {
          const d = `M${x} ${y - 4} q-9 -7 1 -14 q9 -7 0 -14 q-9 -6 0 -12`;
          return (
            <g key={x}>
              <path d={d} stroke="#B07A2E" strokeWidth="6.4" strokeLinecap="round" fill="none" />
              <path d={d} stroke="#EBB95C" strokeWidth="4.4" strokeLinecap="round" fill="none" />
              <path d={d} stroke="#FBE19A" strokeWidth="1.4" strokeLinecap="round" fill="none" />
            </g>
          );
        })}
      </>
    );
  }
  if (variant === 'wedges') {
    return (
      <>
        {[[44, -22], [60, 2], [77, 16], [54, 26]].map(([x, r], i) => (
          <g key={i} transform={`translate(${x} ${y - 2}) rotate(${r})`}>
            <path d="M-10 2 L-11 -32 Q0 -40 11 -32 L10 2 Z" fill="url(#gf-fry)" stroke="#A96A30" strokeOpacity="0.55" strokeWidth="1" />
            <path d="M-11 -30 Q0 -38 11 -30" stroke="#A25C2A" strokeWidth="3.4" strokeLinecap="round" fill="none" />
            <path d="M-4 -26 V-6" stroke="#FFF0C4" strokeOpacity="0.55" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          </g>
        ))}
      </>
    );
  }
  const sticks = large ? [...FRY_STICKS, ...LARGE_FRY_EXTRAS] : FRY_STICKS;
  return (
    <>
      {sticks.map(([x, rot], i) => (
        <Chip key={i} x={x} y={y} rot={rot} i={i} />
      ))}
    </>
  );
}

function loadedToppings(name) {
  const drizzle = (color) => (
    <path d="M35 70 q8 -8 16 -2 t16 -3 t18 4" stroke={color} strokeWidth="2.8" strokeLinecap="round" fill="none" />
  );
  if (name.includes('godfather')) {
    return (
      <>
        {[[42, 75], [72, 71]].map(([x, y]) => (
          <g key={x}>
            <circle cx={x} cy={y} r="5.8" fill={F.pepperoni} stroke="#8E2A1E" strokeOpacity="0.5" strokeWidth="0.8" />
            <circle cx={x - 1.6} cy={y - 1.4} r="1.2" fill={F.pepperoniDark} />
          </g>
        ))}
        {[[57, 66], [82, 80]].map(([x, y]) => (
          <g key={x}>
            <circle cx={x} cy={y} r="4.2" fill={F.jalapeno} stroke="#43682C" strokeOpacity="0.55" strokeWidth="0.8" />
            <circle cx={x} cy={y} r="2.1" fill="#C9DE9E" />
          </g>
        ))}
        <path d="M45 63 q7 -5 14 0 q5 3 11 0" stroke={F.chilli} strokeWidth="3.2" strokeLinecap="round" fill="none" />
        {drizzle('#F6E8C6')}
      </>
    );
  }
  if (name.includes('bbq chicken')) {
    return (
      <>
        {[[44, 72], [62, 64], [76, 76]].map(([x, y]) => (
          <g key={x}>
            <circle cx={x} cy={y} r="5.4" fill="url(#gf-crispy)" stroke="#A8733A" strokeOpacity="0.55" strokeWidth="0.8" />
            <path d={`M${x - 2.4} ${y - 1} q2 -1.6 4 0`} stroke="#FBE2AE" strokeOpacity="0.75" strokeWidth="1.1" strokeLinecap="round" fill="none" />
          </g>
        ))}
        <path d="M50 80 q5 -4 10 0 M70 84 q5 -4 10 0" stroke={F.onionPurple} strokeWidth="2.4" strokeLinecap="round" fill="none" />
        {drizzle(F.bbq)}
      </>
    );
  }
  if (name.includes('doner')) {
    return (
      <>
        {[[68, -8], [72, 8]].map(([x, dy], i) => {
          const d = `M${x - 18} ${dy} q9 -4.6 18 0 t18 0`;
          return (
            <g key={i}>
              <path d={d} stroke="#8A4A22" strokeWidth="4.8" strokeLinecap="round" fill="none" />
              <path d={d} stroke={F.doner} strokeWidth="3" strokeLinecap="round" fill="none" />
              <path d={`M${x - 15} ${dy - 0.4} q7 -3.4 14 -0.2 t14 -0.2`} stroke="#E9B782" strokeWidth="0.9" strokeLinecap="round" fill="none" />
            </g>
          );
        })}
        {[[48, 64], [82, 76], [56, 84]].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="2.6" fill={F.greenLight} stroke="#3F622E" strokeOpacity="0.5" strokeWidth="0.7" />
        ))}
        {drizzle('#FFF4DA')}
      </>
    );
  }
  if (name.includes('bacon')) {
    return (
      <>
        {[0, 1].map((i) => {
          const yy = 66 + i * 8;
          const d = `M32 ${yy} q8.5 -5 17 0 t17 0 t17 0 t8 0`;
          return (
            <g key={i}>
              <path d={d} stroke="#9E532B" strokeWidth="4.8" strokeLinecap="round" fill="none" />
              <path d={d} stroke={F.bacon} strokeWidth="3" strokeLinecap="round" fill="none" />
              <path d={`M34 ${yy - 0.4} q7 -3.6 14 -0.2 t15 0 t15 -0.2 t12 0`} stroke={F.baconFat} strokeOpacity="0.85" strokeWidth="0.9" strokeLinecap="round" fill="none" />
            </g>
          );
        })}
        {drizzle('#C8382A')}
      </>
    );
  }
  if (name.includes('grilled chicken') || name.includes('tandoori')) {
    const tandoori = name.includes('tandoori');
    return (
      <>
        {[[46, 72], [64, 64], [78, 76]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${i * 22 - 18})`}>
            <path d="M-7 -3.4 Q0 -7.6 7 -3.4 Q9 2.8 2.8 6 Q-5.2 6.8 -7.8 2 Z" fill={tandoori ? '#C4653A' : 'url(#gf-chicken)'} stroke={F.line} strokeOpacity="0.35" strokeWidth="0.9" />
            <ellipse cx="-1.8" cy="-2" rx="2.8" ry="1.4" fill={tandoori ? '#E9A478' : '#FBE8C6'} fillOpacity="0.62" />
            {tandoori && <path d="M-3.6 2.4 q3 1.2 6 0.2" stroke="#8E3D1C" strokeOpacity="0.55" strokeWidth="1" strokeLinecap="round" fill="none" />}
          </g>
        ))}
        {drizzle(tandoori ? '#6E9C58' : '#FFF4DA')}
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

  if (variant === 'sauce') {
    layers.push(<ellipse cx="60" cy="103" rx="31" ry="5" fill="#2C1B0C" opacity="0.15" />);
    layers.push(
      <>
        <path d="M34 58 H86 L80 97 Q60 104 40 97 Z" fill="url(#gf-porcelain)" stroke="#C4B59A" strokeOpacity="0.55" strokeWidth="1" />
        <ellipse cx="60" cy="58" rx="26" ry="7" fill="#FFFDF8" stroke="#C4B59A" strokeOpacity="0.45" strokeWidth="1" />
        <path d="M42 68 Q44 84 48 94" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="2.4" strokeLinecap="round" fill="none" />
      </>,
    );
    layers.push(
      <>
        <ellipse cx="60" cy="58" rx="21" ry="5.2" fill="url(#gf-dip)" />
        <ellipse cx="54" cy="56.6" rx="9" ry="2" fill="#FFE8B4" fillOpacity="0.5" />
        <path d="M47 59 q6 -4 12 0 t12 0" stroke="#FFF4DA" strokeOpacity="0.75" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        {[[50, 61], [66, 60], [74, 56]].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="0.9" fill={F.green} fillOpacity="0.7" />
        ))}
      </>,
    );
    return layers;
  }

  if (variant === 'rings') {
    const ringPath = (cy, rx) => {
      const ry = rx * 0.42;
      const ix = rx - 8.5;
      const iy = ix * 0.42;
      return `M${60 - rx} ${cy} A${rx} ${ry} 0 1 0 ${60 + rx} ${cy} A${rx} ${ry} 0 1 0 ${60 - rx} ${cy} Z M${60 - ix} ${cy} A${ix} ${iy} 0 1 1 ${60 + ix} ${cy} A${ix} ${iy} 0 1 1 ${60 - ix} ${cy} Z`;
    };
    const ring = (cy, rx) => (
      <>
        <ellipse cx="60" cy={cy + 2.6} rx={rx} ry={rx * 0.42} fill="#2C1B0C" opacity="0.12" />
        <path d={ringPath(cy, rx)} fill="url(#gf-fried)" fillRule="evenodd" stroke="#B1782E" strokeOpacity="0.6" strokeWidth="1" />
        <path d={`M${60 - rx + 8} ${cy - rx * 0.18} Q${60 - rx * 0.5} ${cy - rx * 0.42} ${60} ${cy - rx * 0.4}`} stroke="#FBE6B4" strokeOpacity="0.65" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      </>
    );
    layers.push(PLATE_SHADOW);
    layers.push(ring(88, 35));
    layers.push(ring(68, 33));
    layers.push(ring(47, 30));
    return layers;
  }

  if (variant === 'mushrooms') {
    const creamy = name.includes('creamy');
    layers.push(PLATE_SHADOW);
    if (creamy) {
      layers.push(
        <>
          <ellipse cx="60" cy="94" rx="46" ry="14" fill="url(#gf-porcelain)" stroke="#C4B59A" strokeOpacity="0.5" strokeWidth="1" />
          <path d="M25 67 Q27 95 60 95 Q93 95 95 67 Z" fill="url(#gf-porcelain)" stroke="#C4B59A" strokeOpacity="0.5" strokeWidth="1" />
          <ellipse cx="60" cy="67" rx="35" ry="8.4" fill="#FFFDF8" stroke="#C4B59A" strokeOpacity="0.45" strokeWidth="1" />
          <ellipse cx="60" cy="67" rx="31" ry="6.8" fill="url(#gf-gravy-cream)" />
        </>,
      );
      layers.push(
        <>
          {[[43, 67, -14], [61, 63, 8], [77, 69, 18]].map(([x, y, r], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
              <path d="M-2 1 V5.4 Q0 6.6 2 5.4 V1 Z" fill="#F4E8D0" stroke="#A58660" strokeOpacity="0.5" strokeWidth="0.8" />
              <path d="M-7.4 1.6 Q-6 -5.6 0 -5.8 Q6 -5.6 7.4 1.6 Q0 2.8 -7.4 1.6 Z" fill={F.mushroomCap} stroke="#7C5C38" strokeOpacity="0.45" strokeWidth="0.8" />
            </g>
          ))}
          <path d="M45 58 q4 -3 8 -0.8 M68 72 q4 -2.6 8 -0.6" stroke={F.green} strokeWidth="1.2" strokeLinecap="round" fill="none" />
          <path d="M36 65 q6 -3.4 12 -0.6" stroke="#FFF8E8" strokeOpacity="0.7" strokeWidth="1.8" strokeLinecap="round" fill="none" />
        </>,
      );
      return layers;
    }
    layers.push(PLATE);
    layers.push(
      <>
        {[[42, 74, -12], [62, 64, 8], [77, 76, 14], [54, 86, -4]].map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
            <ellipse rx="12" ry="9.4" fill="url(#gf-crispy)" stroke="#A8733A" strokeOpacity="0.55" strokeWidth="0.9" />
            <path d="M-6 -3 q3 -2 6 -1 M0 2 q3 -1.6 6 0 M-5 2.6 q2 -1 4 0" stroke="#C08744" strokeOpacity="0.6" strokeWidth="1.1" strokeLinecap="round" fill="none" />
            <ellipse cx="-3" cy="-3" rx="4" ry="2" fill="#FBE6B6" fillOpacity="0.5" transform="rotate(-18 -3 -3)" />
          </g>
        ))}
      </>,
    );
    return layers;
  }

  if (variant === 'hashbrowns') {
    layers.push(PLATE_SHADOW);
    layers.push(PLATE);
    layers.push(
      <>
        {[[38, 82, -8], [80, 82, 6], [59, 64, 0]].map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
            <rect x="-20" y="-9.4" width="40" height="18.8" rx="8" fill="url(#gf-fried)" stroke="#A8733A" strokeOpacity="0.55" strokeWidth="0.9" />
            <path d="M-12 -4 q4 -2 8 -0.6 M2 2 q4 -2 8 -0.8 M-8 4 q3 -1.4 6 -0.4 M8 -4 q3 -1.2 6 -0.2" stroke="#B9803A" strokeOpacity="0.55" strokeWidth="1.1" strokeLinecap="round" fill="none" />
            <ellipse cx="-6" cy="-4.4" rx="7" ry="2.2" fill="#FBE6B6" fillOpacity="0.5" />
          </g>
        ))}
      </>,
    );
    return layers;
  }

  if (variant === 'salad') {
    layers.push(PLATE_SHADOW);
    layers.push(
      <>
        <path d="M22 64 Q25 94 60 94 Q95 94 98 64 Z" fill="url(#gf-porcelain)" stroke="#C4B59A" strokeOpacity="0.5" strokeWidth="1" />
        <ellipse cx="60" cy="64" rx="38" ry="8.6" fill="#FFFDF8" stroke="#C4B59A" strokeOpacity="0.45" strokeWidth="1" />
        <ellipse cx="60" cy="65" rx="31" ry="6.2" fill="#EFE4CE" />
      </>,
    );
    layers.push(
      <>
        <path d="M28 64 Q28 40 44 36 Q56 44 46 62 Z" fill={F.greenLight} stroke="#3F622E" strokeOpacity="0.45" strokeWidth="0.9" />
        <path d="M46 66 Q46 38 64 34 Q78 42 68 64 Z" fill={F.green} stroke="#35562A" strokeOpacity="0.45" strokeWidth="0.9" />
        <path d="M64 66 Q70 44 86 46 Q92 58 78 68 Z" fill={F.greenLight} stroke="#3F622E" strokeOpacity="0.4" strokeWidth="0.9" />
        <circle cx="45" cy="60" r="5.4" fill={F.tomato} stroke="#8E2A1A" strokeOpacity="0.45" strokeWidth="0.8" />
        <circle cx="45" cy="60" r="3.2" fill={F.tomatoLight} />
        <circle cx="70" cy="58" r="4.8" fill="#E9F0D8" stroke="#6F9A4E" strokeOpacity="0.55" strokeWidth="1.6" />
        <path d="M52 68 q8 -3 16 0" stroke={F.onionPurple} strokeWidth="2.6" strokeLinecap="round" fill="none" />
      </>,
    );
    return layers;
  }

  if (variant === 'slaw') {
    layers.push(PLATE_SHADOW);
    layers.push(
      <>
        <path d="M24 66 Q27 95 60 95 Q93 95 96 66 Z" fill="url(#gf-porcelain)" stroke="#C4B59A" strokeOpacity="0.5" strokeWidth="1" />
        <ellipse cx="60" cy="66" rx="36" ry="8.4" fill="#FFFDF8" stroke="#C4B59A" strokeOpacity="0.45" strokeWidth="1" />
        <ellipse cx="60" cy="65" rx="30" ry="6.4" fill="#EFE4CE" />
      </>,
    );
    layers.push(
      <>
        <path d="M32 62 Q40 50 54 56 Q62 48 74 54 Q86 50 90 62 Q84 74 70 70 Q60 78 48 72 Q34 74 32 62 Z" fill="#FFF8E8" stroke="#D9C7A4" strokeOpacity="0.6" strokeWidth="0.8" />
        {[[42, 62, -24], [52, 56, 8], [62, 64, -10], [72, 58, 18], [80, 66, -6], [56, 70, 20]].map(([x, y, r], i) => (
          <path
            key={i}
            d="M-7 0 Q0 -4 7 0"
            stroke={i % 3 === 0 ? '#E89A3E' : i % 3 === 1 ? '#FFFDF5' : '#DDE6B8'}
            strokeWidth={i % 3 ? 2.6 : 2.2}
            strokeLinecap="round"
            fill="none"
            transform={`translate(${x} ${y}) rotate(${r})`}
          />
        ))}
      </>,
    );
    return layers;
  }

  if (variant === 'pitta') {
    const garlic = name.includes('garlic');
    const salad = text.includes('salad');
    const cheese = text.includes('cheese');
    layers.push(PLATE_SHADOW);
    layers.push(
      <>
        {PLATE}
        <ellipse cx="60" cy="68" rx="38" ry="26" fill="url(#gf-naan)" stroke="#AE7940" strokeOpacity="0.55" strokeWidth="1" />
        <ellipse cx="56" cy="60" rx="24" ry="13" fill="#FBE7BC" fillOpacity="0.35" transform="rotate(-14 56 60)" />
        <path d="M34 74 Q60 84 86 72" stroke="#B27C42" strokeOpacity="0.5" strokeWidth="1.6" strokeLinecap="round" fill="none" />
      </>,
    );
    layers.push(
      <>
        {garlic && (
          <>
            <ellipse cx="56" cy="60" rx="20" ry="9" fill="#FFF4CE" fillOpacity="0.5" transform="rotate(-14 56 60)" />
            {[[48, 58], [60, 54], [70, 62], [54, 68]].map(([x, y], i) => (
              <rect key={i} x={x - 2} y={y - 1.8} width="4" height="3.6" rx="1.4" fill={F.garlic} stroke="#C9A96A" strokeOpacity="0.65" strokeWidth="0.5" transform={`rotate(${i * 30 - 20} ${x} ${y})`} />
            ))}
            {[[46, 66], [64, 70], [74, 54]].map(([x, y]) => (
              <path key={x} d={`M${x} ${y} q1.4 -1.8 3 -0.6`} stroke={F.green} strokeWidth="1.3" strokeLinecap="round" fill="none" />
            ))}
          </>
        )}
        {salad && (
          <>
            <path d="M32 68 Q32 50 46 48 Q54 56 46 70 Z" fill={F.greenLight} stroke="#3F622E" strokeOpacity="0.45" strokeWidth="0.9" />
            <path d="M46 72 Q46 48 64 46 Q78 54 68 72 Z" fill={F.green} stroke="#35562A" strokeOpacity="0.4" strokeWidth="0.9" />
            <circle cx="42" cy="70" r="5" fill={F.tomato} stroke="#8E2A1A" strokeOpacity="0.45" strokeWidth="0.8" />
            <circle cx="42" cy="70" r="3" fill={F.tomatoLight} />
            <circle cx="72" cy="66" r="4.4" fill="#E9F0D8" stroke="#6F9A4E" strokeOpacity="0.55" strokeWidth="1.5" />
            <path d="M56 76 q7 -3 14 0" stroke={F.onionPurple} strokeWidth="2.4" strokeLinecap="round" fill="none" />
          </>
        )}
        {cheese && (
          <path d="M42 68 Q50 60 60 65 Q70 59 80 68 Q76 78 66 76 Q56 82 46 74 Q40 73 42 68 Z" fill="url(#gf-cheese-slice)" stroke="#C28B26" strokeOpacity="0.55" strokeWidth="0.9" />
        )}
        {!garlic && !salad && !cheese && (
          <>
            <ellipse cx="48" cy="54" rx="5" ry="2.8" fill="#9E6A34" fillOpacity="0.36" transform="rotate(-24 48 54)" />
            <ellipse cx="70" cy="76" rx="5.6" ry="3" fill="#A8733C" fillOpacity="0.35" transform="rotate(14 70 76)" />
            <ellipse cx="76" cy="54" rx="4" ry="2.4" fill="#9E6A34" fillOpacity="0.3" />
          </>
        )}
      </>,
    );
    return layers;
  }

  if (variant === 'butty') {
    const doner = name.includes('doner');
    layers.push(
      <>
        {PLATE_SHADOW}
        {PLATE}
      </>,
    );
    layers.push(
      <>
        <path d="M24 90 V72 Q24 64 34 64 H86 Q96 64 96 72 V90 Q60 96 24 90 Z" fill="url(#gf-bread)" stroke="#C29A5F" strokeOpacity="0.55" strokeWidth="1" />
        <path d="M30 86 Q60 91 90 86" stroke="#D9B47C" strokeOpacity="0.5" strokeWidth="1.4" strokeLinecap="round" fill="none" />
      </>,
    );
    if (doner) {
      layers.push(
        <>
          {[0, 1].map((i) => {
            const yy = 68 + i * 5.4;
            const d = `M32 ${yy} q8.5 -4.6 17 0 t17 0 t17 0 t5 0`;
            return (
              <g key={i}>
                <path d={d} stroke="#8A4A22" strokeWidth="5" strokeLinecap="round" fill="none" />
                <path d={d} stroke={F.doner} strokeWidth="3.2" strokeLinecap="round" fill="none" />
                <path d={`M34 ${yy - 0.4} q7 -3.4 14 -0.2 t15 0 t15 -0.2`} stroke="#E9B782" strokeOpacity="0.8" strokeWidth="0.9" strokeLinecap="round" fill="none" />
              </g>
            );
          })}
          {[[48, 76], [72, 74]].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="2.4" fill={F.greenLight} stroke="#3F622E" strokeOpacity="0.5" strokeWidth="0.7" />
          ))}
        </>,
      );
    } else {
      layers.push(
        <>
          {[[38, 66, -8], [50, 63, 4], [62, 65, -4], [74, 62, 8], [84, 66, -2]].map(([x, y, r], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
              <rect x="-4" y="-18" width="8" height="22" rx="3.4" fill="url(#gf-fry)" stroke="#B98332" strokeOpacity="0.55" strokeWidth="0.8" />
              <path d="M-1.6 -14 V0" stroke="#FFF2CA" strokeOpacity="0.6" strokeWidth="1.2" strokeLinecap="round" fill="none" />
            </g>
          ))}
          <ellipse cx="60" cy="76" rx="18" ry="3" fill="#F5D98E" fillOpacity="0.5" />
        </>,
      );
    }
    layers.push(
      <>
        <path d="M22 68 Q22 34 60 32 Q98 34 98 68 Q60 78 22 68 Z" fill="url(#gf-bun-top)" stroke="#9A6430" strokeOpacity="0.5" strokeWidth="1" />
        <ellipse cx="48" cy="48" rx="14" ry="5" fill="#FFF0CE" fillOpacity="0.35" transform="rotate(-12 48 48)" />
        <ellipse cx="72" cy="56" rx="4.4" ry="2.2" fill="#B98042" fillOpacity="0.3" transform="rotate(16 72 56)" />
        <ellipse cx="44" cy="62" rx="4.8" ry="2.4" fill="#FFF8E4" fillOpacity="0.7" />
      </>,
    );
    return layers;
  }

  if (variant === 'scampi') {
    layers.push(PLATE_SHADOW);
    layers.push(PLATE);
    layers.push(
      <>
        <FriesPile y={86} />
      </>,
    );
    layers.push(
      <>
        {[[42, 78, -14], [60, 70, 8], [76, 80, -6]].map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
            <ellipse rx="11" ry="6.4" fill="url(#gf-crispy)" stroke="#A8733A" strokeOpacity="0.55" strokeWidth="0.9" />
            <path d="M-6 -1.4 q4 -2 8 -0.4 M0 2 q4 -1.6 8 -0.2" stroke="#B67C3C" strokeOpacity="0.6" strokeWidth="1.1" strokeLinecap="round" fill="none" />
            <ellipse cx="-3" cy="-2.4" rx="3.6" ry="1.6" fill="#FBE6B6" fillOpacity="0.55" />
          </g>
        ))}
        {/* lemon wedge */}
        <g transform="translate(86 62) rotate(24)">
          <path d="M-9 0 A9 9 0 0 1 9 0 Z" fill="#F7D75A" stroke="#C99A24" strokeOpacity="0.6" strokeWidth="0.9" />
          <path d="M-6 0 L0 -6 L6 0 Z" fill="#FBEBA8" />
        </g>
        {/* slaw + leaf */}
        <path d="M36 66 Q40 58 48 62 Q50 70 42 72 Q34 72 36 66 Z" fill="#FFF8E8" stroke="#D9C7A4" strokeOpacity="0.6" strokeWidth="0.8" />
        <path d="M40 68 l5 -3 M44 67 l4 -2" stroke="#E89A3E" strokeWidth="1.8" strokeLinecap="round" fill="none" />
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
  layers.push(PLATE_SHADOW);
  layers.push(PLATE);
  layers.push(
    <>
      <FriesPile y={92} variant={friesVariant} large={large} />
    </>,
  );
  if (cheesy) {
    layers.push(
      <>
        <path d="M32 82 Q38 70 50 73 Q58 64 68 71 Q80 66 88 78 Q92 88 80 90 Q68 96 56 91 Q42 94 34 88 Z" fill="url(#gf-cheese-sauce)" stroke="#C58B22" strokeOpacity="0.5" strokeWidth="0.9" />
        <path d="M40 79 q6 -4 12 -1 M62 76 q6 -3 12 0" stroke="#FFE9A4" strokeOpacity="0.7" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        {large && (
          <path d="M42 63 Q48 55 58 58 Q64 52 72 58 Q66 68 56 68 Q46 70 42 63 Z" fill="url(#gf-cheese-sauce)" stroke="#C58B22" strokeOpacity="0.45" strokeWidth="0.8" />
        )}
      </>,
    );
  }
  if (bolognese) {
    layers.push(
      <>
        <path d="M38 78 Q46 64 60 68 Q74 62 82 76 Q82 88 60 92 Q40 92 38 78 Z" fill="url(#gf-bolognese)" stroke="#7A2A16" strokeOpacity="0.5" strokeWidth="0.9" />
        {[[48, 78], [60, 74], [70, 82], [56, 86]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="1.8" fill={i % 2 ? '#E0A07E' : '#7A2A16'} fillOpacity="0.7" />
        ))}
        <path d="M46 72 q6 -3 12 -0.6" stroke="#E9A07E" strokeOpacity="0.5" strokeWidth="1.4" strokeLinecap="round" fill="none" />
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
          <ellipse cx="60" cy="104" rx="40" ry="6" fill="#2C1B0C" opacity="0.16" />
          <ellipse cx="60" cy="94" rx="44" ry="13" fill="url(#gf-porcelain)" stroke="#C4B59A" strokeOpacity="0.55" strokeWidth="1" />
          <ellipse cx="60" cy="93" rx="34" ry="8.6" fill="#F1E6D2" />
          <path d="M24 68 Q27 96 60 96 Q93 96 96 68 Z" fill="url(#gf-porcelain)" stroke="#C4B59A" strokeOpacity="0.55" strokeWidth="1" />
          <ellipse cx="60" cy="68" rx="36" ry="9" fill="#FFFDF8" stroke="#C4B59A" strokeOpacity="0.45" strokeWidth="1" />
        </Layer>
        <Layer i={1}>
          <ellipse cx="60" cy="68" rx="32" ry="7.4" fill="url(#gf-syrup)" />
          <ellipse cx="52" cy="65.4" rx="10" ry="1.8" fill="#FFE9B0" fillOpacity="0.55" />
        </Layer>
        <Layer i={2}>
          {[[45, 64, 10.5], [63, 57, 11.5], [77, 65, 10.5]].map(([x, y, r], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r={r} fill="url(#gf-gloss)" stroke="#4E240C" strokeOpacity="0.55" strokeWidth="0.9" />
              <ellipse
                cx={x - r * 0.3}
                cy={y - r * 0.36}
                rx={r * 0.36}
                ry={r * 0.2}
                fill="#F7C98C"
                fillOpacity="0.72"
                transform={`rotate(-24 ${x - r * 0.3} ${y - r * 0.36})`}
              />
              <path
                d={`M${x - r * 0.5} ${y + r * 0.42} q${r * 0.5} ${r * 0.28} ${r} -0.2`}
                stroke="#4A220C"
                strokeOpacity="0.4"
                strokeWidth="1"
                fill="none"
              />
            </g>
          ))}
        </Layer>
        <Layer i={3}>
          <ellipse cx="54" cy="67" rx="32" ry="7.4" fill="none" stroke="#FBE2A8" strokeOpacity="0.35" strokeWidth="1.2" />
          {[[53, 52, -18], [70, 64, 14], [41, 69, -6]].map(([x, y, r], i) => (
            <ellipse key={i} cx={x} cy={y} rx="2.6" ry="1.4" fill={i === 1 ? '#9BC172' : '#8FB35A'} stroke="#4E7A39" strokeOpacity="0.5" strokeWidth="0.6" transform={`rotate(${r} ${x} ${y})`} />
          ))}
          <path d="M64 46 q5 -6 10 -3 q-2 6 -10 3 Z" fill="#F08AA0" stroke="#C9556E" strokeOpacity="0.5" strokeWidth="0.7" />
          <path d="M44 56 q3 -7 8 -5 q-1 6 -8 5 Z" fill="#F7C7D0" stroke="#D98999" strokeOpacity="0.45" strokeWidth="0.7" />
        </Layer>
      </ArtFrame>
    );
  }

  if (item.id === 205 || name.includes('dessert pizza')) {
    return (
      <ArtFrame label={item.name}>
        <Layer i={0}>
          <ellipse cx="60" cy="104" rx="44" ry="6" fill="#2C1B0C" opacity="0.16" />
          <ellipse cx="60" cy="94" rx="46" ry="13" fill="url(#gf-porcelain)" stroke="#C4B59A" strokeOpacity="0.55" strokeWidth="1" />
          <ellipse cx="60" cy="93" rx="36" ry="8.6" fill="#F1E6D2" />
        </Layer>
        <Layer i={1}>
          <circle cx="60" cy="60" r="43" fill="url(#gf-crust)" stroke="#9C6832" strokeOpacity="0.55" strokeWidth="1.1" />
          <circle cx="60" cy="60" r="37" fill="url(#gf-icing)" stroke="#DECFAE" strokeOpacity="0.6" strokeWidth="0.9" />
          <ellipse cx="48" cy="47" rx="14" ry="6" fill="#FFFFFF" fillOpacity="0.5" transform="rotate(-28 48 47)" />
        </Layer>
        <Layer i={2}>
          {[[46, 54, -14], [61, 44, 8], [75, 53, 20], [52, 68, 6], [68, 68, -10], [80, 66, 14]].map(([x, y, r], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
              <rect x="-6" y="-5" width="12" height="10" rx="2.6" fill="url(#gf-mango)" stroke="#C9821E" strokeOpacity="0.55" strokeWidth="0.8" />
              <ellipse cx="-1.6" cy="-2" rx="3.4" ry="1.4" fill="#FFE9AE" fillOpacity="0.75" />
            </g>
          ))}
        </Layer>
        <Layer i={3}>
          <path d="M34 58 q8 -9 17 -3 t16 -5 t19 4" stroke="#E9A62E" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          <path d="M36 72 q7 6 14 0 t15 2 t15 -4" stroke="#F2B94A" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          {[[42, 44], [58, 34], [72, 38], [84, 50], [44, 80], [60, 84], [78, 80], [90, 64]].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="1.8" fill={['#E85A6A', '#5DA9DE', '#7CB25A', '#F2C14E'][i % 4]} />
          ))}
          <path d="M56 30 q4 -6 9 -4 q-2 6 -9 4 Z" fill="#7CB25A" stroke="#35562A" strokeOpacity="0.5" strokeWidth="0.7" />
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
        <ellipse cx="60" cy="104" rx="42" ry="6" fill="#2C1B0C" opacity="0.16" />
        <ellipse cx="60" cy="94" rx="45" ry="13" fill="url(#gf-porcelain)" stroke="#C4B59A" strokeOpacity="0.55" strokeWidth="1" />
        <ellipse cx="60" cy="93" rx="35" ry="8.6" fill="#F1E6D2" />
      </Layer>
      <Layer i={1}>
        {/* side face */}
        <path d="M30 88 Q28 82 32 78 L35 55 Q60 61 88 55 L90 78 Q94 82 92 88 Q60 96 30 88 Z" fill={topping === 'strawberry' ? 'url(#gf-cheesecake)' : topping === 'carrot' ? 'url(#gf-carrot-sponge)' : 'url(#gf-choco)'} stroke="#6B4222" strokeOpacity="0.35" strokeWidth="0.9" />
        {/* top face */}
        <path d="M35 55 L45 40 H97 L88 55 Q60 62 35 55 Z" fill={topping === 'strawberry' ? '#FFF6E2' : topping === 'carrot' ? 'url(#gf-icing)' : 'url(#gf-choco)'} stroke="#6B4222" strokeOpacity="0.35" strokeWidth="0.9" />
        {/* side fillings */}
        {topping === 'strawberry' && (
          <>
            <path d="M31 86 L33 78 Q60 86 91 78 L93 86 Q60 95 31 86 Z" fill="url(#gf-biscuit)" stroke="#8F5F2A" strokeOpacity="0.45" strokeWidth="0.8" />
            <path d="M33 78 Q60 85 90 78" stroke="#D9B98C" strokeOpacity="0.6" strokeWidth="0.9" fill="none" />
          </>
        )}
        {topping === 'chocolate' && (
          <>
            <path d="M32.5 71 Q60 78 89.5 71" stroke="#9B6540" strokeWidth="3.2" strokeLinecap="round" fill="none" />
            <path d="M32 63 Q60 70 89 63" stroke="#2E180B" strokeOpacity="0.65" strokeWidth="2" strokeLinecap="round" fill="none" />
          </>
        )}
        {topping === 'orange' && (
          <>
            <path d="M32.6 72 Q60 79 89.4 72" stroke="#F7A94A" strokeWidth="3.4" strokeLinecap="round" fill="none" />
            <path d="M32 63 Q60 70 89 63" stroke="#2E180B" strokeOpacity="0.6" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          </>
        )}
        {topping === 'carrot' && (
          <>
            <path d="M32.5 71 Q60 78 89.5 71" stroke="#FFF9EC" strokeWidth="3.4" strokeLinecap="round" fill="none" />
            <path d="M32 63 Q60 70 89 63" stroke="#B26A32" strokeOpacity="0.55" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          </>
        )}
      </Layer>
      <Layer i={2}>
        {topping === 'chocolate' && (
          <>
            {/* glossy fudge glaze dripping over the edge */}
            <path d="M39 53 L47 42 H93 L86 53 Q60 58 39 53 Z" fill="#6E4126" />
            <path d="M35 55 Q60 62 88 55 L88 62 Q84 68 80 62 Q76 70 71 63 Q66 71 61 63 Q56 70 51 63 Q46 69 41 62 Q37 67 35 61 Z" fill="#4F2A15" />
            <path d="M42 57 Q60 62 80 57" stroke="#B07A52" strokeOpacity="0.55" strokeWidth="1.4" strokeLinecap="round" fill="none" />
            {/* chocolate curls */}
            {[[58, 46, -16], [70, 44, 10], [80, 49, 22]].map(([x, y, r], i) => (
              <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
                <rect x="-8" y="-2.6" width="16" height="5.2" rx="2.4" fill="#8A5635" stroke="#4A2813" strokeOpacity="0.5" strokeWidth="0.7" />
                <path d="M-5 -0.6 H5" stroke="#C08A5E" strokeOpacity="0.6" strokeWidth="1" strokeLinecap="round" />
              </g>
            ))}
          </>
        )}
        {topping === 'strawberry' && (
          <>
            {/* berry glaze on top with drips */}
            <path d="M39 54 L47 42 H93 L86 54 Q60 60 39 54 Z" fill="url(#gf-berry-sauce)" />
            <path d="M39 54 Q60 60 86 54 L86 60 Q82 66 78 60 Q74 68 69 61 Q64 68 59 61 Q54 67 49 60 Q44 65 41 59 Z" fill="#C22D40" />
            <path d="M49 46 Q64 50 82 45" stroke="#FF9AA4" strokeOpacity="0.55" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          </>
        )}
        {topping === 'orange' && (
          <>
            <path d="M39 54 L47 42 H93 L86 54 Q60 60 39 54 Z" fill="url(#gf-orange)" />
            <path d="M39 54 Q60 60 86 54 L86 60 Q82 66 78 60 Q74 67 69 61 Q64 67 59 61 Q54 66 49 60 Q44 64 41 59 Z" fill="#F09A2E" />
            <path d="M48 47 Q64 51 82 46" stroke="#FFE1A0" strokeOpacity="0.6" strokeWidth="1.5" strokeLinecap="round" fill="none" />
          </>
        )}
        {topping === 'carrot' && (
          <>
            <path d="M35 55 Q60 62 88 55 L88 62 Q84 68 80 62 Q76 70 71 63 Q66 70 61 63 Q56 70 51 63 Q46 69 41 62 Q37 67 35 61 Z" fill="#FFF6E2" />
            <path d="M44 58 Q60 62 78 57" stroke="#FFFFFF" strokeOpacity="0.75" strokeWidth="1.4" strokeLinecap="round" fill="none" />
          </>
        )}
      </Layer>
      <Layer i={3}>
        {topping === 'strawberry' && (
          <>
            {/* fresh strawberry */}
            <g transform="translate(64 36) rotate(-8)">
              <path d="M0 -6 Q9 -7 8 3 Q6 11 0 12 Q-6 11 -8 3 Q-9 -7 0 -6 Z" fill="url(#gf-berry)" stroke="#8E1B2B" strokeOpacity="0.55" strokeWidth="0.8" />
              {[[-3, 1], [2, 2], [0, 6], [4, 6], [-2, 6]].map(([x, y], i) => (
                <ellipse key={i} cx={x} cy={y} rx="0.7" ry="1" fill="#FFD9A8" fillOpacity="0.85" />
              ))}
              <path d="M0 -6 L-5 -10 L-1 -8 L1 -12 L3 -8 L7 -10 L3 -5 Z" fill="#5E9A42" stroke="#35562A" strokeOpacity="0.5" strokeWidth="0.6" />
              <ellipse cx="-3.4" cy="-1.6" rx="2" ry="3" fill="#FFB0B8" fillOpacity="0.5" transform="rotate(18 -3.4 -1.6)" />
            </g>
            {/* cream swirl */}
            <path d="M80 50 q-5 -8 2 -10 q8 -2 8 6 q0 6 -6 6 q-5 0 -4 -4 q1 -4 5 -3" stroke="#FFFBF0" strokeWidth="3.4" strokeLinecap="round" fill="none" />
            <path d="M79 50 q-5 -8 2 -10 q8 -2 8 6" stroke="#EADFC8" strokeWidth="0.9" strokeLinecap="round" fill="none" />
            <path d="M50 48 q4 -5 9 -3 q-2 5 -9 3 Z" fill="#7CB25A" stroke="#35562A" strokeOpacity="0.5" strokeWidth="0.7" />
          </>
        )}
        {topping === 'chocolate' && (
          <>
            <circle cx="46" cy="47" r="4.2" fill="url(#gf-berry)" stroke="#8E1B2B" strokeOpacity="0.5" strokeWidth="0.7" />
            <ellipse cx="44.8" cy="45.6" rx="1.3" ry="1" fill="#FFB0B8" fillOpacity="0.65" />
            {[[54, 52], [64, 50], [76, 51]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="1" fill={i % 2 ? '#F2C14E' : '#C8A66B'} fillOpacity="0.9" />
            ))}
          </>
        )}
        {topping === 'orange' && (
          <>
            {/* orange slice wheel */}
            <g transform="translate(68 44) rotate(-8)">
              <circle r="9.6" fill="#F08C24" stroke="#C96A14" strokeOpacity="0.55" strokeWidth="0.8" />
              <circle r="7.6" fill="#FFD27A" />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <line key={deg} x1="0" y1="0" x2="0" y2="-7.2" stroke="#FFF0C8" strokeWidth="0.9" transform={`rotate(${deg})`} />
              ))}
              <circle r="1.4" fill="#FFF3D0" />
              <ellipse cx="-3" cy="-3.4" rx="2.4" ry="1.2" fill="#FFF0C0" fillOpacity="0.6" transform="rotate(-30 -3 -3.4)" />
            </g>
            <path d="M48 48 q4 -5 9 -3 q-2 5 -9 3 Z" fill="#7CB25A" stroke="#35562A" strokeOpacity="0.5" strokeWidth="0.7" />
            {[[54, 52], [60, 54], [80, 53]].map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r="1.1" fill={i === 1 ? '#5A321C' : '#FFE1A0'} />
            ))}
          </>
        )}
        {topping === 'carrot' && (
          <>
            {/* piped frosting rosettes */}
            {[[52, 48, 5.4], [66, 44, 6], [80, 50, 5.2]].map(([x, y, r], i) => (
              <g key={i}>
                <ellipse cx={x} cy={y + 1.4} rx={r} ry={r * 0.62} fill="#EFE2C8" />
                <ellipse cx={x} cy={y} rx={r} ry={r * 0.6} fill="#FFFBF0" stroke="#D9C9A8" strokeOpacity="0.55" strokeWidth="0.7" />
                <path d={`M${x - r * 0.5} ${y} q${r * 0.5} ${-r * 0.5} ${r} 0`} stroke="#E2D2B4" strokeWidth="0.9" fill="none" />
              </g>
            ))}
            {/* walnut half */}
            <g transform="translate(72 37) rotate(12)">
              <path d="M-6 0 Q-5 -6 0 -5 Q5 -6 6 0 Q5 6 0 5 Q-5 6 -6 0 Z" fill="#C99A64" stroke="#8F6538" strokeOpacity="0.55" strokeWidth="0.8" />
              <path d="M0 -4 V4 M-3 -2 q3 -2 3 0 q0 2 -3 0 M3 -2 q-3 -2 -3 0 q0 2 3 0" stroke="#8F6538" strokeOpacity="0.6" strokeWidth="0.8" fill="none" />
            </g>
            {/* carrot curl */}
            <path d="M42 44 q6 -6 10 0 q3 5 -3 6" stroke="#E8862E" strokeWidth="2.6" strokeLinecap="round" fill="none" />
            <path d="M50 40 q4 -4 7 -1" stroke="#5E9A42" strokeWidth="2" strokeLinecap="round" fill="none" />
          </>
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

  if (/lassi/.test(text)) {
    return (
      <ArtFrame label={item.name}>
        <Layer i={0}>
          <ellipse cx="60" cy="104" rx="32" ry="5.5" fill="#2C1B0C" opacity="0.16" />
          <ellipse cx="60" cy="101" rx="34" ry="8" fill="url(#gf-porcelain)" stroke="#C4B59A" strokeOpacity="0.55" strokeWidth="1" />
        </Layer>
        <Layer i={1}>
          {/* straw */}
          <path d="M66 34 L76 8" stroke="#07513D" strokeWidth="5.6" strokeLinecap="round" fill="none" />
          <path d="M66 34 L76 8" stroke="#E2C999" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="3 4" fill="none" />
        </Layer>
        <Layer i={2}>
          {/* glass body */}
          <path d="M40 28 H80 L74 98 Q60 104 46 98 Z" fill="url(#gf-glass)" stroke="#B9AD98" strokeOpacity="0.8" strokeWidth="1.2" />
          {/* mango lassi */}
          <path d="M43 42 H77 L73 96 Q60 101 47 96 Z" fill="url(#gf-lassi)" />
          <path d="M43 42 H77 L76 52 Q60 57 44 52 Z" fill="#FFF3D6" fillOpacity="0.9" />
          <path d="M44 52 Q60 57 76 52" stroke="#E8B45E" strokeOpacity="0.55" strokeWidth="1" fill="none" />
          <path d="M49 56 Q48 74 50 90" stroke="#FFF2CE" strokeOpacity="0.55" strokeWidth="2.4" strokeLinecap="round" fill="none" />
          <path d="M70 58 Q71 72 69 88" stroke="#C97E22" strokeOpacity="0.35" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        </Layer>
        <Layer i={3}>
          <ellipse cx="60" cy="28" rx="20" ry="4.6" fill="#FFFDF6" stroke="#B9AD98" strokeOpacity="0.6" strokeWidth="1" />
          <ellipse cx="60" cy="27" rx="15" ry="2.6" fill="#FFE3A6" fillOpacity="0.8" />
          {[[52, 26.4], [58, 27.4], [65, 26.2], [69, 27.8]].map(([x, y], i) => (
            <ellipse key={i} cx={x} cy={y} rx="1.5" ry="0.8" fill={i % 2 ? '#7CB25A' : '#E8862E'} transform={`rotate(${i * 24 - 20} ${x} ${y})`} />
          ))}
          <path d="M62 24 q4 -6 9 -4 q-2 6 -9 4 Z" fill="#5E9A42" stroke="#35562A" strokeOpacity="0.5" strokeWidth="0.7" />
        </Layer>
      </ArtFrame>
    );
  }

  if (item.id === 212 || /bottle|1\.5/.test(text)) {
    return (
      <ArtFrame label={item.name}>
        <Layer i={0}>
          <ellipse cx="60" cy="106" rx="28" ry="5" fill="#2C1B0C" opacity="0.16" />
        </Layer>
        <Layer i={1}>
          <path
            d="M51 20 H69 V33 Q76 40 78 50 V98 Q78 104 72 104 H48 Q42 104 42 98 V50 Q44 40 51 33 Z"
            fill="#DCEBE6"
            fillOpacity="0.65"
            stroke="#7FA69A"
            strokeOpacity="0.7"
            strokeWidth="1.2"
          />
          <path d="M44 62 H76 V97 Q76 102 71 102 H49 Q44 102 44 97 Z" fill="url(#gf-cola)" />
          <path d="M44 54 H76 V62 H44 Z" fill="#3E1A0C" fillOpacity="0.55" />
          <path d="M51 20 H69 V33 Q76 40 78 50" stroke="#FFFFFF" strokeOpacity="0.55" strokeWidth="1.4" fill="none" />
        </Layer>
        <Layer i={2}>
          <rect x="52" y="10" width="16" height="10" rx="2.6" fill="#0A4A38" stroke="#053325" strokeOpacity="0.6" strokeWidth="0.9" />
          <rect x="53" y="12" width="4" height="6" rx="1.4" fill="#3E8E74" fillOpacity="0.7" />
          <path d="M42 58 H78 V82 H42 Z" fill="#F3EBD9" stroke="#C8A66B" strokeOpacity="0.75" strokeWidth="1" />
          <path d="M42 64 H78 V76 H42 Z" fill="#07513D" />
          <path d="M42 64 H78 M42 76 H78" stroke="#C8A66B" strokeWidth="1.2" />
          <ellipse cx="60" cy="70" rx="6.4" ry="4" fill="#C8A66B" fillOpacity="0.9" />
          <ellipse cx="60" cy="70" rx="3.6" ry="2.2" fill="#0A4A38" />
          <path d="M48 44 Q47 66 48 96" stroke="#FFFFFF" strokeOpacity="0.42" strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d="M71 50 Q73 70 72 96" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        </Layer>
      </ArtFrame>
    );
  }

  if (item.id === 213 || /water/.test(text)) {
    return (
      <ArtFrame label={item.name}>
        <Layer i={0}>
          <ellipse cx="60" cy="106" rx="26" ry="5" fill="#2C1B0C" opacity="0.15" />
        </Layer>
        <Layer i={1}>
          <path
            d="M52 22 H68 V34 Q75 40 76 50 V98 Q76 104 70 104 H50 Q44 104 44 98 V50 Q45 40 52 34 Z"
            fill="url(#gf-water)"
            fillOpacity="0.85"
            stroke="#7FB3C6"
            strokeOpacity="0.75"
            strokeWidth="1.2"
          />
          <path d="M45 52 Q50 48 60 48 Q70 48 75 52 V98 Q75 102 70 102 H50 Q45 102 45 98 Z" fill="url(#gf-water)" fillOpacity="0.7" />
          <path d="M45 52 Q60 46 75 52" stroke="#FFFFFF" strokeOpacity="0.75" strokeWidth="1.6" fill="none" />
        </Layer>
        <Layer i={2}>
          <rect x="53" y="10" width="14" height="10" rx="2.4" fill="#2E7FB8" stroke="#1D5C8A" strokeOpacity="0.6" strokeWidth="0.9" />
          <rect x="54" y="12" width="3.4" height="6" rx="1.2" fill="#7FC0E8" fillOpacity="0.7" />
          <path d="M44 60 H76 V80 H44 Z" fill="#FBFDFE" fillOpacity="0.92" stroke="#8FC0D4" strokeOpacity="0.7" strokeWidth="0.9" />
          <path d="M44 65 H76 V75 H44 Z" fill="#2E7FB8" fillOpacity="0.9" />
          <path d="M51 70 q3 -4 6 0 t5 0" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          <path d="M49 44 Q48 64 49 96" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          <path d="M70 52 Q72 70 71 94" stroke="#FFFFFF" strokeOpacity="0.35" strokeWidth="1.4" strokeLinecap="round" fill="none" />
        </Layer>
      </ArtFrame>
    );
  }

  // Soft drink can
  return (
    <ArtFrame label={item.name}>
      <Layer i={0}>
        <ellipse cx="60" cy="101" rx="24" ry="5" fill="#2C1B0C" opacity="0.18" />
      </Layer>
      <Layer i={1}>
        <path
          d="M43 38 Q43 33 50 32 H70 Q77 33 77 38 V92 Q77 98 70 99 H50 Q43 98 43 92 Z"
          fill="url(#gf-can)"
          stroke="#04392B"
          strokeOpacity="0.65"
          strokeWidth="1.1"
        />
        <ellipse cx="60" cy="34" rx="15" ry="4.4" fill="#D6DAD3" stroke="#8F978C" strokeOpacity="0.7" strokeWidth="0.9" />
        <ellipse cx="60" cy="34" rx="11" ry="2.8" fill="#B9C0B6" />
        <ellipse cx="58" cy="33.6" rx="4.5" ry="1.4" fill="#7E877C" />
        <path d="M45 96 Q60 101 75 96" stroke="#D6DAD3" strokeOpacity="0.5" strokeWidth="1.6" fill="none" />
      </Layer>
      <Layer i={2}>
        <path d="M43 52 Q60 57 77 52 V74 Q60 79 43 74 Z" fill="#C8A66B" />
        <path d="M43 53 Q60 58 77 53" stroke="#F0D9A8" strokeOpacity="0.75" strokeWidth="1.4" fill="none" />
        <path d="M43 73 Q60 78 77 73" stroke="#A8864B" strokeOpacity="0.7" strokeWidth="1.4" fill="none" />
        <ellipse cx="60" cy="64" rx="8.4" ry="5.6" fill="#FBF7EF" stroke="#A8864B" strokeOpacity="0.6" strokeWidth="0.8" />
        <ellipse cx="60" cy="64" rx="4.6" ry="3" fill="#07513D" />
        <circle cx="60" cy="64" r="1.4" fill="#E2C999" />
        <path d="M47.6 42 Q46.6 62 47.6 92" stroke="#FFFFFF" strokeOpacity="0.4" strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M72.4 44 Q74 64 73 90" stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="1.6" strokeLinecap="round" fill="none" />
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
      <circle cx="60" cy="62" r="31" />
    </>
  ),
  burger: (
    <>
      <path d="M24 86 Q24 70 60 70 Q96 70 96 86 Q96 96 84 96 H36 Q24 96 24 86 Z" />
      <path d="M26 56 Q30 24 60 24 Q90 24 94 56 Z" />
      <path d="M26 66 q17 8 34 0 t34 0" />
    </>
  ),
  wrap: (
    <>
      <path d="M36 84 Q34 42 60 28 Q86 42 84 84 Z" />
      <path d="M32 104 L44 64 H76 L88 104 Z" />
    </>
  ),
  garlic: (
    <g transform="rotate(-18 60 64)">
      <rect x="18" y="66" width="84" height="18" rx="9" />
      <rect x="26" y="42" width="68" height="18" rx="9" />
    </g>
  ),
  biryani: (
    <>
      <path d="M24 68 Q26 100 60 100 Q94 100 96 68 Z" />
      <path d="M28 66 Q34 40 60 30 Q86 40 92 66 Z" />
    </>
  ),
  curry: (
    <>
      <ellipse cx="60" cy="98" rx="42" ry="7" />
      <path d="M22 64 Q25 98 60 98 Q95 98 98 64 Z" />
      <ellipse cx="60" cy="64" rx="34" ry="8" />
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
      <ellipse cx="46" cy="62" rx="24" ry="6" />
      <path d="M80 28 Q94 32 100 50 Q104 72 94 86 Q86 92 80 88 Q86 68 80 28 Z" />
    </>
  ),
  side: (
    <>
      <ellipse cx="60" cy="100" rx="42" ry="7" />
      <path d="M36 58 H84 L90 96 H30 Z" />
      <path d="M46 58 L48 34 M60 58 V28 M72 58 L70 36" />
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
      <rect x="42" y="32" width="36" height="64" rx="8" />
      <ellipse cx="60" cy="34" rx="16" ry="4" />
    </>
  ),
  cansOrDessert: (
    <>
      <rect x="22" y="36" width="30" height="58" rx="8" />
      <path d="M22 54 H52" />
      <path d="M66 90 L76 60 H100 L106 90 Z" />
      <path d="M76 60 L82 48 H106 L100 60 Z" />
    </>
  ),
  plate: (
    <>
      <circle cx="60" cy="62" r="44" />
      <circle cx="60" cy="62" r="24" />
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
      <SvgDefs />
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
