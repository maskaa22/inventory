import { useSelector } from "react-redux";
import { selectOrdersWithProducts } from "../../redux/orders/selectors";
import "./Orders.css";
import Order from "../Order/Order";

const Orders = () => {
  const orders = useSelector(selectOrdersWithProducts);

  return (
    <section className="orders">
      <div className="orders__header">
        <h2 className="orders__title">Приход</h2>
        <span className="orders__count">{orders.length}</span>
      </div>

      <ul className="orders__list">
        {orders.map((order) => (
          <Order key={order.id} {...order} />
        ))}
      </ul>
    </section>
  );
};

export default Orders;
