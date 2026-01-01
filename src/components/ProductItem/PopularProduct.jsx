import React from "react";
import { addToCart } from "../../assets/cart";
import { IoMdAdd } from "react-icons/io";
import './PopularProdut.css'

const PopularProduct = ({
  image,
  name,
  price,
  description,
  currency = "₹",
}) => {
  const imageUrl = image?.url;

  return (
    <div className="popular-product-card">
      {/* Image */}
      <div className="popular-product-image-wrap">
        <img src={imageUrl} alt={name} loading="lazy" />
      </div>

      {/* Content */}
      <div className="popular-product-content">
        <h3 className="popular-product-title">{name}</h3>

        <p className="popular-product-desc">{description}</p>

        {/* Footer */}
        <div className="popular-product-footer">
          <span className="popular-product-price">
            {currency}
            {price}
          </span>

          <button
            className="popular-product-add-btn"
            onClick={() => addToCart({ name, price, image })}
          >
            <IoMdAdd />
          </button>
        </div>
      </div>
    </div>
  );
};

export default PopularProduct;
