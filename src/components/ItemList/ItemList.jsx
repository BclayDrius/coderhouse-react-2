import React from "react";
import ItemCard from "../ItemCard/ItemCard.jsx";

const ItemList = ({ items }) => {
  return (
    <div className="programs-grid">
      {items.map((item) => (
        <ItemCard key={item.id} item={item} />
      ))}
    </div>
  );
};

export default ItemList;
