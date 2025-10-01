import React, { useState } from "react";
import { useCart } from "../../context/CartContext.jsx";
import "./ItemCount.css";

const ItemCount = ({ item, stock = 0, initial = 1 }) => {
  const [count, setCount] = useState(initial);
  const { addToCart } = useCart();

  const decrease = () => setCount((c) => Math.max(1, c - 1));
  const increase = () => setCount((c) => Math.min(stock, c + 1));
  const handleAdd = () => {
    if (stock > 0 && count > 0 && item) {
      addToCart(item, count);
    }
  };

  return (
    <div className="item-count">
      <div className="count-controls">
        <button className="btn" onClick={decrease} disabled={count <= 1}>
          -
        </button>
        <span className="count-value">{count}</span>
        <button className="btn" onClick={increase} disabled={count >= stock}>
          +
        </button>
      </div>
      <button
        className="btn program-button"
        onClick={handleAdd}
        disabled={stock === 0}
      >
        Agregar al carrito
      </button>
    </div>
  );
};

export default ItemCount;
