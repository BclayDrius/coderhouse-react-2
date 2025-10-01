import React, { useEffect, useState } from "react";
import "./ItemListContainer.css";
import ItemList from "../ItemList/ItemList.jsx";
import { useParams } from "react-router-dom";
import { getProducts, getProductsByCategory } from "../../services/products.js";

const ItemListContainer = () => {
  const { categoryId } = useParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isCancelled = false;
    async function load() {
      try {
        setLoading(true);
        setError(null);
        const data = categoryId
          ? await getProductsByCategory(categoryId)
          : await getProducts();
        if (!isCancelled) {
          setItems(data);
        }
      } catch (e) {
        if (!isCancelled) setError("No se pudieron cargar los productos");
      } finally {
        if (!isCancelled) setLoading(false);
      }
    }
    load();
    return () => {
      isCancelled = true;
    };
  }, [categoryId]);

  if (loading) return <div className="item-list-container">Cargando...</div>;
  if (error) return <div className="item-list-container">{error}</div>;

  return (
    <div className="item-list-container">
      {!categoryId && (
        <h2 className="welcome-message">
          ¡Bienvenido a BarTraining - Tu camino hacia una vida más saludable! 🏋️‍♂️
        </h2>
      )}
      <div className="training-programs">
        <h3>
          {categoryId
            ? `Categoría: ${categoryId}`
            : "Nuestros Programas de Entrenamiento"}
        </h3>
        <ItemList items={items} />
      </div>
    </div>
  );
};

export default ItemListContainer;
