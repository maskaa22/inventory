import { useDispatch, useSelector } from "react-redux";
import { selectOrdersWithProducts } from "../../redux/orders/selectors";
import "./Orders.css";
import Order from "../Order/Order";
import type { AppDispatch, RootState } from "../../redux/store";
import { useEffect } from "react";
import { fetchOrders } from "../../redux/orders/operations";

const Orders = () => {
  const orders = useSelector(selectOrdersWithProducts);

  const dispatch = useDispatch<AppDispatch>();

  const { isLoaded } = useSelector((state: RootState) => state.orders);

  useEffect(() => {
    if (!isLoaded) {
      dispatch(fetchOrders());
    }
  }, [dispatch]);

  return (
    <section className="orders container">
      <div className="orders__header d-flex align-items-center gap-3">
        <p className="orders__header-icon d-flex justify-content-center align-items-center">
          <span className="d-flex justify-content-center align-items-center">
            +
          </span>
        </p>
        <div className="orders__header-text d-flex align-items-center">
          <h2 className="orders__title">Приходы /</h2>
          <span className="orders__count">{orders.length}</span>
        </div>
      </div>

      <ul className="orders__list d-flex flex-column gap-3">
        {orders.map((order) => (
          <li key={order.id}>
            <Order key={order.id} {...order} />
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Orders;
