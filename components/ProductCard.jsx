import React from "react";
import { Link } from "react-router";

const ProductCard = ({ product, onDelete }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-4 flex flex-col justify-between">
      <div>
        <h3 className="font-bold text-lg">{product.name}</h3>
        <p className="text-sm text-gray-600 mt-1">{product.description}</p>
      </div>
      <div className="mt-4 flex justify-between items-center">
        <div>
          <div className="text-xs">Price: {product.price}</div>
          <div className="text-xs mt-1">
            {product.inStock ? "In Stock" : "Out of Stock"}
          </div>
        </div>
        <div className="space-x-2">
          <Link
            to={`/view/${product._id}`}
            className="px-3 py-1 border rounded"
          >
            View
          </Link>
          <Link
            to={`/edit/${product._id}`}
            className="px-3 py-1 border rounded"
          >
            Edit
          </Link>
          <button
            onClick={onDelete}
            className="px-3 py-1 bg-red-500 text-white rounded"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
