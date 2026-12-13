import { useSelector } from "react-redux";
import { selectProducts } from "../../redux/products/selectors";
import "./Products.css";
import Product from "../Product/Product";

const Products = () => {
  const products = useSelector(selectProducts);

  return (
    <section className="products container">
      <div className="products__header d-flex align-items-center">
        <h2 className="products__title">Продукты / </h2>
        <span className="products__count">{products.length}</span>
      </div>

      <ul className="products__list list-unstyled d-flex flex-column gap-3">
        {products.map((product) => (
          <li key={product.id}>
            <Product {...product} />
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Products;
