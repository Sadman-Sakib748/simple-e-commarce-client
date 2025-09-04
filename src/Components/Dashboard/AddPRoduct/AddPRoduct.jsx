import React, { useState } from 'react';
import axios from 'axios';

const AddProduct = () => {
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [photos, setPhotos] = useState(['', '']); // two photos
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [discount, setDiscount] = useState('');
  const [inStock, setInStock] = useState(true);
  const [status, setStatus] = useState('active');
  const [categories, setCategories] = useState(['', '']);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const newProduct = {
      name,
      slug,
      photos,
      description,
      price: Number(price),
      discount: Number(discount),
      inStock,
      status,
      categories
    };

    try {
      const res = await axios.post('https://e-commerce-platform-server-1tu9lwu5f.vercel.app', newProduct);
      if (res.status === 201) {
        setSuccess('Product added successfully!');
        // reset form
        setName('');
        setSlug('');
        setPhotos(['', '']);
        setDescription('');
        setPrice('');
        setDiscount('');
        setInStock(true);
        setStatus('active');
        setCategories(['', '']);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add product');
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Add Product</h2>
      
      {error && <p className="text-red-500 mb-2">{error}</p>}
      {success && <p className="text-green-500 mb-2">{success}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block font-medium">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        <div>
          <label className="block font-medium">Slug</label>
          <input
            type="text"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            required
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        <div>
          <label className="block font-medium">Photo URLs</label>
          <input
            type="text"
            placeholder="Photo 1 URL"
            value={photos[0]}
            onChange={(e) => setPhotos([e.target.value, photos[1]])}
            className="w-full border px-3 py-2 rounded mb-2"
          />
          <input
            type="text"
            placeholder="Photo 2 URL"
            value={photos[1]}
            onChange={(e) => setPhotos([photos[0], e.target.value])}
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        <div>
          <label className="block font-medium">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border px-3 py-2 rounded"
            required
          />
        </div>

        <div className="flex gap-4">
          <div>
            <label className="block font-medium">Price</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
              className="border px-3 py-2 rounded"
            />
          </div>
          <div>
            <label className="block font-medium">Discount</label>
            <input
              type="number"
              value={discount}
              onChange={(e) => setDiscount(e.target.value)}
              className="border px-3 py-2 rounded"
            />
          </div>
        </div>

        <div>
          <label className="block font-medium">In Stock</label>
          <select
            value={inStock}
            onChange={(e) => setInStock(e.target.value === 'true')}
            className="w-full border px-3 py-2 rounded"
          >
            <option value="true">Yes</option>
            <option value="false">No</option>
          </select>
        </div>

        <div>
          <label className="block font-medium">Status</label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-full border px-3 py-2 rounded"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>

        <div>
          <label className="block font-medium">Categories</label>
          <input
            type="text"
            placeholder="Category 1"
            value={categories[0]}
            onChange={(e) => setCategories([e.target.value, categories[1]])}
            className="w-full border px-3 py-2 rounded mb-2"
          />
          <input
            type="text"
            placeholder="Category 2"
            value={categories[1]}
            onChange={(e) => setCategories([categories[0], e.target.value])}
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Add Product
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
