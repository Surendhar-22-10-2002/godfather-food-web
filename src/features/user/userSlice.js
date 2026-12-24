import { createSlice } from '@reduxjs/toolkit';

const STORAGE_KEY = 'godfather-user-v1';

const emptyState = {
  profile: null,
  savedDelivery: null,
  orderHistory: [],
};

/**
 * Device-local customer details. There is no account backend yet, so this
 * slice only remembers what the visitor chose to save in this browser (their
 * last checkout details). It never pretends to be a server-side account.
 */
export function loadPersistedUser() {
  if (typeof window === 'undefined') return emptyState;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyState;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return emptyState;

    const rawProfile = parsed.profile && typeof parsed.profile === 'object' ? parsed.profile : null;
    const profile =
      rawProfile && String(rawProfile.fullName || '').trim() && String(rawProfile.phone || '').trim()
        ? {
            fullName: String(rawProfile.fullName).trim().slice(0, 80),
            phone: String(rawProfile.phone).trim().slice(0, 30),
            email: String(rawProfile.email || '').trim().slice(0, 120),
          }
        : null;

    const rawDelivery = parsed.savedDelivery && typeof parsed.savedDelivery === 'object' ? parsed.savedDelivery : null;
    const savedDelivery =
      rawDelivery && String(rawDelivery.addressLine1 || '').trim() && String(rawDelivery.town || '').trim()
        ? {
            orderType: 'delivery',
            areaId: String(rawDelivery.areaId || ''),
            addressLine1: String(rawDelivery.addressLine1).trim().slice(0, 120),
            addressLine2: String(rawDelivery.addressLine2 || '').trim().slice(0, 120),
            town: String(rawDelivery.town).trim().slice(0, 80),
            postcode: String(rawDelivery.postcode || '').trim().toUpperCase().slice(0, 12),
          }
        : null;

    const orderHistory = Array.isArray(parsed.orderHistory) ? parsed.orderHistory.slice(0, 20) : [];

    return { profile, savedDelivery, orderHistory };
  } catch {
    return emptyState;
  }
}

export function savePersistedUser(user) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ profile: user.profile, savedDelivery: user.savedDelivery, orderHistory: user.orderHistory }),
    );
  } catch {
    // Storage can be unavailable in private mode; the account screen still works in memory.
  }
}

const cleanProfile = (profile) =>
  profile && String(profile.fullName || '').trim() && String(profile.phone || '').trim()
    ? {
        fullName: String(profile.fullName).trim().slice(0, 80),
        phone: String(profile.phone).trim().slice(0, 30),
        email: String(profile.email || '').trim().slice(0, 120),
      }
    : null;

const cleanDelivery = (delivery) =>
  delivery && String(delivery.addressLine1 || '').trim() && String(delivery.town || '').trim() && String(delivery.postcode || '').trim()
    ? {
        orderType: 'delivery',
        areaId: String(delivery.areaId || ''),
        addressLine1: String(delivery.addressLine1).trim().slice(0, 120),
        addressLine2: String(delivery.addressLine2 || '').trim().slice(0, 120),
        town: String(delivery.town).trim().slice(0, 80),
        postcode: String(delivery.postcode).trim().toUpperCase().slice(0, 12),
      }
    : null;

const userSlice = createSlice({
  name: 'user',
  initialState: emptyState,
  reducers: {
    saveProfile(state, action) {
      const next = cleanProfile(action.payload);
      if (next) state.profile = next;
    },
    saveDeliveryDetails(state, action) {
      const next = cleanDelivery(action.payload);
      if (next) state.savedDelivery = next;
    },
    saveCheckoutDetails(state, action) {
      const { profile, delivery } = action.payload || {};
      const nextProfile = cleanProfile(profile);
      if (nextProfile) state.profile = nextProfile;
      const nextDelivery = cleanDelivery(delivery);
      if (nextDelivery) state.savedDelivery = nextDelivery;
    },
    clearSavedDetails(state) {
      state.savedDelivery = null;
    },
    clearProfile(state) {
      state.profile = null;
    },
    clearSavedUser() {
      return { ...emptyState };
    },
  },
});

export const { saveProfile, saveDeliveryDetails, saveCheckoutDetails, clearSavedDetails, clearProfile, clearSavedUser } =
  userSlice.actions;

export const selectUserProfile = (state) => state.user.profile;
export const selectSavedDelivery = (state) => state.user.savedDelivery;
export const selectOrderHistory = (state) => state.user.orderHistory;

export default userSlice.reducer;
