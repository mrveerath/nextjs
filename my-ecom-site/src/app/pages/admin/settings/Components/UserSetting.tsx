"use client";
import { useState, useEffect } from "react";
import { FaCheck, FaTimes, FaTrash, FaUserShield, FaSearch, FaLock, FaUnlock } from "react-icons/fa";

interface IUser {
  id: string;
  name: string;
  email: string;
  role: "Admin" | "Manager" | "User";
  status: "Pending" | "Approved" | "Blocked";
}

export default function UserSetting(): React.ReactElement {
  const [users, setUsers] = useState<IUser[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [deleteModal, setDeleteModal] = useState<{ open: boolean; userId: string | null }>({ open: false, userId: null });
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch("/api/admin/users");
        if (!response.ok) throw new Error("Failed to fetch users");
        const data = await response.json();
        console.log(data.users)
        setUsers(data.users);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };

    fetchUsers();
  }, []);
  const [isCreatingAdmin, setIsCreatingAdmin] = useState(false);

  const openDeleteModal = (id: string) => setDeleteModal({ open: true, userId: id });
  const closeDeleteModal = () => setDeleteModal({ open: false, userId: null });

  return (
    <div>
      {/* Search Bar */}
      <div className="flex items-center mb-6">
        <FaSearch className="text-gray-500 dark:text-gray-400 mr-2" />
        <input
          type="text"
          placeholder="Search users by name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full py-2 px-3 bg-transparent border-b-2 border-gray-300 dark:border-gray-600 focus:border-pink-600 outline-none text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400"
        />
      </div>

      {/* User Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-gray-900 dark:text-gray-100">
          <thead className="bg-gray-100 dark:bg-gray-700">
            <tr>
              <th className="p-4 font-semibold">Name</th>
              <th className="p-4 font-semibold">Email</th>
              <th className="p-4 font-semibold">Role</th>
              <th className="p-4 font-semibold">Status</th>
              <th className="p-4 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((user) => (
                <tr key={user.id} className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-900">
                  <td className="p-4">{user.name}</td>
                  <td className="p-4">{user.email}</td>
                  <td className="p-4">
                    <select
                      value={user.role}
                      className="bg-transparent border border-gray-300 dark:border-gray-600 rounded-md p-1 text-gray-900 dark:text-gray-100 focus:border-pink-600 outline-none"
                    >
                      <option value="Admin">Admin</option>
                      <option value="Manager">Manager</option>
                      <option value="User">User</option>
                    </select>
                  </td>
                  <td className="p-4">
                    <span
                      className={`px-2 py-1 rounded-full text-sm ${
                        user.status === "Approved"
                          ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                          : user.status === "Pending"
                          ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300"
                          : "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300"
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td className="p-4 flex gap-2">
                    {user.status === "Pending" && (
                      <button
                        className="text-green-500 hover:text-green-600 dark:text-green-400 dark:hover:text-green-500"
                        title="Approve User"
                      >
                        <FaCheck size={18} />
                      </button>
                    )}
                    <button
                      className={`${
                        user.status === "Blocked"
                          ? "text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-500"
                          : "text-orange-500 hover:text-orange-600 dark:text-orange-400 dark:hover:text-orange-500"
                      }`}
                      title={user.status === "Blocked" ? "Unblock User" : "Block User"}
                    >
                      {user.status === "Blocked" ? <FaUnlock size={18} /> : <FaLock size={18} />}
                    </button>
                    <button
                      onClick={() => openDeleteModal(user.id)}
                      className="text-red-500 hover:text-red-600 dark:text-red-400 dark:hover:text-red-500"
                      title="Delete User"
                    >
                      <FaTrash size={18} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="p-4 text-center text-gray-500 dark:text-gray-400">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteModal.open && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg max-w-sm w-full">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">
              Confirm Deletion
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              Are you sure you want to delete this user? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-4">
              <button
                onClick={closeDeleteModal}
                className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg"
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}