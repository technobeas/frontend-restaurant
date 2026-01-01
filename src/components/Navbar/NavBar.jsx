import { useState, useEffect, useRef } from "react";
import "./NavBar.css";
import { getCart, getCartTotal, removeFromCart, clearCart } from "../../assets/cart";
import { MdOutlineShoppingBag } from "react-icons/md";
import { useProducts } from "../../context/ProductContext";

export default function NavBar() {
  const [open, setOpen] = useState(false);
  const [_, forceUpdate] = useState(0);

  const [isFixed, setIsFixed] = useState(false);
  const navRef = useRef(null);

  const { searchTerm, setSearchTerm, resetPage } = useProducts();

  // prevent bg's body scrolll on active
  useEffect(() => {
  if (open) {
    // lock body scroll
    document.body.style.overflow = "hidden";
  } else {
    // restore body scroll
    document.body.style.overflow = "";
  }

  // cleanup (important)
  return () => {
    document.body.style.overflow = "";
  };
}, [open]);

  const handleChange = (e) => {
    setSearchTerm(e.target.value);
    resetPage();
  };

  /* cart updates */
  useEffect(() => {
    const updateCart = () => {
      forceUpdate((n) => n + 1);
    };

    window.addEventListener("cartUpdated", updateCart);
    return () => window.removeEventListener("cartUpdated", updateCart);
  }, []);

  /* scroll logic */
  useEffect(() => {
    const navHeight = navRef.current?.offsetHeight || 0;

    const handleScroll = () => {
      if (window.scrollY >= navHeight) {
        setIsFixed(true);
      } else {
        setIsFixed(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const cartItems = getCart();
  const total = getCartTotal();

  return (
    <>
      {/* NAVBAR */}
      <nav
        ref={navRef}
        className={`navigation ${isFixed ? "navigation--fixed" : ""}`}
      >
        <div className="nav-container">
          <div className={`brand ${isFixed ? "branedColorChanged" : ""}`}>
            MyStore
          </div>

          <div
            className={`search-bar search-bar--fixed ${isFixed ? "show" : ""}`}
          >
            <input
              type="text"
              placeholder="Search juices..."
              value={searchTerm}
              onChange={handleChange}
              className="search-bar__input"
            />

            {searchTerm && (
              <button
                className="search-bar__clear"
                onClick={() => setSearchTerm("")}
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>

          <button className="basket-button" onClick={() => setOpen(true)}>
            <MdOutlineShoppingBag size={23} />
            {cartItems.length > 0 && (
              <span className="basket-count">
                {cartItems.reduce((sum, item) => sum + item.qty, 0)}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* spacer to prevent jump */}
      {isFixed && <div style={{ height: navRef.current?.offsetHeight }} />}

      {/* backdrop */}
      {open && <div className="overlay" onClick={() => setOpen(false)} />}

      {/* sidebar */}
      <aside className={`side-panel ${open ? "active" : ""}`}>
        <div className="panel-header">
          <div className="sheet-handle" />
          <div className="panel-header-row">
            <h2>Your Cart</h2>
            <button className="exit-button" onClick={() => setOpen(false)}>
              ✕
            </button>
          </div>
        </div>

        <div className="basket-contents">
          {cartItems.length === 0 && (
            <p className="no-items">Your cart is empty</p>
          )}

          {cartItems.map((item, i) => (
            <div className="product-entry" key={i}>
              <img
                src={item.image.url}
                alt={item.name}
                className="product-image"
              />

              <div className="product-details">
                <p className="product-title">{item.name}</p>
                <div className="product-cost">
                  <p>₹{item.price}</p>
                  Quantity : {item.qty}
                </div>
              </div>

              <button
                className="remove-button"
                onClick={() => removeFromCart(item.name)}
                aria-label="Remove item"
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        {cartItems.length > 0 && (
          <div className="panel-footer">
            <div className="total-amount">
              <span>Total</span>
              <strong>₹{total}</strong>
            </div>
            <button className="cart-clear-button" onClick={clearCart}>Clear</button>
          </div>
        )}
      </aside>
    </>
  );
}
