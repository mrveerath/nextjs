import { useAppContext } from "@/app/Context/AppProvider";
import { useState } from "react";
import { FaPlus, FaSave, FaTrash } from "react-icons/fa";

export default function AdminSetting(): React.ReactElement {

    const {user} = useAppContext();

const [isCreateAdmin, setIsCreateAdmin] = useState(false);

    interface Admin {
        id: string;
        name: string;
        email: string;
        role: string;
    }


    const handleDeleteAdmin = (id: string) => {
        if (confirm('Are you sure you want to delete this admin?')) {
            setAdminSettings(adminSettings.filter((admin) => admin.id !== id));
            alert('Admin deleted successfully!');
        }
    };
    const handleSave = (id: string) => {
        const updatedAdmin = adminSettings.find((admin) => admin.id === id);
        if (updatedAdmin) {
            alert('Admin saved successfully!');
        }
    }
    const handleAddAdmin = () => {
        if (!newAdmin.name || !newAdmin.email) {
            alert('Please fill in all admin details.');
            return;
        }
        const newAdminData = { ...newAdmin, id: Date.now().toString() };
        setAdminSettings([...adminSettings, newAdminData]);
        setNewAdmin({ name: '', email: '', role: 'Manager' });
        alert('Admin added successfully!');
    };
    // Admin Management
    const [adminSettings, setAdminSettings] = useState<Admin[]>([
        { id: '1', name: 'John Doe', email: 'john@messtore.com', role: 'Super Admin' },
        { id: '2', name: 'Jane Smith', email: 'jane@messtore.com', role: 'Manager' },
    ]);
    const [newAdmin, setNewAdmin] = useState({ name: '', email: '', role: 'Manager' });
    return (
        <div>
            <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-6">
                Admin Management
            </h2>
            <div className="space-y-6">
                {/* Add New Admin */}
                <div className="border-b border-gray-200 dark:border-zinc-700 pb-6">
                    <h3 className="text-lg font-medium text-gray-800 dark:text-white mb-4">
                        Add New Admin
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Name
                            </label>
                            <input
                                type="text"
                                value={newAdmin.name}
                                onChange={(e) => setNewAdmin({ ...newAdmin, name: e.target.value })}
                                className="mt-1 w-full p-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 text-gray-800 dark:text-white focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Email
                            </label>
                            <input
                                type="email"
                                value={newAdmin.email}
                                onChange={(e) => setNewAdmin({ ...newAdmin, email: e.target.value })}
                                className="mt-1 w-full p-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 text-gray-800 dark:text-white focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                                Role
                            </label>
                            <select
                                value={newAdmin.role}
                                onChange={(e) => setNewAdmin({ ...newAdmin, role: e.target.value })}
                                className="mt-1 w-full p-3 rounded-lg border border-gray-300 dark:border-zinc-700 bg-gray-50 dark:bg-zinc-900 text-gray-800 dark:text-white focus:ring-2 focus:ring-pink-600 focus:border-transparent"
                            >
                                <option disabled value="Super Admin">Super Admin</option>
                                <option value="Product Manager">Manager</option>
                                <option value="Order Support">Support</option>
                            </select>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={handleAddAdmin}
                        className="mt-4 flex items-center px-6 py-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-all duration-300 shadow-md"
                    >
                        <FaPlus className="mr-2" /> Add Admin
                    </button>
                </div>

                {/* Admin List */}
                <div>
                    <h3 className="text-lg font-medium text-gray-800 dark:text-white mb-4">
                        Current Admins
                    </h3>
                    <div className="space-y-4">
                        {adminSettings.map((admin) => (
                            <div
                                key={admin.id}
                                className="flex items-center justify-between p-4 bg-gray-50 dark:bg-zinc-900 rounded-lg"
                            >
                                <div>
                                    <p className="font-medium text-gray-800 dark:text-white">
                                        {admin.name}
                                    </p>
                                    <p className="text-sm text-gray-600 dark:text-gray-300">
                                        {admin.email} - {admin.role}
                                    </p>
                                </div>
                                <button
                                    onClick={() => handleDeleteAdmin(admin.id)}
                                    className="text-red-600 hover:text-red-800 transition-colors"
                                >
                                    <FaTrash />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
                <button
                    type="button"
                    onClick={() => handleSave('admins')}
                    className="flex items-center px-6 py-3 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-all duration-300 shadow-md"
                >
                    <FaSave className="mr-2" /> Save Changes
                </button>
            </div>
        </div>
    )
}