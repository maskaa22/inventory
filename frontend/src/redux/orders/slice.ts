import { createSlice } from "@reduxjs/toolkit";
import { initialOrdersState, ORDERS } from "../../constants";
import { fetchOrders } from "./operations";

const ordersSlice = createSlice({
  name: `${ORDERS}`,
  initialState: initialOrdersState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.isLoaded = true;
      })
      .addCase(fetchOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.isLoaded = false;
      });
  },
});

export default ordersSlice.reducer;
