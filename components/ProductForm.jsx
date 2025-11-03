import React, { useState } from "react";
import { useNavigate } from "react-router";

const ProductForm = ({ onSubmit, product }) => {
  const navigate = useNavigate();
  const [form, setForm] = useState(
    product || { name: "", description: "", price: 0, inStock: true }
  );
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]:
        type === "checkbox"
          ? checked
          : name === "price"
          ? parseFloat(value)
          : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await onSubmit(form);
      navigate("/");
    } catch (err) {
      alert("Error saving product");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="bg-white rounded-lg shadow-p-6">
      <form onSubmit={handleSubmit} className="p-2">
        <label className="block mb-2">
          <span className="text-sm">Name</span>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            className="mt-1 block w-full border rounded px-3 py-2"
          />
        </label>
        <label className="block mb-2">
          <span className="text-sm">Description</span>
          <input
            type="text"
            name="description"
            value={form.description}
            onChange={handleChange}
            className="mt-1 block w-full border rounded px-3 py-2"
          />
        </label>
        <label className="block mb-2">
          <span className="text-sm">Price</span>
          <input
            type="Number"
            name="price"
            value={form.price}
            onChange={handleChange}
            required
            className="mt-1 block w-full border rounded px-3 py-2"
          />
        </label>
        <label className="block mb-2">
          <input
            type="checkbox"
            name="inStock"
            checked={form.inStock}
            onChange={handleChange}
            required
            className="mr-2"
          />
          <span className="text-sm">In Stock</span>
        </label>
        <button
          type="submit"
          disabled={loading}
          className="bg-indigo-600 text-white px-4 py-2 rounded"
        >
          {loading ? "Saving..." : "Save"}
        </button>
      </form>
    </div>
  );
};

export default ProductForm;
