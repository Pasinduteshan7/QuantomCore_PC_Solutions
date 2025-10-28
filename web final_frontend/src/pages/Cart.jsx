import React from "react";
import { useCart } from "../context/CartContext";
import "./Cart.css";

const Cart = () => {
  const { cartItems, loading, removeFromCart, updateQuantity } = useCart();

  if (loading) return <p className="cart-empty-message">Loading cart...</p>;
  if (!cartItems.length) return <p className="cart-empty-message">Your cart is empty.</p>;

  const grandTotal = cartItems.reduce((sum, it) => sum + it.totalPrice, 0);

  return (
    <div className="cart-page">
      <h1 className="cart-title">My Cart</h1>
      <table className="cart-table">
        <thead>
          <tr className="cart-table-header">
            <th className="cart-table-cell">Item Code</th>
            <th className="cart-table-cell">Product Name</th>
            <th className="cart-table-cell">Quantity</th>
            <th className="cart-table-cell">Price</th>
            <th className="cart-table-cell">Total Price</th>
            <th className="cart-table-cell">Remove</th>
          </tr>
        </thead>
        <tbody>
          {cartItems.map((item) => (
            <tr key={item._id} className="cart-item-row">
              <td className="cart-item-cell item-code">{item.itemCode}</td>
              <td className="cart-item-cell item-name">
                {item.image ? (
                  <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                    <img src={item.image} alt={item.name} style={{ width: 40, height: 40, objectFit: "cover", borderRadius: 6 }} />
                    {item.name}
                  </span>
                ) : (
                  item.name
                )}
              </td>
              <td className="cart-item-cell item-quantity">
                <button
                  onClick={() => updateQuantity(item._id, item.quantity - 1)}
                  className="quantity-btn minus-btn"
                >
                  −
                </button>
                {item.quantity}
                <button
                  onClick={() => updateQuantity(item._id, item.quantity + 1)}
                  className="quantity-btn plus-btn"
                >
                  +
                </button>
              </td>
              <td className="cart-item-cell item-price">{item.unitPriceFormatted}</td>
              <td className="cart-item-cell item-total-price">{item.totalPriceFormatted}</td>
              <td className="cart-item-cell item-remove">
                <button onClick={() => removeFromCart(item._id)} className="remove-btn">
                  Remove
                </button>
              </td>
            </tr>
          ))}
          <tr>
            <td colSpan={4} className="cart-item-cell" style={{ textAlign: "right", fontWeight: 700 }}>
              Grand Total
            </td>
            <td className="cart-item-cell item-total-price" style={{ fontWeight: 700 }}>
              LKR {grandTotal.toLocaleString()}
            </td>
            <td />
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default Cart;
