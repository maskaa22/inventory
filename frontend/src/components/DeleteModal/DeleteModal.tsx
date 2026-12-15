import { useTranslation } from "react-i18next";
import "./DeleteModal.css";

interface DeleteModalProps {
  item: {
    id: number;
    title: string;
    photo?: string;
    serialNumber?: number;
  };
  onClose: () => void;
  onConfirm: () => void;
}

const DeleteModal = ({ item, onClose, onConfirm }: DeleteModalProps) => {
  const { t } = useTranslation();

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
              {t("modal.title")}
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
              <span
                className="delete-product-modal__status"
                aria-hidden="true"
              />
              {item.photo && (
                <img
                  src={item.photo}
                  alt={item.title}
                  className="delete-product-modal__image"
                />
              )}

              <div className="delete-product-modal__info">
                <h6 className="delete-product-modal__product-title mb-1">
                  {item.title}
                </h6>
                <span className="delete-product-modal__serial">
                  SN-
                  {item.serialNumber !== undefined
                    ? `SN-${item.serialNumber}`
                    : `ID: ${item.id}`}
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
              {t("modal.buttonNo")}
            </button>

            <button
              type="button"
              className="delete-product-modal__confirm d-flex align-items-center justify-content-center gap-2"
              onClick={onConfirm}
            >
              <span aria-hidden="true">🗑</span>
              {t("modal.buttonYes")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
