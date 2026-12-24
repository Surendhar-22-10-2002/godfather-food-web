import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { submitOrder } from '../payment/paymentService';

export const submitOrderThunk = createAsyncThunk('order/submit', async (payload, { rejectWithValue }) => {
  try {
    return await submitOrder(payload);
  } catch (error) {
    return rejectWithValue(error?.message || 'Your order has not been confirmed. Please call us on 01377 272 632.');
  }
});

const initialState = {
  status: 'idle', // idle | submitting | redirecting | confirmed | error
  order: null,
  submitted: null,
  redirectUrl: null,
  error: null,
};

const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    resetOrder() {
      return initialState;
    },
    clearOrderError(state) {
      state.error = null;
      if (state.status === 'error') state.status = 'idle';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitOrderThunk.pending, (state) => {
        state.status = 'submitting';
        state.error = null;
      })
      .addCase(submitOrderThunk.fulfilled, (state, action) => {
        if (action.payload?.redirecting) {
          state.status = 'redirecting';
          state.order = null;
          state.redirectUrl = action.payload.checkoutUrl || null;
          state.error = null;
          return;
        }
        state.status = 'confirmed';
        state.order = action.payload;
        state.submitted = action.meta.arg;
        state.redirectUrl = null;
        state.error = null;
      })
      .addCase(submitOrderThunk.rejected, (state, action) => {
        state.status = 'error';
        state.error = action.payload || action.error?.message || 'Your order has not been confirmed.';
      });
  },
});

export const { resetOrder, clearOrderError } = orderSlice.actions;
export default orderSlice.reducer;
