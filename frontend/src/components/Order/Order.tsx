import type { OrderWithProducts } from "../../types/order";
import { formatDate } from "../../utils/formatDate";
import Card from "../Card/Card";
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
      <Card>
        <h3 className="order__title">{title}</h3>

        <div className="d-flex justify-content-center align-items-center gap-2">
          <span className="order__products-icon d-flex justify-content-center align-items-center">
            ◆
          </span>
          <div>
            <p className="order__products-count">{products.length}</p>
            <p className="order__products-text">Продукта</p>
          </div>
        </div>

        <div className="d-flex justify-content-center align-items-center flex-column">
          <p className="order__date-short">{dates.short}</p>
          <p className="order__date-full">{dates.full}</p>
        </div>

        <div className="d-flex justify-content-center align-items-center flex-column">
          <p className="order__total-usd">{totalUSD} USD</p>
          <p className="order__total-uah">{totalUAH} UAH</p>
        </div>

        <button
          type="button"
          className="order__delete-button d-flex justify-content-center align-items-center"
          aria-label="Удалить"
        >
          ◆
        </button>
      </Card>
    </li>
  );
};

export default Order;
