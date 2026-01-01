import React from "react";
import "./Category.css";
import { useCategory } from "../../context/CategoryContext";
import { useProducts } from "../../context/ProductContext";

const Category = () => {
  const { categories } = useCategory();
  const { activeCategory, setActiveCategory, resetPage } = useProducts();

  const handleClick = (name) => {
    setActiveCategory(name);
    resetPage(); // important for pagination
  };

  return (
    <section className="category-wrapper">
      <div className="category-scroll">
        {categories.map((cat) => (
          <button
            key={cat._id}
            className={`category-tile ${
              activeCategory === cat.name ? "active" : ""
            }`}
            onClick={() => handleClick(cat.name)}
          >
            <div className="category-icon-box">
              <img src={cat.image.url} alt={cat.name} />
            </div>
            <span className="category-label">{cat.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
};

export default Category;
