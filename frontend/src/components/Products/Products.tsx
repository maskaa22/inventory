import { useDispatch, useSelector } from "react-redux";
import { selectProducts } from "../../redux/products/selectors";
import "./Products.css";
import Product from "../Product/Product";
import { useEffect, useState } from "react";
import type { AppDispatch, RootState } from "../../redux/store";
import { fetchProducts } from "../../redux/products/operations";
import Loader from "../Loader/Loader";
import { useTranslation } from "react-i18next";

const Products = () => {
  const products = useSelector(selectProducts);

  const [selectedType, setSelectedType] = useState("");
  const dispatch = useDispatch<AppDispatch>();

  const { t } = useTranslation();

  const { isLoaded, loadedType, loading } = useSelector(
    (state: RootState) => state.products,
  );

  useEffect(() => {
    if (!isLoaded || loadedType !== selectedType) {
      dispatch(fetchProducts(selectedType));
    }
  }, [dispatch, selectedType]);

  return (
    <section className="products container">
      <div className="products__header d-flex align-items-start gap-3">
        <div className="products__header-title d-flex align-items-center">
          <h2 className="products__title">{t("productsLanguage.title")} / </h2>
          <span className="products__count">{products.length}</span>
        </div>

        <div className="products__filter  d-flex align-items-end gap-1">
          <label htmlFor="productType" className="products__filter-label">
            Тип:
          </label>

          <select
            id="productType"
            className="products__filter-select form-select"
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
          >
            <option value="">All types</option>
            <option value="Laptop">Laptop</option>
            <option value="Phone">Phone</option>
            <option value="Tablet">Tablet</option>
          </select>
        </div>
      </div>

      <div className="products__content">
        {loading ? (
          <Loader />
        ) : (
          <ul className="products__list list-unstyled d-flex flex-column gap-3">
            {products.map((product) => (
              <li key={product.id}>
                <Product product={product} variant="default" />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
};

export default Products;
