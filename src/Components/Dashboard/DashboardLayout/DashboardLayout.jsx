import React from "react";
import { Outlet, Link } from "react-router"; // corrected import
import { FaHome, FaShoppingCart, FaUser, FaUsers, FaCogs, FaSignOutAlt } from "react-icons/fa";
import useAuth from "../../../hooks/useAuth";
import useRole from "../../../hooks/useRole";

const DashboardLayout = () => {
  const { user, logout } = useAuth();
  const [role, isLoading] = useRole();

  if (isLoading)
    return (
      <div className="flex justify-center items-center h-screen">
        Loading...
      </div>
    );

  const handleLogout = async () => {
    try {
      await logout();
      // optional: navigate to login page
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md flex flex-col">
        <div className="p-6 text-xl font-bold border-b">Dashboard</div>
        <nav className="flex-1 p-4 space-y-2">
          {/* Admin-only links */}
          {role === "admin" && (
            <>
              <Link
                to="/dashboard/DashboardHome"
                className="flex items-center gap-2 px-4 py-2 rounded hover:bg-gray-200 transition"
              >
                <FaHome /> Dashboard Home
              </Link>
              <Link
                to="/dashboard/AdminProduct"
                className="flex items-center gap-2 px-4 py-2 rounded hover:bg-gray-200 transition"
              >
                <FaShoppingCart /> AdminProduct
              </Link>
              <Link
                to="/dashboard/AllUser"
                className="flex items-center gap-2 px-4 py-2 rounded hover:bg-gray-200 transition"
              >
                <FaUsers /> All Users
              </Link>
              <Link
                to="/dashboard/CreateProduct"
                className="flex items-center gap-2 px-4 py-2 rounded hover:bg-gray-200 transition"
              >
                <FaCogs /> Create Product
              </Link>
              <Link
                to="/dashboard/settings"
                className="flex items-center gap-2 px-4 py-2 rounded hover:bg-gray-200 transition"
              >
                <FaCogs /> Settings
              </Link>
            </>
          )}

          {/* Common / user-only links */}
          <Link
            to="/dashboard/userProduct"
            className="flex items-center gap-2 px-4 py-2 rounded hover:bg-gray-200 transition"
          >
            <FaShoppingCart /> Products
          </Link>
          {role === "user" && (
            <Link
              to="/dashboard/profile"
              className="flex items-center gap-2 px-4 py-2 rounded hover:bg-gray-200 transition"
            >
              <FaUser /> My Profile
            </Link>
          )}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <header className="bg-white shadow-md p-4 flex justify-between items-center">
          <h1 className="text-xl font-semibold">
            Welcome, {user?.displayName || user?.email} ({role})
          </h1>
          <div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700 transition"
            >
              <FaSignOutAlt /> Logout
            </button>
          </div>
        </header>

        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
