import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api", 
});

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchCart = async () => {
    const res = await API.get("/cart");
    setCartItems(res.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // Utility: fallback parsing in frontend (backend already handles strings)
  const imageOrNull = (p) => p?.image || null;

  const addToCart = async (product) => {
    // product has: itemCode, name, price (string "LKR ..."), image (maybe)
    const payload = {
      itemCode: product.itemCode,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: imageOrNull(product),
    };
    const res = await API.post("/cart", payload);

    // merge/replace by _id
    const newItem = res.data;
    setCartItems((prev) => {
      const exists = prev.find((i) => i._id === newItem._id);
      if (exists) {
        return prev.map((i) => (i._id === newItem._id ? newItem : i));
      }
      // might also exist by itemCode when previous list came earlier; unify by itemCode
      const byCode = prev.find((i) => i.itemCode === newItem.itemCode);
      if (byCode) {
        return prev.map((i) => (i.itemCode === newItem.itemCode ? newItem : i));
      }
      return [...prev, newItem];
    });
  };

  const updateQuantity = async (id, newQty) => {
    if (newQty < 1) {
      // behave like remove
      await API.delete(`/cart/${id}`);
      setCartItems((prev) => prev.filter((i) => i._id !== id));
      return;
    }
    const res = await API.put(`/cart/${id}`, { quantity: newQty });
    const updated = res.data;
    setCartItems((prev) => prev.map((i) => (i._id === id ? updated : i)));
  };

  const removeFromCart = async (id) => {
    await API.delete(`/cart/${id}`);
    setCartItems((prev) => prev.filter((i) => i._id !== id));
  };

  return (
    <CartContext.Provider
      value={{ cartItems, loading, addToCart, updateQuantity, removeFromCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export { CartContext };
