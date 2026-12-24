import { create } from 'zustand';

/**
 * Temporary UI state only (never duplicated Redux data such as cart lines,
 * checkout choices or account details).
 * - Mobile navigation drawer, cart drawer and quick-view sheet visibility
 * - Delivery area picker sheet visibility
 * - The transient "item added" confirmation bar
 */
export const useUIStore = create((set) => ({
  isCartOpen: false,
  isMobileMenuOpen: false,
  isAreaPickerOpen: false,
  quickViewItemId: null,
  addedNotice: null,
  noticeSeq: 0,
  // Incremented when a flying dish lands in the header basket so the bag icon
  // can bounce/glow without coupling the animation helper to React state.
  cartArrivalSeq: 0,
  pulseCart: () => set((state) => ({ cartArrivalSeq: state.cartArrivalSeq + 1 })),

  openCart: () => set({ isCartOpen: true, isMobileMenuOpen: false, isAreaPickerOpen: false, addedNotice: null }),
  closeCart: () => set({ isCartOpen: false }),
  toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen, isMobileMenuOpen: false, isAreaPickerOpen: false })),

  openMobileMenu: () => set({ isMobileMenuOpen: true, isCartOpen: false, isAreaPickerOpen: false, addedNotice: null }),
  closeMobileMenu: () => set({ isMobileMenuOpen: false }),
  toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),

  openAreaPicker: () => set({ isAreaPickerOpen: true, isMobileMenuOpen: false }),
  closeAreaPicker: () => set({ isAreaPickerOpen: false }),

  openQuickView: (itemId) => set({ quickViewItemId: itemId, addedNotice: null }),
  closeQuickView: () => set({ quickViewItemId: null }),

  notifyAdded: (item) =>
    set((state) => ({
      noticeSeq: state.noticeSeq + 1,
      addedNotice: {
        id: state.noticeSeq + 1,
        name: item?.name || '',
        quantity: Math.max(1, Number(item?.quantity) || 1),
      },
    })),
  dismissAdded: (id) =>
    set((state) => (id === undefined || state.addedNotice?.id === id ? { addedNotice: null } : {})),
}));
