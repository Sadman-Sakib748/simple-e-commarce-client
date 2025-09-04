import React, { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../ProductCard";
import useAxiosSecure from "../../../../hooks/useAxiousSecure";

const ProductGrid = ({ filters }) => {
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const axiosSecure = useAxiosSecure();

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axiosSecure.get("/product");
        setAllProducts(res.data);
      } catch (err) {
        console.error("Failed to fetch products:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Filter products
  const filteredProducts = allProducts.filter((p) => {
    const matchesSearch = p.name
      ?.toLowerCase()
      .includes(filters.search.toLowerCase());
    const matchesCategory =
      filters.category === "All Categories" ||
      (Array.isArray(p.categories) && p.categories.includes(filters.category));
    const matchesStock = !filters.inStockOnly || p.inStock;
    const matchesPrice =
      p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1];

    return matchesSearch && matchesCategory && matchesStock && matchesPrice;
  });

  if (loading) {
    return <p className="text-center text-gray-500 py-12">Loading products...</p>;
  }

  if (filteredProducts.length === 0) {
    return <p className="text-center text-gray-500 py-12">No products found</p>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {filteredProducts.map((p) => (
        <ProductCard
          key={p._id || p.slug}
          product={{
            ...p,
            images: Array.isArray(p.photos) ? p.photos : [p.photos], // ProductCard expects images[]
            rating: p.rating || 4.5, // Default rating
            reviewCount: p.reviewCount || 10, // Default reviews
            category: p.categories?.[0] || "General",
            subcategory: p.categories?.[1] || "",
            originalPrice: p.originalPrice || (p.price + (p.discount || 0)),
          }}
        />
      ))}
    </div>
  );
};

export default ProductGrid;
