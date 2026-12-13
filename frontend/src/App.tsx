import { useEffect } from "react";

import "./App.css";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "./redux/store";
import { fetchOrders } from "./redux/orders/operations";
import { fetchProducts } from "./redux/products/operations";
import Layout from "./layout/Layout";
import { Navigate, Route, Routes } from "react-router-dom";
import OrdersPage from "./pages/OrdersPage";
import ProductsPage from "./pages/ProductsPage";
import LoginPage from "./pages/LoginPage";
import { getMe } from "./redux/auth/operations";

const App = () => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    dispatch(getMe());
    dispatch(fetchOrders());
    dispatch(fetchProducts());
  }, [dispatch]);
  
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route path="/" element={<Layout />}>
        {/* <Route index element={<Navigate to="/orders" replace />} /> */}
        <Route path="orders" element={<OrdersPage />} />
        <Route path="products" element={<ProductsPage />} />
      </Route>
    </Routes>
  );
};

export default App;
