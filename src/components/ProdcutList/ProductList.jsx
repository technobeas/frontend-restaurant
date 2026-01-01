import { useProducts } from "../../context/ProductContext";
import ProductItem from "../ProductItem/ProductItem";
import "./ProductList.css";

const ProductList = () => {
  const {
    paginatedProducts,
    totalPages,
    currentPage,
    setCurrentPage,
    loading,
    error,
  } = useProducts();

  if (loading) {
    console.log("Loading :", loading);
    return (
      <p style={{ textAlign: "center", marginTop: "50px" }}>
        Loading products...
      </p>
    );
  }

  if (error) {
    return <p style={{ textAlign: "center", marginTop: "50px" }}>{error}</p>;
  }

  if (paginatedProducts.length === 0) {
    return (
      <p style={{ textAlign: "center", marginTop: "50px" }}>
        No products found
      </p>
    );
  }

  const handlePageClick = (page) => {
    // setCurrentPage(page);
    window.scrollTo({
      top: 750,
      behavior: "smooth",
    });
  };

  return (
    <section className="product-list">
      <h2 className="product-list-h2">All Products : </h2>
      <div className="product-grid">
        {paginatedProducts.map((item) => (
          <ProductItem
            key={item._id}
            image={item.image}
            name={item.name}
            price={item.price}
            description={item.description}
          />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="pagination">
          {Array.from({ length: totalPages }).map((_, i) => {
            const page = i + 1;
            return (
              <button
                key={page}
                className={`page-btn ${currentPage === page ? "active" : ""}`}
                onClick={() => {
                  handlePageClick();
                  setCurrentPage(page);
                }}
              >
                {page}
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default ProductList;
