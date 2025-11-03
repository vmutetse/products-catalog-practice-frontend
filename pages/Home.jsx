import React from "react";
import ProductList from "../components/ProductList";

const Home = ({ products, onDelete }) => {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">All Products</h2>
      <ProductList products={products} onDelete={onDelete} />
    </div>
  );
};

export default Home;
