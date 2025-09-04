import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router"; // fixed react-router-dom import
import {
  FaBox,
  FaSearch,
  FaUser,
  FaSignOutAlt,
  FaCog,
  FaBars,
  FaShoppingCart,
  FaTimes,
} from "react-icons/fa";
import useAuth from "../../../hooks/useAuth";
import axios from "axios";

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { user, logOut } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!user?.email) return;

    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await axios.get(
          `https://e-commerce-platform-server-brown.vercel.app/store?email=${user.email}`
        );
        setProducts(res.data);
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.error || "Failed to load products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [user?.email]);

  const refreshProducts = async () => {
    if (!user?.email) return;
    try {
      setLoading(true);
      const res = await axios.get(
        `https://e-commerce-platform-server-brown.vercel.app/store?email=${user.email}`
      );
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) navigate(`/products?search=${searchQuery}`);
  };

  const handleLogout = async () => {
    try {
      await logOut();
      navigate("/login");
    } catch (err) {
      console.log("Logout failed:", err);
    }
  };

  const isAuthenticated = !!user;
  const totalPrice = products.reduce((sum, p) => sum + (p.price || 0), 0);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white shadow-md">
      <div className="container mx-auto px-4 flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2 group">
          <FaBox className="h-7 w-7 text-blue-600 group-hover:text-blue-700 transition" />
          <span className="font-extrabold text-2xl text-gray-800 group-hover:text-blue-700 transition">
            ShopHub
          </span>
        </Link>

        {/* Search */}
        <form
          onSubmit={handleSearch}
          className="hidden md:flex flex-1 max-w-md mx-8"
        >
          <div className="relative w-full">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
            />
          </div>
        </form>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-4">
          <Link
            to="/products"
            className="text-gray-700 font-medium hover:text-blue-600 transition"
          >
            Products
          </Link>

          {/* Cart Button */}
          <button
            className="relative p-2 text-gray-700 hover:text-blue-600 transition"
            onClick={() => setCartOpen(true)}
          >
            <FaShoppingCart className="h-5 w-5" />
            {products.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full px-1">
                {products.length}
              </span>
            )}
          </button>

          {isAuthenticated ? (
            <div className="relative">
              <button
                onClick={() => setMenuOpen(!menuOpen)}
                className="flex items-center gap-2 text-gray-700 hover:text-blue-600 transition"
              >
                {user?.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt={user.displayName || "User"}
                    className="h-7 w-7 rounded-full object-cover"
                  />
                ) : (
                  <FaUser className="h-7 w-7" />
                )}
                <span className="hidden sm:inline font-medium">
                  {user?.displayName || user?.email}
                </span>
              </button>

              {menuOpen && (
                <div className="absolute right-0 mt-3 w-52 bg-white border rounded-xl shadow-lg py-2 animate-fade-in z-50">
                  <div className="px-4 py-2 text-sm font-semibold text-gray-800">
                    {user?.displayName || user?.email}
                  </div>
                  <div className="px-4 py-1 text-xs text-gray-500">{user?.email}</div>
                  <hr className="my-2" />
                  <Link
                    to="/dashboard"
                    className="flex items-center px-4 py-2 text-sm hover:bg-gray-100 transition"
                  >
                    <FaCog className="mr-2 h-4 w-4 text-gray-500" /> Dashboard
                  </Link>
                  {user?.role === "admin" && (
                    <Link
                      to="/admin"
                      className="flex items-center px-4 py-2 text-sm hover:bg-gray-100 transition"
                    >
                      <FaBox className="mr-2 h-4 w-4 text-gray-500" /> Admin Panel
                    </Link>
                  )}
                  <hr className="my-2" />
                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center px-4 py-2 text-sm text-red-600 hover:bg-gray-100 transition text-left"
                  >
                    <FaSignOutAlt className="mr-2 h-4 w-4" /> Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="text-gray-700 hover:text-blue-600 text-sm font-medium transition"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition"
              >
                Sign Up
              </Link>
            </>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-3">
          <button
            onClick={() => setCartOpen(true)}
            className="relative text-gray-700 hover:text-blue-600 transition"
          >
            <FaShoppingCart className="h-5 w-5" />
            {products.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full px-1">
                {products.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-gray-700 hover:text-blue-600 transition"
          >
            {mobileMenuOpen ? <FaTimes className="h-5 w-5" /> : <FaBars className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t shadow-md animate-fade-in">
          <form
            onSubmit={handleSearch}
            className="flex items-center p-3 border-b"
          >
            <FaSearch className="h-4 w-4 text-gray-400 mr-2" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full py-2 px-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </form>

          <div className="flex flex-col p-3 space-y-2">
            <Link
              to="/products"
              className="text-gray-700 font-medium hover:text-blue-600 transition"
            >
              Products
            </Link>
            {isAuthenticated ? (
              <>
                <div className="flex items-center gap-2 py-2">
                  {user?.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName || "User"}
                      className="h-7 w-7 rounded-full object-cover"
                    />
                  ) : (
                    <FaUser className="h-7 w-7" />
                  )}
                  <div>
                    <p className="text-sm font-medium">{user?.displayName || user?.email}</p>
                    <p className="text-xs text-gray-500">{user?.email}</p>
                  </div>
                </div>
                <Link
                  to="/dashboard"
                  className="flex items-center gap-2 py-2 text-gray-700 hover:text-blue-600 transition"
                >
                  <FaCog /> Dashboard
                </Link>
                {user?.role === "admin" && (
                  <Link
                    to="/admin"
                    className="flex items-center gap-2 py-2 text-gray-700 hover:text-blue-600 transition"
                  >
                    <FaBox /> Admin Panel
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 py-2 text-red-600 hover:text-red-700 transition"
                >
                  <FaSignOutAlt /> Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-gray-700 hover:text-blue-600 text-sm font-medium transition"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      )}

      {/* Cart Drawer */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black bg-opacity-40"
            onClick={() => setCartOpen(false)}
          ></div>

          <div className="ml-auto w-80 bg-white h-full shadow-xl animate-slide-in-right relative">
            <button
              onClick={() => setCartOpen(false)}
              className="absolute top-4 right-4 text-gray-600 hover:text-red-600"
            >
              <FaTimes className="h-5 w-5" />
            </button>

            <div className="p-6">
              <h2 className="text-lg font-bold text-gray-800 mb-4">Shopping Cart</h2>
              <button
                onClick={refreshProducts}
                className="text-sm text-blue-600 mb-4 hover:underline"
              >
                Refresh
              </button>

              {loading && <p className="text-sm text-gray-500">Loading...</p>}
              {error && <p className="text-sm text-red-500">{error}</p>}

              <div className="space-y-4 max-h-[60vh] overflow-y-auto">
                {products.length > 0 ? (
                  products.map((item) => (
                    <div
                      key={item._id}
                      className="flex items-center justify-between border-b pb-2"
                    >
                      <span className="text-sm font-medium">{item.name}</span>
                      <span className="text-sm text-gray-600">${item.price}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-sm">Cart is empty</p>
                )}
              </div>

              <div className="mt-6">
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span>${totalPrice}</span>
                </div>
                <Link to={`/dashboard/userProduct`}>
                  <button className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
                    Checkout
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
