import { useNavigate } from "react-router-dom";
import type { OrderDetailsProps } from "../../types/order";
import "./OrderDetails.css";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../redux/store";
import { useEffect } from "react";
import { fetchOrderProducts } from "../../redux/orders/operations";
import Product from "../Product/Product";
import { useTranslation } from "react-i18next";

const OrderDetails = ({ order }: OrderDetailsProps) => {
  const navigate = useNavigate();

  const dispatch = useDispatch<AppDispatch>();

  const { t } = useTranslation();

  const orderProducts = useSelector(
    (state: RootState) => state.orders.orderProducts[order.id],
  );

  const orderProductsLoading = useSelector(
    (state: RootState) => state.orders.orderProductsLoading,
  );

  useEffect(() => {
    if (!orderProducts) {
      dispatch(fetchOrderProducts(order.id));
    }
  }, [dispatch, order.id]);

  return (
    <div className="order-details">
      <div className="order-details__header">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3 className="order-details__title">{order.title}</h3>

          <button
            type="button"
            className="d-flex align-items-center justify-content-center order-details__close-btn"
            onClick={() => navigate("/orders")}
            aria-label="Close order details"
          >
            ×
          </button>
        </div>

        <button className="d-flex align-items-center gap-1 order-details__add-btn">
          <span>+</span>
          {t("orderDetails.title")}
        </button>
      </div>

      <ul className="order-details__products">
        {orderProductsLoading ? (
          <p>Loading products...</p>
        ) : (
          (orderProducts ?? []).map((product) => (
            <li key={product.id}>
              <Product product={product} variant="compact" />
            </li>
          ))
        )}
      </ul>
    </div>
  );
};
export default OrderDetails;
