import { createSlice } from "@reduxjs/toolkit";
import { initialOrdersState, ORDERS } from "../../constants";
import { deleteOrder, fetchOrderProducts, fetchOrders } from "./operations";
import { deleteProduct } from "../products/operations";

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
      })
      .addCase(fetchOrderProducts.pending, (state) => {
        state.orderProductsLoading = true;
        state.error = null;
      })
      .addCase(fetchOrderProducts.fulfilled, (state, action) => {
        state.orderProductsLoading = false;
        state.orderProducts[action.meta.arg] = action.payload;
      })
      .addCase(fetchOrderProducts.rejected, (state, action) => {
        state.orderProductsLoading = false;
        state.error = action.payload as string;
      })
      .addCase(deleteOrder.pending, (state) => {
        state.error = null;
      })
      .addCase(deleteOrder.fulfilled, (state, action) => {
        const deletedOrderId = action.payload;

        state.items = state.items.filter(
          (order) => order.id !== deletedOrderId,
        );

        delete state.orderProducts[deletedOrderId];
      })
      .addCase(deleteOrder.rejected, (state, action) => {
        state.error = action.payload as string;
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        const deletedProductId = action.payload;

        Object.entries(state.orderProducts).forEach(([orderId, products]) => {
          if (products) {
            const updatedProducts = products.filter(
              (product) => product.id !== deletedProductId,
            );

            state.orderProducts[Number(orderId)] = updatedProducts;

            const order = state.items.find(
              (item) => item.id === Number(orderId),
            );

            if (order) {
              order.productsCount = updatedProducts.length;
            }
          }
        });
      });
  },
});

export default ordersSlice.reducer;
