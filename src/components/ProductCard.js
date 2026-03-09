import React from "react";

function ProductCard({ product, onDelete }) {
  return (
    <div className="card">
      <img src={product.thumbnail} alt={product.title} />

      <h3>{product.title}</h3>
      <p>Price: {product.price}$</p>

      <button onClick={() => onDelete(product.id)}>
        Delete
      </button>
    </div>
  );
}

export default ProductCard;