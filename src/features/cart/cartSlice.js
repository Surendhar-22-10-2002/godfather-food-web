import { createSelector, createSlice } from '@reduxjs/toolkit';
import { dealMap } from '../menu/data/offers';
import { menuItemMap } from '../menu/data/menuData';
import { rewardMap, rewards } from './rewards';

const initialState = {
  lines: [],
};

const paidSubtotalOf = (lines) =>
  lines
    .filter((line) => line.type !== 'reward')
    .reduce((sum, line) => sum + line.unitPrice * line.quantity, 0);

const hasDealOf = (lines) => lines.some((line) => line.type === 'deal');

const round = (n) => Math.round(n * 100) / 100;
const formatMoney = (n) => `£${Number(n).toFixed(2)}`;

function sanitiseReward(state) {
  const rewardLine = state.lines.find((line) => line.type === 'reward');
  if (!rewardLine) return;
  const reward = rewardMap[rewardLine.rewardId];
  const paid = paidSubtotalOf(state.lines);
  if (!reward || hasDealOf(state.lines) || paid < reward.threshold) {
    state.lines = state.lines.filter((line) => line.type !== 'reward');
  }
}

const getVariantPrice = (item, variantLabel) => {
  const variant = item.variants.find((v) => v.label === variantLabel) || item.variants[0];
  return variant ? variant.price : item.price;
};

function buildRewardLine(reward, itemId) {
  const chosenId = reward.allowedItems.includes(Number(itemId)) ? Number(itemId) : reward.defaultItemId;
  const item = menuItemMap[chosenId];
  if (!item) return null;
  return {
    key: `reward|${reward.id}|${chosenId}`,
    type: 'reward',
    rewardId: reward.id,
    itemId: chosenId,
    name: reward.title,
    itemName: item.name,
    variantLabel: reward.variantLabel,
    description: reward.subtitle,
    image: item.image,
    unitPrice: 0,
    regularPrice: getVariantPrice(item, reward.variantLabel),
    quantity: 1,
    selections: [],
  };
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItem: {
      reducer(state, action) {
        if (!action.payload) return;
        const { key, line } = action.payload;
        const existing = state.lines.find((l) => l.key === key);
        if (existing) {
          existing.quantity = Math.min(20, existing.quantity + line.quantity);
        } else {
          state.lines.push(line);
        }
        sanitiseReward(state);
      },
      prepare({ itemId, variantLabel = null, quantity = 1, selections = [], extras = [] }) {
        const item = menuItemMap[Number(itemId)];
        if (!item) return { payload: null };
        const variant = item.variants.find((v) => v.label === variantLabel) || item.variants[0];
        if (!variant) return { payload: null };
        const cleanExtras = extras
          .filter((extra) => extra && extra.name && Number.isFinite(extra.price) && extra.price > 0)
          .map((extra) => ({
            key: `extra-${extra.key || extra.name}`,
            name: extra.name,
            price: round(extra.price),
          }));
        const cleanSelections = selections
          .filter((s) => s && s.value !== undefined && s.value !== null && String(s.value).trim() !== '')
          .map((s) => ({
            key: s.key,
            label: s.label,
            value: String(s.value),
            text: s.text ?? String(s.value),
          }));
        const selectionKey = [
          ...cleanSelections.map((s) => `${s.key}:${s.value}`),
          ...cleanExtras.map((e) => `${e.key}:${e.price}`),
        ]
          .sort()
          .join('|');
        const key = `item|${item.id}|${variant.label ?? ''}|${selectionKey}`;
        const extraLines = cleanExtras.map((extra) => ({
          key: extra.key,
          label: 'Extra',
          value: String(extra.price),
          text: `${extra.name} (+${formatMoney(extra.price)})`,
        }));
        return {
          payload: {
            key,
            line: {
              key,
              type: 'item',
              itemId: item.id,
              name: item.name,
              variantLabel: variant.label,
              description: item.description,
              image: item.image,
              unitPrice: round(variant.price + cleanExtras.reduce((sum, extra) => sum + extra.price, 0)),
              quantity: Math.max(1, Math.min(20, Number(quantity) || 1)),
              selections: [...cleanSelections, ...extraLines],
            },
          },
        };
      },
    },
    addDeal: {
      reducer(state, action) {
        const line = action.payload;
        if (!line) return;
        const existing = state.lines.find((l) => l.key === line.key);
        if (existing) {
          existing.quantity = Math.min(10, existing.quantity + 1);
        } else {
          state.lines.push({ ...line, quantity: 1 });
        }
        state.lines = state.lines.filter((l) => l.type !== 'reward');
      },
      prepare({ dealId, selections = {} }) {
        const deal = dealMap[dealId];
        if (!deal) return { payload: null };
        const expectedCount = deal.steps.reduce((sum, step) => sum + step.count, 0);
        const chosen = [];
        for (const step of deal.steps) {
          const ids = selections[step.key] || [];
          if (!Array.isArray(ids) || ids.length !== step.count) return { payload: null };
          ids.forEach((id, index) => {
            const item = menuItemMap[Number(id)];
            if (!item) return;
            chosen.push({
              key: `${step.key}-${index + 1}`,
              label: step.count > 1 ? `${step.label} ${index + 1}` : step.label,
              value: String(id),
              text: `${item.name} (#${item.id})`,
            });
          });
        }
        if (chosen.length !== expectedCount) return { payload: null };
        const key = `deal|${deal.id}|${chosen.map((s) => `${s.key}:${s.value}`).join('|')}`;
        const dealLabel =
          deal.id === 'offer-14'
            ? 'Offer 14 · Weekend Only'
            : deal.id.startsWith('munch')
              ? `Munch Box Deal · ${deal.number}`
              : `Offer ${deal.number}`;
        return {
          payload: {
            key,
            type: 'deal',
            dealId: deal.id,
            dealLabel,
            name: deal.title,
            description: deal.description,
            image: deal.image,
            unitPrice: deal.price,
            regularPrice: deal.price,
            quantity: 1,
            selections: chosen,
          },
        };
      },
    },
    updateQuantity(state, action) {
      const { key, quantity } = action.payload;
      const line = state.lines.find((l) => l.key === key);
      if (!line) return;
      if (line.type === 'reward') return;
      const next = Number(quantity);
      if (!Number.isFinite(next) || next <= 0) {
        state.lines = state.lines.filter((l) => l.key !== key);
      } else {
        line.quantity = Math.min(line.type === 'deal' ? 10 : 20, Math.floor(next));
      }
      sanitiseReward(state);
    },
    removeLine(state, action) {
      state.lines = state.lines.filter((l) => l.key !== action.payload);
      sanitiseReward(state);
    },
    setReward(state, action) {
      const { rewardId, itemId } = action.payload || {};
      state.lines = state.lines.filter((l) => l.type !== 'reward');
      if (!rewardId) return;
      const reward = rewardMap[rewardId];
      if (!reward) return;
      if (hasDealOf(state.lines)) return;
      if (paidSubtotalOf(state.lines) < reward.threshold) return;
      const line = buildRewardLine(reward, itemId);
      if (line) state.lines.push(line);
    },
    clearCart(state) {
      state.lines = [];
    },
  },
});

export const { addItem, addDeal, updateQuantity, removeLine, setReward, clearCart } = cartSlice.actions;
export default cartSlice.reducer;

// Selectors
export const selectCartLines = (state) => state.cart.lines;

export const selectCartCount = (state) =>
  state.cart.lines.reduce((sum, line) => sum + (line.type === 'reward' ? 0 : line.quantity), 0);

// Total paid quantity of one menu item in the basket (all variants / extras
// combined). Returns a plain number so each menu card only re-renders when its
// own quantity changes.
export const selectItemQuantity = (state, itemId) => {
  let total = 0;
  for (const line of state.cart.lines) {
    if (line.type === 'item' && line.itemId === itemId) total += line.quantity;
  }
  return total;
};

export const selectPaidSubtotal = (state) => round(paidSubtotalOf(state.cart.lines));

export const selectHasDeal = (state) => hasDealOf(state.cart.lines);

export const selectRewardLine = (state) => state.cart.lines.find((line) => line.type === 'reward') || null;

export const selectRewardDiscount = (state) => {
  const line = selectRewardLine(state);
  return line ? round(line.regularPrice) : 0;
};

export const selectGoodsSubtotal = (state) => round(selectPaidSubtotal(state) + selectRewardDiscount(state));

export const selectDiscount = (state) => round(selectRewardDiscount(state));

// Memoised on the cart lines reference so unrelated state updates (checkout, order)
// do not produce a new array and trigger unnecessary re-renders.
export const selectRewardState = createSelector([(state) => state.cart.lines], (lines) => {
  const paid = round(paidSubtotalOf(lines));
  const hasDeal = hasDealOf(lines);
  const active = lines.find((line) => line.type === 'reward') || null;
  return rewards.map((reward) => ({
    ...reward,
    eligible: !hasDeal && paid >= reward.threshold,
    progress: Math.min(100, Math.round((paid / reward.threshold) * 100)),
    remaining: Math.max(0, round(reward.threshold - paid)),
    selected: active?.rewardId === reward.id,
  }));
});
