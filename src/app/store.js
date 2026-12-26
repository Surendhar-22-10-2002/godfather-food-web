import { configureStore } from '@reduxjs/toolkit';
import cartReducer from '../features/cart/cartSlice';
import checkoutReducer, { initialCheckoutState } from '../features/checkout/checkoutSlice';
import orderReducer from '../features/orders/orderSlice';
import storefrontReducer from '../features/storefront/storefrontSlice';
import userReducer, { loadPersistedUser, savePersistedUser } from '../features/user/userSlice';
import { menuItemMap } from '../features/menu/data/menuData';
import { dealMap } from '../features/menu/data/offers';
import { deliveryAreaMap } from '../features/menu/data/delivery';
import { rewardMap } from '../features/cart/rewards';

const STORAGE_KEY = 'godfather-cart-v1';
const PREFS_KEY = 'godfather-prefs-v1';

/** App-shell preferences: the visitor's chosen order type and delivery area. */
export function loadPersistedCheckoutPrefs() {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(PREFS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};
    const orderType = parsed.orderType === 'collection' ? 'collection' : parsed.orderType === 'delivery' ? 'delivery' : undefined;
    const areaId = deliveryAreaMap[parsed.areaId] ? parsed.areaId : undefined;
    const areaChosen = Boolean(parsed.areaChosen) && Boolean(areaId);
    const next = {};
    if (orderType) next.orderType = orderType;
    if (areaId) next.areaId = areaId;
    if (areaChosen) next.areaChosen = true;
    return next;
  } catch {
    return {};
  }
}

export function savePersistedCheckoutPrefs({ orderType, areaId, areaChosen }) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(PREFS_KEY, JSON.stringify({ orderType, areaId, areaChosen: Boolean(areaChosen) }));
  } catch {
    // Storage can be unavailable in private mode; preferences still work in memory.
  }
}

function isValidLine(line) {
  if (!line || typeof line !== 'object' || !line.key || !line.type) return false;
  if (!Number.isFinite(line.unitPrice) || !Number.isFinite(line.quantity) || line.quantity < 1) return false;
  if (line.type === 'item') return Boolean(menuItemMap[line.itemId]) && Array.isArray(line.selections);
  if (line.type === 'deal') return Boolean(dealMap[line.dealId]) && Array.isArray(line.selections);
  if (line.type === 'reward') return Boolean(rewardMap[line.rewardId]) && Boolean(menuItemMap[line.itemId]);
  return false;
}

export function loadPersistedCartLines() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    let lines = parsed.filter(isValidLine);
    // Only one reward line can be active, and only if the paid subtotal still qualifies
    // and no meal deal is in the cart.
    const rewardLine = lines.find((line) => line.type === 'reward');
    lines = lines.filter((line) => line.type !== 'reward');
    const paid = lines.filter((l) => l.type !== 'reward').reduce((sum, l) => sum + l.unitPrice * l.quantity, 0);
    const hasDeal = lines.some((l) => l.type === 'deal');
    if (rewardLine) {
      const reward = rewardMap[rewardLine.rewardId];
      if (reward && !hasDeal && paid >= reward.threshold && reward.allowedItems.includes(Number(rewardLine.itemId))) {
        lines.push(rewardLine);
      }
    }
    return lines;
  } catch {
    return [];
  }
}

export function savePersistedCartLines(lines) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  } catch {
    // Storage can be unavailable in private mode; the cart still works in memory.
  }
}

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    checkout: checkoutReducer,
    order: orderReducer,
    storefront: storefrontReducer,
    user: userReducer,
  },
  preloadedState: {
    cart: { lines: loadPersistedCartLines() },
    checkout: { ...initialCheckoutState, ...loadPersistedCheckoutPrefs() },
    user: loadPersistedUser(),
  },
});

let lastLines = store.getState().cart.lines;
let lastUser = store.getState().user;
let lastPrefs = (() => {
  const { orderType, areaId, areaChosen } = store.getState().checkout;
  return `${orderType}|${areaId}|${areaChosen}`;
})();
store.subscribe(() => {
  const state = store.getState();
  const lines = state.cart.lines;
  if (lines !== lastLines) {
    lastLines = lines;
    savePersistedCartLines(lines);
  }
  const user = state.user;
  if (user !== lastUser) {
    lastUser = user;
    savePersistedUser(user);
  }
  const { orderType, areaId, areaChosen } = state.checkout;
  const prefs = `${orderType}|${areaId}|${areaChosen}`;
  if (prefs !== lastPrefs) {
    lastPrefs = prefs;
    savePersistedCheckoutPrefs({ orderType, areaId, areaChosen });
  }
});
