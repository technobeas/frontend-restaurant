import { createContext, useContext, useEffect, useState } from "react";
const API_URL = import.meta.env.VITE_API_URL;
const CategoryContext = createContext();

export const CategoryProvider = ({ children }) => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      setError(null);

      // const res = await fetch("/api/allCategory");
      const res = await fetch(`${API_URL}/api/allCategory`, {
        credentials: "include",
      });
      const data = await res.json();

      if (!Array.isArray(data.categories)) {
        throw new Error("Invalid category data");
      }

      //  SORT ALPHABETICALLY (A → Z)
      const sortedCategories = data.categories.sort((a, b) =>
        a.name.localeCompare(b.name)
      );

      setCategories(sortedCategories);
    } catch (err) {
      console.error("CATEGORY FETCH ERROR:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Fetch on first render
  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <CategoryContext.Provider
      value={{
        categories,
        loading,
        error,
        refetchCategories: fetchCategories,
      }}
    >
      {children}
    </CategoryContext.Provider>
  );
};

export const useCategory = () => useContext(CategoryContext);
