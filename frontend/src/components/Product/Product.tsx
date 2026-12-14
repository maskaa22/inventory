import { useSelector } from "react-redux";
import type { Product as ProductType } from "../../types/product";
import { formatDate } from "../../utils/formatDate";
import "./Product.css";
import { selectOrders } from "../../redux/orders/selectors";
import Card from "../Card/Card";

const Product = ({
  guarantee_start,
  guarantee_end,
  order_id,
  photo,
  price,
  title,
  type,
}: ProductType) => {
  const orders = useSelector(selectOrders);
  const orderTitle = orders.find((item) => item.id === order_id)?.title;

  return (
    <Card>
      <span className="product__icon d-flex justify-content-center align-items-center">
        ◆
      </span>

      <div className="product__image">
        <img src={photo} alt={title} />
      </div>

      <h3 className="product__title">{title}</h3>
      <p className="product__type">{type}</p>

      <div className="product__guarantee-dates d-flex justify-content-center align-items-center flex-column">
        <p>
          <span>с</span> {formatDate(guarantee_start, true).full}
        </p>
        <p>
          <span>по</span> {formatDate(guarantee_end, true).full}
        </p>
      </div>

      <div className="product__price d-flex justify-content-center align-items-center flex-column">
        <p className="product__total-usd">
          {price.find((item) => item.symbol === "USD")?.value ?? 0} USD
        </p>
        <p className="product__total-uah">
          {price.find((item) => item.symbol === "UAH")?.value ?? 0} UAH
        </p>
      </div>

      <p className="product__order">{orderTitle ?? "—"}</p>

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
