import React, { useState } from "react";
import "./CartWidget.css";
import { useCart } from "../../context/CartContext.jsx";
import CartModal from "../CartModal/CartModal.jsx";

const CartWidget = () => {
  const { getTotalItems } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const totalItems = getTotalItems();

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  const closeCart = () => {
    setIsCartOpen(false);
  };

  return (
    <>
      <div className="cart-widget" onClick={toggleCart}>
        <span className="cart-icon">🛒</span>
        <span className="cart-count">{totalItems}</span>
      </div>
      <CartModal isOpen={isCartOpen} onClose={closeCart} />
    </>
  );
};

export default CartWidget;
