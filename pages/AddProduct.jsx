import React from "react";
import ProductForm from "../components/ProductForm";

const AddProduct = ({ onAdd }) => {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Add Product</h2>
      <ProductForm onSubmit={onAdd} />
    </div>
  );
};

export default AddProduct;
