'use client'
import AdminSidebar from "@/app/Component/Admin/Sidebar/AdminSidebar";
import Navbar from "@/app/Component/Navbar/Navbar";
import React, { useState } from "react";
import { 
  FaClock, 
  FaCheck, 
  FaCogs, 
  FaShippingFast, 
  FaTruck, 
  FaCheckCircle,
  FaTimesCircle,
  FaUndo, 
  FaBox
} from "react-icons/fa";

// Define the enum type
type OrderStatus = "pending" | "confirmed" | "processing" | "shipped" | "out-for-delivery" | "delivered" | "cancelled" | "returned";

export default function Page(): React.ReactElement {
    const [showBarType, setShowBarType] = useState<OrderStatus | null>(null);

    return (
        <main className="flex min-h-screen bg-slate-50 dark:bg-zinc-900">
            <span className="sticky top-0 h-screen">
                <AdminSidebar />
            </span>

            <div className="flex-1">
                <Navbar />

                <div className="p-6 max-w-7xl mx-auto">
                    {/* Dashboard Header */}
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-800 dark:text-white mb-2">
                            Dashboard
                        </h1>
                        <p className="text-gray-600 dark:text-gray-300">
                            Overview of your store performance
                        </p>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-8">
                        {[
                            { title: "Total Orders", value: "1,234", icon: <FaBox />, change: "+8.2%" },
                            { title: "pending", value: "1,234", icon: <FaClock />, change: "+8.2%" },
                            { title: "confirmed", value: "2,345", icon: <FaCheck />, change: "+10.1%" },
                            { title: "processing", value: "892", icon: <FaCogs />, change: "+5.7%" },
                            { title: "shipped", value: "3,456", icon: <FaShippingFast />, change: "+15.3%" },
                            { title: "out-for-delivery", value: "1,789", icon: <FaTruck />, change: "+12.5%" },
                            { title: "delivered", value: "45,231", icon: <FaCheckCircle />, change: "+22.1%" },
                            { title: "cancelled", value: "567", icon: <FaTimesCircle />, change: "+3.2%" },
                            { title: "returned", value: "234", icon: <FaUndo />, change: "+1.8%" },
                        ].map((stat, index) => (
                            <div
                                key={index}
                                onClick={() => setShowBarType(stat.title as OrderStatus)}
                                className={`bg-white dark:bg-zinc-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 border-t-4 cursor-pointer
                                    ${showBarType === stat.title ? 'border-pink-600 bg-pink-50 dark:bg-zinc-700' : 'border-pink-600'}`}
                            >
                                <div className="flex items-center space-x-4">
                                    <div className="p-3 bg-pink-100 dark:bg-pink-900 rounded-full">
                                        <div className="text-pink-600 dark:text-pink-300 text-2xl">
                                            {stat.icon}
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-gray-600 dark:text-gray-300 text-sm font-medium uppercase tracking-wide">
                                            {stat.title}
                                        </p>
                                        <h3 className="text-2xl font-bold text-gray-800 dark:text-white mt-1">
                                            {stat.value}
                                        </h3>
                                        <p className="text-green-500 text-sm mt-1">
                                            {stat.change} <span className="text-gray-400">vs last month</span>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    {/* Order List */}
                    <div>





                    </div>
                </div>
            </div>
        </main>
    );
}