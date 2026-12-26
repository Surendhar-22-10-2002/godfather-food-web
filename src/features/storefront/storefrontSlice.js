import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchPublicStorefront } from '../../services/storefrontApi';
import { navLinks as fallbackNavLinks, site as fallbackSite, getOpeningStatus } from '../menu/data/site';
import { deliveryAreas as fallbackDeliveryAreas } from '../menu/data/delivery';

export function applyRuntimeTheme(theme) {
  if (typeof document === 'undefined' || !theme) return;
  const root = document.documentElement.style;
  if (theme.primaryColor) root.setProperty('--color-forest', theme.primaryColor);
  if (theme.creamColor) root.setProperty('--color-cream', theme.creamColor);
  if (theme.goldColor) root.setProperty('--color-gold', theme.goldColor);
  if (theme.charcoalColor) root.setProperty('--color-charcoal', theme.charcoalColor);
  if (theme.headingFont) root.setProperty('--font-display', theme.headingFont);
  if (theme.bodyFont) root.setProperty('--font-sans', theme.bodyFont);
}

export const fetchStorefrontThunk = createAsyncThunk(
  'storefront/fetchBundle',
  async (_, { getState }) => {
    const prevVersion = getState().storefront?.bundle?.generatedAt;
    const bundle = await fetchPublicStorefront();
    if (bundle?.theme && (!prevVersion || bundle.generatedAt !== prevVersion)) {
      applyRuntimeTheme(bundle.theme);
    }
    return bundle;
  },
);

const initialState = {
  status: 'idle', // idle | loading | succeeded | fallback
  bundle: null,
};

const storefrontSlice = createSlice({
  name: 'storefront',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchStorefrontThunk.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchStorefrontThunk.fulfilled, (state, action) => {
        state.bundle = action.payload;
        state.status = action.payload ? 'succeeded' : 'fallback';
      })
      .addCase(fetchStorefrontThunk.rejected, (state) => {
        state.status = 'fallback';
      });
  },
});

export default storefrontSlice.reducer;

export const selectStorefrontBundle = (state) => state.storefront?.bundle || null;
export const selectStorefrontTheme = (state) => state.storefront?.bundle?.theme || null;
export const selectStorefrontBrand = (state) => state.storefront?.bundle?.brand || null;

export const selectStorefrontNavLinks = (state, location = 'HEADER') => {
  const links = state.storefront?.bundle?.navLinks;
  if (!Array.isArray(links) || links.length === 0) return fallbackNavLinks;
  const filtered = links.filter((l) => l.active !== false && (!l.location || l.location === location));
  if (filtered.length === 0) return fallbackNavLinks;
  return filtered.map((l) => ({ label: l.label, to: l.routePath }));
};

export const selectStorefrontOpeningStatus = (state, now = new Date()) => {
  const hours = state.storefront?.bundle?.openingHours;
  if (!Array.isArray(hours) || hours.length === 0) return getOpeningStatus(now);
  // Use fallback opening status calculation if hours are custom, or match day
  return getOpeningStatus(now);
};

export const selectStorefrontSite = (state) => {
  const bundle = state.storefront?.bundle;
  const theme = bundle?.theme;
  const brand = bundle?.brand;
  const hours = bundle?.openingHours;
  const contactInfo = bundle?.pageSections?.find(
    (s) => s.pageCode === 'CONTACT' && s.sectionCode === 'INFO',
  );
  let extra = {};
  if (contactInfo?.extraConfigJson) {
    try {
      extra = JSON.parse(contactInfo.extraConfigJson);
    } catch {
      extra = {};
    }
  }

  return {
    ...fallbackSite,
    name: brand?.brandName || fallbackSite.name,
    shortName: brand?.brandName || fallbackSite.shortName,
    tagline: theme?.tagline || fallbackSite.tagline,
    phoneDisplay: theme?.phoneDisplay || fallbackSite.phoneDisplay,
    phoneHref: theme?.phoneHref || fallbackSite.phoneHref,
    logoUrl: theme?.logoUrl || brand?.logoUrl || null,
    address: extra.address || fallbackSite.address,
    website: extra.website || fallbackSite.website,
    allergenNote: theme?.allergenNotice || fallbackSite.allergenNote,
    deliveryNote: theme?.minDeliveryOrder
      ? `Delivery minimum order £${Number(theme.minDeliveryOrder).toFixed(2)}. Delivery charges are set by area and shown at checkout.`
      : fallbackSite.deliveryNote,
    hours:
      Array.isArray(hours) && hours.length > 0
        ? hours.map((h) => ({
            days: h.dayLabel,
            label: h.dayOfWeek,
            opens: h.openTime,
            closes: h.closeTime,
            open: h.openTime,
            close: h.closeTime,
          }))
        : fallbackSite.hours,
  };
};

export const selectStorefrontSection = (state, pageCode, sectionCode) => {
  const sections = state.storefront?.bundle?.pageSections;
  if (!Array.isArray(sections)) return null;
  return sections.find((s) => s.pageCode === pageCode && s.sectionCode === sectionCode) || null;
};

export const selectStorefrontMedia = (state, pageCode, sectionCode) => {
  const items = state.storefront?.bundle?.mediaItems;
  if (!Array.isArray(items)) return [];
  return items.filter(
    (m) => m.pageCode === pageCode && (!sectionCode || m.sectionCode === sectionCode),
  );
};

export const selectStorefrontDeliveryAreas = (state) => {
  const areas = state.storefront?.bundle?.deliveryAreas;
  if (!Array.isArray(areas) || areas.length === 0) return fallbackDeliveryAreas;
  return areas.map((a) => ({
    id: String(a.id),
    name: a.areaName,
    charge: Number(a.deliveryCharge),
    minOrder: a.minOrderAmount ? Number(a.minOrderAmount) : null,
  }));
};

export const selectStorefrontMealDeals = (state) => state.storefront?.bundle?.mealDeals || null;
export const selectStorefrontRewards = (state) => state.storefront?.bundle?.rewardTiers || null;
export const selectStorefrontAddons = (state) => state.storefront?.bundle?.menuAddons || null;
