import type { OrderWithProducts } from "../../types/order";
import { formatDate } from "../../utils/formatDate";
import "./Order.css";

const Order = ({ title, date, products }: OrderWithProducts) => {
  const dates = formatDate(date);

  const totalUSD = products.reduce(
    (sum, product) =>
      sum + (product.price.find((price) => price.symbol === "USD")?.value ?? 0),
    0,
  );

  const totalUAH = products.reduce(
    (sum, product) =>
      sum + (product.price.find((price) => price.symbol === "UAH")?.value ?? 0),
    0,
  );

  return (
    <li className="order">
      <h3 className="order__title">{title}</h3>
      <p className="order__products-count">
        Количество продуктов: {products.length}
      </p>
      <p className="order__date">{dates.short}</p>

      <p className="order__date-full">{dates.full}</p>

      <p className="order__total">
        {totalUSD} USD / {totalUAH} UAH
      </p>
    </li>
  );
};

export default Order;
