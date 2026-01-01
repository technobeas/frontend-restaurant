import { useProducts } from "../../context/ProductContext";
import "./SearchBar.css";

const SearchBar = () => {
  const { searchTerm, setSearchTerm, resetPage } = useProducts();

  const handleChange = (e) => {
    setSearchTerm(e.target.value);
    resetPage();
  };

  return (
    <div className="search-wrapper">
      <input
        type="text"
        placeholder="Search juices..."
        value={searchTerm}
        onChange={handleChange}
        className="search-input"
      />

      {searchTerm && (
        <button
          className="clear-btn"
          onClick={() => setSearchTerm("")}
        >
          ✕
        </button>
      )}
    </div>
  );
};

export default SearchBar;
