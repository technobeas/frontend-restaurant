import Popular from "../components/Popular/Popular";
import Category from "../components/Category/Category";
import ProductList from "../components/ProdcutList/ProductList";
import SearchBar from "../components/SearchBar/SearchBar";
import { useProducts } from "../context/ProductContext";
import NavBar from "../components/Navbar/NavBar";
import './Home.css'

const Home = () => {
  const { paginatedProducts, searchTerm, setSearchTerm } =
    useProducts();

  // if (loading) return null;

  return (
    <>

      <div className="home-header">
        <NavBar />
        <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <Category />
      </div>
      <Popular />
      <ProductList products={paginatedProducts} />
    </>
  );
};

export default Home;
