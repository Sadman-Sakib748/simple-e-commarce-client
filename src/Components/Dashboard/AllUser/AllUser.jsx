import React, { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import useAxiosSecure from "../../../hooks/useAxiousSecure";
import useAuth from "../../../hooks/useAuth"; // Import auth hook

const AllUser = () => {
  const { user: currentUser } = useAuth(); // current logged-in user
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const axiosSecure = useAxiosSecure();

  // Fetch all users
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await axiosSecure.get("http://localhost:5000/users");
      setUsers(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Update user role
  const handleRoleChange = async (email, newRole) => {
    if (email === currentUser.email) {
      toast.error("You cannot change your own role!");
      return;
    }

    try {
      await axiosSecure.patch(`http://localhost:5000/users/role/${email}`, { role: newRole });
      setUsers((prev) =>
        prev.map((u) => (u.email === email ? { ...u, role: newRole } : u))
      );
      toast.success(`Role updated to ${newRole}`);
    } catch (err) {
      console.error(err);
      toast.error("Failed to update role");
    }
  };

  // Delete user
  const handleDelete = async (email) => {
    if (email === currentUser.email) {
      toast.error("You cannot delete your own account!");
      return;
    }

    if (!window.confirm("Are you sure you want to delete this user?")) return;

    try {
      await axiosSecure.delete(`http://localhost:5000/users/${email}`);
      setUsers((prev) => prev.filter((u) => u.email !== email));
      toast.success("User deleted successfully");
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete user");
    }
  };

  if (loading) return <p>Loading users...</p>;
  if (error) return <p className="text-red-500">{error}</p>;
  if (!users.length) return <p className="text-gray-500">No users found</p>;

  return (
    <div className="p-4 overflow-x-auto">
      <Toaster position="top-right" />
      <h2 className="text-2xl font-bold mb-4">All Users</h2>
      <table className="min-w-full border border-gray-200 rounded-lg">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-4 py-2 text-left font-semibold">Name</th>
            <th className="px-4 py-2 text-left font-semibold">Email</th>
            <th className="px-4 py-2 text-left font-semibold">Role</th>
            <th className="px-4 py-2 text-left font-semibold">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.email} className="border-b last:border-b-0 hover:bg-gray-50">
              <td className="px-4 py-2">{user.name}</td>
              <td className="px-4 py-2">{user.email}</td>
              <td className="px-4 py-2">{user.role || "user"}</td>
              <td className="px-4 py-2 flex gap-2">
                {/* Change Role Buttons */}
                {user.role !== "admin" && (
                  <button
                    onClick={() => handleRoleChange(user.email, "admin")}
                    className="px-2 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                    disabled={user.email === currentUser.email} // cannot promote self
                  >
                    Make Admin
                  </button>
                )}
                {user.role !== "user" && (
                  <button
                    onClick={() => handleRoleChange(user.email, "user")}
                    className="px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600"
                    disabled={user.email === currentUser.email} // cannot demote self
                  >
                    Make User
                  </button>
                )}

                {/* Delete User */}
                <button
                  onClick={() => handleDelete(user.email)}
                  className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                  disabled={user.email === currentUser.email} // cannot delete self
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AllUser;
