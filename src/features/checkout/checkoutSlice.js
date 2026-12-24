import { createSlice } from '@reduxjs/toolkit';
import { deliveryAreaMap } from '../menu/data/delivery';

export const initialCheckoutState = {
  orderType: 'delivery',
  areaId: 'driffield',
  // True once the visitor has explicitly chosen a delivery area (via the area
  // picker or by confirming the delivery step at checkout). The app shell only
  // shows a named area after it has been chosen — it never guesses a location.
  areaChosen: false,
  paymentMethod: 'card',
  customer: null,
};

const initialState = initialCheckoutState;

const checkoutSlice = createSlice({
  name: 'checkout',
  initialState,
  reducers: {
    setOrderType(state, action) {
      state.orderType = action.payload === 'collection' ? 'collection' : 'delivery';
    },
    setAreaId(state, action) {
      if (!deliveryAreaMap[action.payload]) return;
      state.areaId = action.payload;
      state.areaChosen = true;
    },
    setPaymentMethod(state, action) {
      state.paymentMethod = action.payload === 'cash' ? 'cash' : 'card';
    },
    setCustomer(state, action) {
      state.customer = action.payload;
    },
    resetCheckout() {
      return initialState;
    },
  },
});

export const { setOrderType, setAreaId, setPaymentMethod, setCustomer, resetCheckout } = checkoutSlice.actions;
export default checkoutSlice.reducer;
