import React, { useState } from "react";
import axios from "axios";
import useAxiosSecure from "../../../hooks/useAxiousSecure";

const CreateProduct = () => {
  const axiosSecure = useAxiosSecure();
  const [formData, setFormData] = useState({
    name: "",
    slug: "",
    photos: "",
    description: "",
    price: "",
    discount: "",
    inStock: true,
    status: "active",
    categories: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Convert comma separated values into arrays
    const productData = {
      ...formData,
      photos: formData.photos.split(",").map((p) => p.trim()),
      categories: formData.categories.split(",").map((c) => c.trim()),
      price: parseFloat(formData.price),
      discount: parseFloat(formData.discount),
    };

    try {
      await axiosSecure.post("/product", productData);
      alert("✅ Product created successfully!");
    } catch (err) {
      alert("❌ Failed to create product: " + err.message);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow">
      <h2 className="text-xl font-bold mb-4">Create Product</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Name */}
        <input
          name="name"
          placeholder="Product Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        {/* Slug */}
        <input
          name="slug"
          placeholder="Slug"
          value={formData.slug}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        {/* Multiple Photos */}
        <input
          name="photos"
          placeholder="Photo URLs (comma separated)"
          value={formData.photos}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        {/* Description */}
        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        {/* Price */}
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        {/* Discount */}
        <input
          type="number"
          name="discount"
          placeholder="Discount (%)"
          value={formData.discount}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        {/* Categories */}
        <input
          name="categories"
          placeholder="Categories (comma separated)"
          value={formData.categories}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        {/* Stock Status */}
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="inStock"
            checked={formData.inStock}
            onChange={handleChange}
          />
          In Stock
        </label>

        {/* Status */}
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        >
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-2 rounded"
        >
          Create Product
        </button>
      </form>
    </div>
  );
};

export default CreateProduct;
