import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import { FaShoppingCart, FaArrowRight, FaStar } from "react-icons/fa";
import axios from "axios";
import useAxiosSecure from "../../../hooks/useAxiousSecure";

const FeaturedProductsSection = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const axioseSecure = useAxiosSecure();

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axioseSecure.get("/product"); 
        setFeaturedProducts(res.data.slice(0, 4));
      } catch (err) {
        console.error("Failed to fetch products:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Dummy addItem function (replace later with cart API)
  const addItem = (product) => {
    alert(`Added "${product.name}" to cart!`);
  };

  if (loading) {
    return (
      <section className="py-16 bg-gray-100 text-center text-gray-500">
        Loading featured products...
      </section>
    );
  }

  if (!featuredProducts.length) {
    return (
      <section className="py-16 bg-gray-100 text-center text-gray-500">
        No featured products found
      </section>
    );
  }

  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">
            Featured Products
          </h2>
          <p className="text-gray-500">Check out our most popular items</p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => {
            const discountPercentage = product.originalPrice
              ? Math.round(
                  ((product.originalPrice - product.price) /
                    product.originalPrice) *
                    100
                )
              : product.discount || 0;

            return (
              <div
                key={product._id}
                className="group border rounded-lg overflow-hidden hover:shadow-lg transition-shadow duration-200 bg-white"
              >
                <Link to={`/products/${product.slug}`}>
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={product.photos?.[0] || "/placeholder.svg"}
                      alt={product.name}
                      className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-200"
                    />
                    {discountPercentage > 0 && (
                      <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded">
                        -{discountPercentage}%
                      </span>
                    )}
                  </div>
                </Link>

                <div className="p-4 space-y-3">
                  {/* Product Name */}
                  <Link to={`/products/${product.slug}`}>
                    <h3 className="font-semibold text-gray-800 line-clamp-2 hover:text-blue-600 transition-colors">
                      {product.name}
                    </h3>
                  </Link>

                  {/* Rating */}
                  <div className="flex items-center gap-2">
                    <div className="flex items-center">
                      <FaStar className="h-4 w-4 text-yellow-400" />
                      <span className="text-sm font-medium ml-1">
                        {product.rating || 4.5}
                      </span>
                    </div>
                    <span className="text-sm text-gray-500">
                      ({product.reviewCount || 0})
                    </span>
                  </div>

                  {/* Price + Add Button */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-gray-800">
                        ${product.price}
                      </span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-500 line-through">
                          ${product.originalPrice}
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => addItem(product)}
                      disabled={!product.inStock}
                      className="flex items-center gap-2 px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 disabled:opacity-50"
                    >
                      <FaShoppingCart className="h-4 w-4" />
                      Add
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Button */}
        <div className="text-center mt-8">
          <Link to="/products">
            <button className="flex items-center gap-2 px-6 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 hover:text-blue-700 transition">
              View All Products <FaArrowRight className="h-4 w-4" />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProductsSection;
