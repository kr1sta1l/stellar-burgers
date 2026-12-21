import { getOrderByNumberApi } from '@api';
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import type { TOrder } from '@utils-types';

type TOrderDetailsState = {
  order: TOrder | null;
  requestedNumber: number | null;
  isLoading: boolean;
  error: string | null;
};

const initialState: TOrderDetailsState = {
  order: null,
  requestedNumber: null,
  isLoading: false,
  error: null,
};

export const fetchOrderByNumber = createAsyncThunk(
  'orderDetails/fetchByNumber',
  async (orderNumber: number) => {
    const { orders } = await getOrderByNumberApi(orderNumber);
    return orders.length ? orders[0] : null;
  }
);

const orderDetailsSlice = createSlice({
  name: 'orderDetails',
  initialState,
  reducers: {},
  extraReducers: (builder): void => {
    builder
      .addCase(fetchOrderByNumber.pending, (state, action) => {
        state.requestedNumber = action.meta.arg;
        state.order = null;
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchOrderByNumber.fulfilled, (state, action) => {
        state.isLoading = false;
        state.order = action.payload;
      })
      .addCase(fetchOrderByNumber.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message ?? null;
      });
  },
});

export const orderDetailsReducer = orderDetailsSlice.reducer;
