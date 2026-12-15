import { useTranslation } from "react-i18next";
import "./Styles.css";

const NotFoundPage = () => {
  const { t } = useTranslation();

  return (
    <div className="not-found">
      <h1 className="not-found__code">404</h1>
      <h2 className="not-found__title">{t("notFound.title")}</h2>
      <p className="not-found__text">{t("notFound.text")}</p>
    </div>
  );
};

export default NotFoundPage;
