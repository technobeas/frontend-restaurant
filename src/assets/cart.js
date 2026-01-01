// Load cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

const saveCart = () => {
  localStorage.setItem("cart", JSON.stringify(cart));
  window.dispatchEvent(new Event("cartUpdated"));
};

export const addToCart = (product) => {
  const existing = cart.find(
    (item) => item.name === product.name
  );

  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({
      name: product.name,
      price: product.price,
      image: product.image,
      qty: 1,
    });
  }

  saveCart();
};

export const clearCart = (name , total) => {
  cart = [];
  saveCart();
}

export const removeFromCart = (name) => {
  cart = cart.filter((item) => item.name !== name);
  saveCart();
};

export const getCart = () => cart;

export const getCartTotal = () =>
  cart.reduce((sum, item) => sum + item.price * item.qty, 0);
