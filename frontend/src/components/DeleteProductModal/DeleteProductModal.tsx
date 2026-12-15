import type { Product } from "../../types/product";
import "./DeleteProductModal.css";

interface DeleteProductModalProps {
  product: Pick<Product, "id" | "title" | "photo" | "serialNumber">;
  onClose: () => void;
  onConfirm: () => void;
}

const DeleteProductModal = ({
  product,
  onClose,
  onConfirm,
}: DeleteProductModalProps) => {
  return (
    <div
      className="modal delete-product-modal d-block"
      tabIndex={-1}
      onClick={onClose}
    >
      <div
        className="modal-dialog delete-product-modal__dialog modal-dialog-centered"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content delete-product-modal__content border-0 shadow">
          <div className="delete-product-modal__header d-flex align-items-center">
            <h5 className="delete-product-modal__title mb-0">
              Вы уверены, что хотите удалить этот приход?
            </h5>
            <button
              type="button"
              className="delete-product-modal__close d-flex align-items-center justify-content-center"
              aria-label="Close"
              onClick={onClose}
            >
              ×
            </button>
          </div>

          <div className="delete-product-modal__body">
            <div className="delete-product-modal__product d-flex align-items-center gap-3">
              <span className="delete-product-modal__status" aria-hidden="true" />
              <img
                src={product.photo}
                alt={product.title}
                className="delete-product-modal__image"
              />

              <div className="delete-product-modal__info">
                <h6 className="delete-product-modal__product-title mb-1">
                  {product.title}
                </h6>
                <span className="delete-product-modal__serial">
                  SN-{product.serialNumber}
                </span>
              </div>
            </div>
          </div>

          <div className="delete-product-modal__footer d-flex align-items-center justify-content-end gap-3">
            <button
              type="button"
              className="delete-product-modal__cancel"
              onClick={onClose}
            >
              ОТМЕНИТЬ
            </button>

            <button
              type="button"
              className="delete-product-modal__confirm d-flex align-items-center justify-content-center gap-2"
              onClick={onConfirm}
            >
              <span aria-hidden="true">🗑</span>
              УДАЛИТЬ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteProductModal;
