import { useProducts } from "../../context/ProductContext";
// import ProductItem from "../ProductItem/ProductItem";
import PropularProduct from '../ProductItem/PopularProduct'
import "./Popular.css";

const Popular = () => {
  const { popularProducts, loading } = useProducts();

  if (loading) return null;

  return (
    <section className="popular">
      <div className="popular-header">
        <h2>Popular Products</h2>
        <p>Most loved items by our customers</p>
      </div>

      <div className="popular-grid">
        {popularProducts.map((item) => (
          <PropularProduct
            key={item._id}
            image={item.image}
            name={item.name}
            price={item.price}
            description={item.description}
          />
        ))}
      </div>
    </section>
  );
};

export default Popular;
