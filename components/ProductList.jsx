import React from "react";
import ProductCard from "./ProductCard";

const ProductList = ({ products, onDelete }) => {
  if (!products.length) return <div>No products yet.</div>;

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {products.map((p) => (
        <ProductCard key={p._id} product={p} onDelete={() => onDelete(p._id)} />
      ))}
    </div>
  );
};

export default ProductList;
