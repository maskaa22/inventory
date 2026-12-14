import type { Product } from "../../types/product";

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
      className="modal d-block bg-dark bg-opacity-50"
      tabIndex={-1}
      onClick={onClose}
    >
      <div
        className="modal-dialog modal-dialog-centered"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-content border-0 shadow rounded-3">
          <div className="modal-header border-0 pb-0">
            <h5 className="modal-title fw-semibold">Видалити продукт?</h5>

            <button
              type="button"
              className="btn-close"
              aria-label="Close"
              onClick={onClose}
            />
          </div>

          <div className="modal-body">
            <div className="d-flex align-items-center gap-3 mb-4 p-3 bg-light rounded-3">
              <img
                src={product.photo}
                alt={product.title}
                className="rounded"
                style={{
                  width: "72px",
                  height: "72px",
                  objectFit: "contain",
                }}
              />

              <div>
                <h6 className="mb-1 fw-semibold">{product.title}</h6>
                <span className="text-secondary small">
                  SN-{product.serialNumber}
                </span>
              </div>
            </div>

            <p className="mb-0 text-secondary">
              Ви впевнені, що хочете видалити цей продукт? Цю дію неможливо буде
              скасувати.
            </p>
          </div>

          <div className="modal-footer border-0 pt-0">
            <button
              type="button"
              className="btn btn-light px-4"
              onClick={onClose}
            >
              Скасувати
            </button>

            <button
              type="button"
              className="btn btn-danger px-4"
              onClick={onConfirm}
            >
              Видалити
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteProductModal;
