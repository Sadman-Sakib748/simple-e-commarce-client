import React from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";

const CATEGORIES = [
  {
    id: 1,
    name: "Electronics",
    description: "Latest gadgets and devices",
    image: "/electronics.jpg",
  },
  {
    id: 2,
    name: "Fashion",
    description: "Trendy apparel and accessories",
    image: "/fashion.jpg",
  },
  {
    id: 3,
    name: "Home & Garden",
    description: "Furniture, decor, and more",
    image: "/home-garden.jpg",
  },
  {
    id: 4,
    name: "Sports & Fitness",
    description: "Gear for your active lifestyle",
    image: "/sports.jpg",
  },
];

// Framer Motion variants
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const CategoriesSection = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div className="text-center mb-12">
          <motion.h2
            className="text-3xl font-bold mb-4 text-gray-800"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Shop by Category
          </motion.h2>
          <motion.p
            className="text-gray-500"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Explore our wide range of product categories
          </motion.p>
        </div>

        {/* Categories Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {CATEGORIES.map((category) => (
            <motion.div
              key={category.id}
              className="group cursor-pointer block rounded-lg overflow-hidden border hover:shadow-lg transition-shadow duration-200"
              variants={cardVariants}
              whileHover={{ scale: 1.05 }}
            >
              <Link to={`/products?category=${category.name}`}>
                <div className="aspect-square relative overflow-hidden">
                  <img
                    src={category.image || "/placeholder.svg"}
                    alt={category.name}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-200"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-2 text-gray-800">{category.name}</h3>
                  <p className="text-sm text-gray-500">{category.description}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default CategoriesSection;
