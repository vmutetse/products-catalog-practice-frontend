import React from "react";
import { useParams } from "react-router";
import ProductForm from "../components/ProductForm";

const EditProduct = ({ onUpdate, products }) => {
  const { id } = useParams();
  const productToEdit = products.find((p) => p._id === id);
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Edit Product</h2>
      {productToEdit ? (
        <ProductForm
          product={productToEdit}
          onSubmit={(data) => onUpdate(id, data)}
        />
      ) : (
        <div>Loading...</div>
      )}
    </div>
  );
};

export default EditProduct;
