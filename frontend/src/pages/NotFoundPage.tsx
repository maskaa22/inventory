import "./Styles.css";

const NotFoundPage = () => {
  return (
    <div className="not-found">
      <h1 className="not-found__code">404</h1>
      <h2 className="not-found__title">Страница не найдена</h2>
      <p className="not-found__text">
        К сожалению, страница, которую вы ищете, не существует.
      </p>
    </div>
  );
};

export default NotFoundPage;
