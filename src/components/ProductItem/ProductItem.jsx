import React from "react";
import "./ProductItem.css";
import { addToCart } from "../../assets/cart";
import { IoMdAdd } from "react-icons/io";
const ProductItem = ({
  image,
  name,
  price,
  description,
  onAddToCart,
  currency = "₹",
}) => {
  // const handleAdd = () => {
  //   addToCart({ name, price, image });
  // };
  const imageUrl = image?.url;
  return (
    <div className="product-card">
      {/* Image */}
      <div className="product-image-wrap">
        <img src={imageUrl} alt={name} loading="lazy" />
      </div>

      {/* Content */}
      <div className="product-content">
        <h3 className="product-title">{name}</h3>

        <p className="product-desc">
          {description}
        </p>

        {/* Footer */}
        <div className="product-footer">
          <span className="product-price">
            {currency}
            {price}
          </span>

          <button
            className="add-cart-btn"
            onClick={() => addToCart({ name, price, image })}
          >
            <IoMdAdd />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductItem;
