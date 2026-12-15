import { useSelector } from "react-redux";
import "./Orders.css";
import Order from "../Order/Order";
import type { RootState } from "../../redux/store";

import { useParams } from "react-router-dom";
import OrderDetails from "../OrderDetails/OrderDetails";
import Loader from "../Loader/Loader";
import { useTranslation } from "react-i18next";

const Orders = () => {
  const { items: orders, loading } = useSelector(
    (state: RootState) => state.orders,
  );

  const { t } = useTranslation();

  const { orderId } = useParams();

  const selectedOrder = orders.find((order) => order.id === Number(orderId));

  return (
    <section className="orders container">
      <div className="orders__header d-flex align-items-center gap-3">
        <p className="orders__header-icon d-flex justify-content-center align-items-center">
          <span className="d-flex justify-content-center align-items-center">
            +
          </span>
        </p>
        <div className="orders__header-text d-flex align-items-center">
          <h2 className="orders__title">{t("ordersLanguage.title")} /</h2>
          <span className="orders__count">{orders.length}</span>
        </div>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <div
          className={`orders__content ${
            selectedOrder ? "orders__content--selected" : ""
          }`}
        >
          <ul className="orders__list d-flex flex-column gap-3">
            {orders.map((order) => (
              <li key={order.id}>
                <Order key={order.id} {...order} />
              </li>
            ))}
          </ul>

          {selectedOrder && (
            <div className="orders__details">
              {selectedOrder && <OrderDetails order={selectedOrder} />}
            </div>
          )}
        </div>
      )}
    </section>
  );
};

export default Orders;
