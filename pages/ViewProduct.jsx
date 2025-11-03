import React, { useEffect, useState } from "react";
import { useParams } from "react-router";

const ViewProduct = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(
    () => {
      const load = async () => {
        const res = await API.get(`/products/${id}`);
        setProduct(res.data);
      };
    },
    load(),
    [id]
  );
  if (!product) return <div>Loading...</div>;
  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-2">{product.name}</h2>
      <p className="text-gray-600 mb-4">{product.description}</p>
      <p>${product.price}</p>
      <p>{product.inStock ? "In Stock" : "Out of Stock"}</p>
    </div>
  );
};

export default ViewProduct;
