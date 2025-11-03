import React, { useEffect, useState } from "react";
import API from "../api.js";
import { Link, Route, Routes } from "react-router";
import Home from "../pages/Home.jsx";
import AddProduct from "../pages/AddProduct.jsx";
import EditProduct from "../pages/EditProduct.jsx";
import ViewProduct from "../pages/ViewProduct.jsx";

const App = () => {
  const [products, setProducts] = useState([]);
  const loadProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load products");
    }
  };
  const addProduct = async (product) => {
    await API.post("/products", product);
    loadProducts();
  };
  const updateProduct = async (id, product) => {
    await API.put(`/products/${id}`, product);
    loadProducts();
  };
  const deleteProduct = async (id) => {
    await API.delete(`/products/${id}`);
    loadProducts();
  };
  useEffect(() => {
    loadProducts();
  }, []);
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-indigo-600 text-white py-4">
        <div className="container flex justify-between items-center px-4 mx-auto">
          <Link to="/" className="text-2xl font-bold">
            Product Catalog
          </Link>
          <nav className="space-x-4">
            <Link to="/" className="hover:underline">
              Home
            </Link>
            <Link to="/add" className="hover:underline">
              Add Product
            </Link>
          </nav>
        </div>
      </header>
      <main className="container mx-auto py-8 px-4">
        <Routes>
          <Route
            path="/"
            element={<Home products={products} onDelete={deleteProduct} />}
          />
          <Route path="/add" element={<AddProduct onAdd={addProduct} />} />
          <Route path="/view/:id" element={<ViewProduct />} />
          <Route
            path="/edit/:id"
            element={
              <EditProduct onUpdate={updateProduct} products={products} />
            }
          />
        </Routes>
      </main>
    </div>
  );
};

export default App;
