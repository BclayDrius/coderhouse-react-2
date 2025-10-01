import React from "react";
import { Link } from "react-router-dom";

const ItemCard = ({ item }) => {
  return (
    <div className="program-card">
      <div className="program-header">
        <h4>{item.title}</h4>
        <span className="program-level">{item.level}</span>
      </div>
      <p className="program-description">{item.description}</p>
      <div className="program-benefits">
        <h5>Beneficios:</h5>
        <ul>
          {item.benefits.map((benefit, index) => (
            <li key={index}>{benefit}</li>
          ))}
        </ul>
      </div>
      <div className="program-footer">
        <span className="program-duration">Duración: {item.duration}</span>
        <span className="program-price">${item.price}</span>
        <Link className="btn program-button" to={`/item/${item.id}`}>
          Ver detalle
        </Link>
      </div>
    </div>
  );
};

export default ItemCard;
