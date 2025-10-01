import React from "react";
import ItemCount from "../ItemCount/ItemCount.jsx";
import "./ItemDetail.css";

const ItemDetail = ({ item }) => {
  return (
    <div className="item-detail">
      <div className="item-detail-content">
        <div className="item-detail-info">
          <h2 className="item-detail-title">{item.title}</h2>
          <p className="item-detail-description">{item.description}</p>

          <div className="item-detail-specs">
            <div className="spec-item">
              <strong>Duración:</strong> {item.duration}
            </div>
            <div className="spec-item">
              <strong>Nivel:</strong> {item.level}
            </div>
            <div className="spec-item">
              <strong>Precio:</strong> ${item.price}
            </div>
          </div>

          <div className="item-detail-benefits">
            <h3>Beneficios:</h3>
            <ul>
              {item.benefits.map((benefit, index) => (
                <li key={index}>{benefit}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="item-detail-actions">
          <ItemCount item={item} stock={10} initial={1} />
        </div>
      </div>
    </div>
  );
};

export default ItemDetail;
