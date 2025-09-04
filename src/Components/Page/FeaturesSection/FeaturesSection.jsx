import React from "react";
import { FaTruck, FaShieldAlt, FaHeadphones } from "react-icons/fa";
import { motion } from "framer-motion";

const FeaturesSection = () => {
  // Stagger container
  const container = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  // Each feature animation
  const featureVariant = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {/* Feature 1 */}
          <motion.div className="text-center" variants={featureVariant}>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <FaTruck className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="font-semibold mb-2 text-gray-800">Free Shipping</h3>
            <p className="text-gray-500">Free shipping on orders over $50</p>
          </motion.div>

          {/* Feature 2 */}
          <motion.div className="text-center" variants={featureVariant}>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <FaShieldAlt className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="font-semibold mb-2 text-gray-800">Secure Payment</h3>
            <p className="text-gray-500">Your payment information is safe with us</p>
          </motion.div>

          {/* Feature 3 */}
          <motion.div className="text-center" variants={featureVariant}>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
              <FaHeadphones className="h-6 w-6 text-blue-600" />
            </div>
            <h3 className="font-semibold mb-2 text-gray-800">24/7 Support</h3>
            <p className="text-gray-500">Get help whenever you need it</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
