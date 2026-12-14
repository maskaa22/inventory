import { useSelector } from "react-redux";
import type { Product } from "../../types/product";
import { formatDate } from "../../utils/formatDate";
import "./Product.css";
import { selectOrders } from "../../redux/orders/selectors";
import Card from "../Card/Card";

const Product = ({
  guarantee_start,
  guarantee_end,
  order_id,
  status,
  isNew,
  serialNumber,
  photo,
  price,
  title,
}: Product) => {
  const orders = useSelector(selectOrders);
  const order = orders.find((item) => item.id === order_id);

  return (
    <Card>
      <span className="product__icon d-flex justify-content-center align-items-center">
        ◆
      </span>

      <div className="product__image">
        <img src={photo} alt={title} />
      </div>

      <div className="">
        <h3 className="product__title">{title}</h3>

        <p className="product__serial-number">SN-{serialNumber}</p>
      </div>

      <p className="product__status">
        {status === "available" ? "Свободен" : "В ремонте"}
      </p>

      <div className="product__guarantee-dates d-flex justify-content-center align-items-center flex-column">
        <p>
          <span>с</span> {formatDate(guarantee_start, true).full}
        </p>
        <p>
          <span>по</span> {formatDate(guarantee_end, true).full}
        </p>
      </div>

      <p className="product__isNew">{isNew}</p>

      <div className="product__price d-flex justify-content-center align-items-center flex-column">
        <p className="product__total-usd">
          {price.find((item) => item.symbol === "USD")?.value ?? 0} USD
        </p>
        <p className="product__total-uah">
          {price.find((item) => item.symbol === "UAH")?.value ?? 0} UAH
        </p>
      </div>

      <p className="product__order">{order?.title}</p>

      <div className="order__date d-flex justify-content-center align-items-center flex-column">
        <p className="order__date-short">
          {order && formatDate(order.date, true).short}
        </p>
        <p className="order__date-full">
          {order && formatDate(order.date, true).full}
        </p>
      </div>

      <button
        type="button"
        className="product__delete-button d-flex justify-content-center align-items-center"
        aria-label="Удалить"
      >
        ◆
      </button>
    </Card>
  );
};

export default Product;
