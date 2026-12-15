import { createSlice } from "@reduxjs/toolkit";
import { initialProductsState, PRODUCTS } from "../../constants";
import { deleteProduct, fetchProducts } from "./operations";
import { deleteOrder } from "../orders/operations";

const productsSlice = createSlice({
  name: `${PRODUCTS}`,
  initialState: initialProductsState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.isLoaded = true;
        state.loadedType = action.meta.arg;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(deleteProduct.pending, (state) => {
        state.error = null;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.items = state.items.filter(
          (product) => product.id !== action.payload,
        );
      })
      .addCase(deleteProduct.rejected, (state, action) => {
        state.error = action.payload as string;
      })
      .addCase(deleteOrder.fulfilled, (state, action) => {
        const deletedOrderId = action.payload;

        state.items = state.items.filter(
          (product) => product.order_id !== deletedOrderId,
        );
      });
  },
});

export default productsSlice.reducer;
