import { useDispatch, useSelector } from "react-redux";
import type { ProductProps } from "../../types/product";
import { formatDate } from "../../utils/formatDate";
import "./Product.css";
import { selectOrders } from "../../redux/orders/selectors";
import Card from "../Card/Card";
import { useState } from "react";
import type { AppDispatch } from "../../redux/store";
import { deleteProduct, fetchProducts } from "../../redux/products/operations";
import { fetchOrderProducts, fetchOrders } from "../../redux/orders/operations";
import DeleteModal from "../DeleteModal/DeleteModal";
import { useTranslation } from "react-i18next";

const Product = ({ product, variant = "default" }: ProductProps) => {
  const orders = useSelector(selectOrders);

  const { t } = useTranslation();

  const isFull =
    variant === "default" &&
    "order_id" in product &&
    "guarantee_start" in product &&
    "guarantee_end" in product &&
    "price" in product;
  const order = isFull
    ? orders.find((item) => item.id === product.order_id)
    : undefined;

  const dispatch = useDispatch<AppDispatch>();

  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  return (
    <>
      <Card
        className={
          variant === "compact" ? "product-card--compact" : "product-card--full"
        }
      >
        <span
          className={`product__icon d-flex justify-content-center align-items-center ${
            product.status === "available"
              ? "product__icon--available"
              : "product__icon--repair"
          }`}
        >
          <span aria-hidden="true" />
        </span>

        <div className="product__image">
          <img src={product.photo} alt={product.title} />
        </div>

        <div className="product__info">
          <h3 className="product__title">{product.title}</h3>

          <p className="product__serial-number">SN-{product.serialNumber}</p>
        </div>

        <p
          className={`product__status ${
            product.status === "available"
              ? "product__status--available"
              : "product__status--repair"
          }`}
        >
          {product.status === "available"
            ? t("productLanguage.status.available")
            : t("productLanguage.status.repair")}
        </p>

        {isFull && (
          <>
            <div className="product__guarantee-dates d-flex justify-content-center align-items-center flex-column">
              <p>
                <span>с</span> {formatDate(product.guarantee_start, true).full}
              </p>
              <p>
                <span>по</span> {formatDate(product.guarantee_end, true).full}
              </p>
            </div>

            <p
              className={`product__isNew ${
                product.isNew === 1
                  ? "product__isNew--new"
                  : "product__isNew--used"
              }`}
            >
              {product.isNew === 1
                ? t("productLanguage.condition.new")
                : t("productLanguage.condition.used")}
            </p>

            <div className="product__price d-flex justify-content-center align-items-center flex-column">
              <p className="product__total-usd">
                {product.price.find((item) => item.symbol === "USD")?.value ??
                  0}{" "}
                USD
              </p>
              <p className="product__total-uah">
                {product.price.find((item) => item.symbol === "UAH")?.value ??
                  0}{" "}
                UAH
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
          </>
        )}

        <button
          type="button"
          className="product__delete-button d-flex justify-content-center align-items-center"
          aria-label="Удалить"
          onClick={() => setIsDeleteModalOpen(true)}
        >
          <img src="/delete.svg" alt="Inventory" />
        </button>
      </Card>
      {isDeleteModalOpen && (
        <DeleteModal
          item={{
            id: product.id,
            title: product.title,
            photo: product.photo,
            serialNumber: product.serialNumber,
          }}
          onClose={() => setIsDeleteModalOpen(false)}
          onConfirm={async () => {
            setIsDeleteModalOpen(false);
            await dispatch(deleteProduct(product.id)).unwrap();
            dispatch(fetchOrders());
            dispatch(fetchProducts(""));

            if ("order_id" in product) {
              dispatch(fetchOrderProducts(product.order_id));
            }
          }}
        />
      )}
    </>
  );
};

export default Product;
