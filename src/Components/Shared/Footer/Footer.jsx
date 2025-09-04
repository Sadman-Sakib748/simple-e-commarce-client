import React from "react";
import { Link } from "react-router";
import { FaShoppingCart, FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="bg-white border-t shadow-inner py-12">
            <div className="container mx-auto px-4">
                {/* Grid Sections */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand Info */}
                    <div>
                        <div className="flex items-center space-x-2 mb-4">
                            <FaShoppingCart className="h-6 w-6 text-blue-600" />
                            <span className="font-extrabold text-xl text-gray-800">ShopHub</span>
                        </div>
                        <p className="text-gray-500">
                            Your trusted e-commerce platform for quality products at great prices.
                        </p>
                        <div className="flex space-x-4 mt-4">
                            <a href="#" className="text-gray-500 hover:text-blue-600 transition">
                                <FaFacebookF />
                            </a>
                            <a href="#" className="text-gray-500 hover:text-blue-600 transition">
                                <FaTwitter />
                            </a>
                            <a href="#" className="text-gray-500 hover:text-blue-600 transition">
                                <FaInstagram />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-semibold mb-4 text-gray-800">Quick Links</h3>
                        <ul className="space-y-2 text-gray-500">
                            <li>
                                <Link to="/products" className="hover:text-blue-600 transition">
                                    Products
                                </Link>
                            </li>
                            <li>
                                <Link to="/products?category=Electronics" className="hover:text-blue-600 transition">
                                    Electronics
                                </Link>
                            </li>
                            <li>
                                <Link to="/products?category=Fashion" className="hover:text-blue-600 transition">
                                    Fashion
                                </Link>
                            </li>
                            <li>
                                <Link to="/products?category=Home-Garden" className="hover:text-blue-600 transition">
                                    Home & Garden
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h3 className="font-semibold mb-4 text-gray-800">Customer Service</h3>
                        <ul className="space-y-2 text-gray-500">
                            <li>
                                <Link to="/contact" className="hover:text-blue-600 transition">
                                    Contact Us
                                </Link>
                            </li>
                            <li>
                                <Link to="/shipping" className="hover:text-blue-600 transition">
                                    Shipping Info
                                </Link>
                            </li>
                            <li>
                                <Link to="/returns" className="hover:text-blue-600 transition">
                                    Returns
                                </Link>
                            </li>
                            <li>
                                <Link to="/faq" className="hover:text-blue-600 transition">
                                    FAQ
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Account */}
                    <div>
                        <h3 className="font-semibold mb-4 text-gray-800">Account</h3>
                        <ul className="space-y-2 text-gray-500">
                            <li>
                                <Link to="/login" className="hover:text-blue-600 transition">
                                    Sign In
                                </Link>
                            </li>
                            <li>
                                <Link to="/register" className="hover:text-blue-600 transition">
                                    Create Account
                                </Link>
                            </li>
                            <li>
                                <Link to="/dashboard" className="hover:text-blue-600 transition">
                                    My Orders
                                </Link>
                            </li>
                            <li>
                                <Link to="/dashboard" className="hover:text-blue-600 transition">
                                    Wishlist
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Text */}
                <div className="border-t mt-8 pt-8 text-center text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} ShopHub. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
