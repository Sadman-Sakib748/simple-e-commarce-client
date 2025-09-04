import React from "react";
import { FaShoppingCart, FaStar } from "react-icons/fa";
import axios from "axios";
import useAuth from "../../../hooks/useAuth";
import { useNavigate } from "react-router";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";

const ProductCard = ({ product }) => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const addItem = async (p) => {
    if (!user?.email) {
      toast.error("You must be logged in to add items!");
      navigate("/login");
      return;
    }

    try {
      const payload = {
        name: p.name,
        slug: p.slug,
        photos: p.images || [],
        price: p.price,
        discount: p.discount || 0,
        inStock: p.inStock,
        status: "active",
        categories: p.categories || [p.category],
        email: user.email,
        createdAt: new Date(),
      };

      // Debug log
      console.log("Posting product:", payload);

      await axios.post(
        "https://e-commerce-platform-server-brown.vercel.app/store",
        payload,
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true, 
        }
      );


      toast.success(`Added "${p.name}" to store!`);
    } catch (err) {
      console.error("Failed to add to store:", err.response || err);
      toast.error("Failed to add item to store");
    }
  };

  const discountPercentage = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : product.discount || 0;

  return (
    <>
      <Toaster position="top-right" />
      <motion.div
        className="group border rounded-lg overflow-hidden bg-white"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        whileHover={{ scale: 1.02 }}
      >
        <div className="relative aspect-square overflow-hidden">
          <motion.img
            src={product.images?.[0] || "/placeholder.svg"}
            alt={product.name}
            className="object-cover w-full h-full"
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.3 }}
          />
          {!product.inStock && (
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white text-sm font-bold rounded">
              Out of Stock
            </div>
          )}
          {discountPercentage > 0 && (
            <motion.span
              className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-0.5 rounded shadow"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              -{discountPercentage}%
            </motion.span>
          )}
        </div>

        <div className="p-4 space-y-2">
          <motion.h3
            className="font-semibold text-lg line-clamp-2 hover:text-blue-600 transition-colors"
            whileHover={{ scale: 1.05 }}
          >
            {product.name}
          </motion.h3>
          <p className="text-sm text-gray-500">
            {product.category} • {product.subcategory}
          </p>

          <div className="flex items-center gap-2">
            <div className="flex items-center">
              <FaStar className="h-4 w-4 text-yellow-400" />
              <span className="text-sm font-medium ml-1">{product.rating || 4.5}</span>
            </div>
            <span className="text-sm text-gray-500">({product.reviewCount || 0} reviews)</span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold">${product.price}</span>
              {product.originalPrice && (
                <span className="text-sm text-gray-400 line-through">${product.originalPrice}</span>
              )}
            </div>

            <motion.button
              onClick={() => addItem(product)}
              disabled={!product.inStock}
              className="flex items-center gap-2 px-3 py-1 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 disabled:opacity-50"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaShoppingCart className="h-4 w-4" />
              Add
            </motion.button>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default ProductCard;
