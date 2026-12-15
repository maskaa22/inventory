import { useNavigate, useParams } from "react-router-dom";
import type { Order as OrderType } from "../../types/order";
import { formatDate } from "../../utils/formatDate";
import Card from "../Card/Card";
import "./Order.css";
import DeleteModal from "../DeleteModal/DeleteModal";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../../redux/store";
import { useState } from "react";
import { deleteOrder } from "../../redux/orders/operations";
import { useTranslation } from "react-i18next";

const Order = ({
  id,
  title,
  date,
  productsCount,
  totalUSD,
  totalUAH,
}: OrderType) => {
  const navigate = useNavigate();
  const { orderId } = useParams();
  const isSelected = Number(orderId) === id;

    const { t } = useTranslation();

  const dispatch = useDispatch<AppDispatch>();
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const dates = formatDate(date);

  return (
    <>
      <Card className="order-card" onClick={() => navigate(`/orders/${id}`)}>
        <h3 className="order__title">{title}</h3>

        <div className="order__products d-flex justify-content-center align-items-center gap-2">
          <span className="order__products-icon d-flex justify-content-center align-items-center">
            <img src="/menu.svg" alt="Inventory" />
          </span>
          <div>
            <p className="order__products-count">{productsCount}</p>
            <p className="order__products-text">{t("orderLanguage.title")}</p>
          </div>
        </div>

        <div className="order__date d-flex justify-content-center align-items-center flex-column">
          <p className="order__date-short">{dates.short}</p>
          <p className="order__date-full">{dates.full}</p>
        </div>

        <div className="order__total d-flex justify-content-center align-items-end flex-column">
          <p className="order__total-usd">{totalUSD} USD</p>
          <p className="order__total-uah">{totalUAH} UAH</p>
        </div>

        <button
          type="button"
          className={`order__delete-button d-flex justify-content-center align-items-center ${
            isSelected ? "order__delete-button--selected" : ""
          }`}
          aria-label={isSelected ? "Selected order" : "Show products"}
          onClick={(e) => {
            e.stopPropagation();

            if (!isSelected) {
              setIsDeleteModalOpen(true);
            }
          }}
        >
          {isSelected ? (
            <span className="order__selected-arrow" aria-hidden="true">
              ›
            </span>
          ) : (
            <img src="/delete.svg" alt="Inventory" />
          )}
        </button>
      </Card>

      {isDeleteModalOpen && (
        <DeleteModal
          item={{ id, title }}
          onClose={() => setIsDeleteModalOpen(false)}
          onConfirm={() => {
            dispatch(deleteOrder(id));
            setIsDeleteModalOpen(false);
          }}
        />
      )}
    </>
  );
};

export default Order;
