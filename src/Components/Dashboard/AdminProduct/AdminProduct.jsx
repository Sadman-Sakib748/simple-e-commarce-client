import React, { useEffect, useState } from "react";
import useAxiosSecure from "../../../hooks/useAxiousSecure";
import toast, { Toaster } from "react-hot-toast";
import { FaTimes } from "react-icons/fa";

const AdminProduct = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filterDate, setFilterDate] = useState("");
  const axiosSecure = useAxiosSecure();

  // Fetch all products (admin view)
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await axiosSecure.get("http://localhost:5000/store");
        setProducts(res.data);
      } catch (err) {
        console.error("Error fetching products:", err);
        setError(err.response?.data?.error || "Failed to load products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Delete a product
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      await axiosSecure.delete(`http://localhost:5000/store/${id}`);
      setProducts((prev) => prev.filter((p) => p._id !== id));
      toast.success("Product deleted successfully!");
    } catch (err) {
      console.error("Failed to delete product:", err);
      toast.error("Failed to delete product!");
    }
  };

  // Filter products by date
  const filteredProducts = filterDate
    ? products.filter((p) => {
        if (!p.createdAt) return false;
        const productDate = new Date(p.createdAt).toISOString().split("T")[0];
        return productDate === filterDate;
      })
    : products;

  if (loading) return <p>Loading products...</p>;
  if (error) return <p className="text-red-500">{error}</p>;
  if (filteredProducts.length === 0)
    return <p className="text-gray-500">No products found</p>;

  return (
    <div className="overflow-x-auto p-4">
      <Toaster position="top-right" />

      {/* Date filter */}
      <div className="mb-4">
        <label className="mr-2 font-medium">Filter by Date:</label>
        <input
          type="date"
          value={filterDate}
          onChange={(e) => setFilterDate(e.target.value)}
          className="border px-2 py-1 rounded"
        />
        <button
          onClick={() => setFilterDate("")}
          className="ml-2 px-2 py-1 bg-gray-300 rounded hover:bg-gray-400"
        >
          Reset
        </button>
      </div>

      <table className="min-w-full border border-gray-200 rounded-lg">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-2 text-left text-sm font-semibold">Name</th>
            <th className="px-4 py-2 text-left text-sm font-semibold">Photo</th>
            <th className="px-4 py-2 text-left text-sm font-semibold">Price</th>
            <th className="px-4 py-2 text-left text-sm font-semibold">Discount</th>
            <th className="px-4 py-2 text-left text-sm font-semibold">Categories</th>
            <th className="px-4 py-2 text-left text-sm font-semibold">Stock</th>
            <th className="px-4 py-2 text-left text-sm font-semibold">User Email</th>
            <th className="px-4 py-2 text-left text-sm font-semibold">Date</th>
            <th className="px-4 py-2 text-left text-sm font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredProducts.map((product) => (
            <tr
              key={product._id}
              className="border-b last:border-b-0 hover:bg-gray-50"
            >
              <td className="px-4 py-2 font-medium">{product.name}</td>

              {/* Single photo safely */}
              <td className="px-4 py-2">
                <img
                  src={
                    Array.isArray(product.photos) && product.photos.length > 0
                      ? product.photos[0]
                      : "https://via.placeholder.com/50"
                  }
                  alt={product.name}
                  className="w-12 h-12 object-cover rounded"
                />
              </td>

              <td className="px-4 py-2">${product.price}</td>
              <td className="px-4 py-2">
                {product.discount > 0 ? `${product.discount}%` : "-"}
              </td>
              <td className="px-4 py-2">{product.categories?.join(", ") || "-"}</td>
              <td className="px-4 py-2">{product.inStock ? "In Stock" : "Out of Stock"}</td>
              <td className="px-4 py-2">{product.email || "-"}</td>
              <td className="px-4 py-2">
                {product.createdAt ? new Date(product.createdAt).toLocaleDateString() : "N/A"}
              </td>
              <td className="px-4 py-2">
                <button
                  onClick={() => handleDelete(product._id)}
                  className="flex items-center gap-1 px-2 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600"
                >
                  <FaTimes className="h-3 w-3" /> Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminProduct;
