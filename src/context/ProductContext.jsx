import { createContext, useContext, useEffect, useMemo, useState } from "react";
const API_URL = import.meta.env.VITE_API_URL;
const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const PRODUCTS_PER_PAGE = 10;

  //  FETCH PRODUCTS ON FIRST RENDER
  const fetchProducts = async () => {
    try {
      setLoading(true);

      // const res = await fetch("api/allProduct");
      const res = await fetch(`${API_URL}/api/allProduct`, {
        credentials: "include",
      });
      const data = await res.json();

      // console.log("API RESPONSE:", data);

      //  FIX IS HERE
      if (!Array.isArray(data.products)) {
        throw new Error("products is not an array");
      }

      // remove hidden products
      const visibleProducts = data.products.filter(
        (item) => item.isHide !== true
      );

      setProducts(visibleProducts);
    } catch (err) {
      setError("Failed to load products");
      console.error("FETCH ERROR:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  //  POPULAR PRODUCTS (isPopular === true)
  const popularProducts = useMemo(() => {
    return products.filter((item) => item.isPopular === true).slice(0, 10);
  }, [products]);

  //  FILTERED PRODUCTS
  const filteredProducts = useMemo(() => {
    let data = products;

    if (activeCategory !== "All") {
      data = data.filter(
        (item) => item.category?.toLowerCase() === activeCategory.toLowerCase()
      );
    }

    if (searchTerm) {
      data = data.filter((item) =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    return data;
  }, [products, activeCategory, searchTerm]);

  //  PAGINATION
  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);

  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * PRODUCTS_PER_PAGE;

    return filteredProducts.slice(start, start + PRODUCTS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  const resetPage = () => setCurrentPage(1);

  return (
    <ProductContext.Provider
      value={{
        products,
        loading,
        error,

        popularProducts,

        activeCategory,
        setActiveCategory,

        searchTerm,
        setSearchTerm,

        paginatedProducts,
        totalPages,
        currentPage,
        setCurrentPage,

        resetPage,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => useContext(ProductContext);
