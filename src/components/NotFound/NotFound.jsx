import React from "react";
import { Link } from "react-router-dom";
import "./NotFound.css";

const NotFound = () => {
  return (
    <div className="not-found">
      <h2>404 - Página no encontrada</h2>
      <p>La ruta que intentaste visitar no existe.</p>
      <Link className="btn" to="/">
        Ir al inicio
      </Link>
    </div>
  );
};

export default NotFound;
