import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../../services/products.js";
import ItemDetail from "../ItemDetail/ItemDetail.jsx";

const ItemDetailContainer = () => {
  const { itemId } = useParams();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isCancelled = false;
    async function load() {
      try {
        setLoading(true);
        setError(null);
        const data = await getProductById(itemId);
        if (!isCancelled) setItem(data || null);
      } catch (e) {
        if (!isCancelled) setError("No se pudo cargar el producto");
      } finally {
        if (!isCancelled) setLoading(false);
      }
    }
    load();
    return () => {
      isCancelled = true;
    };
  }, [itemId]);

  if (loading) return <div className="item-detail-container">Cargando...</div>;
  if (error) return <div className="item-detail-container">{error}</div>;
  if (!item)
    return <div className="item-detail-container">Producto no encontrado</div>;

  return <ItemDetail item={item} />;
};

export default ItemDetailContainer;
