'use client'
// app/pages/admin/products/page.tsx

import React, { useState } from "react";
import { Button } from "@heroui/react";
import AddProduct from "./Components/AddProduct";
import AdminSidebar from "@/app/Component/Admin/Sidebar/AdminSidebar";
import Navbar from "@/app/Component/Navbar/Navbar";
import { FaPlus } from "react-icons/fa";

export default function Page() {
  const [isShowAddProduct, setIsShowAddProduct] = useState(false);

  const handleAddProductClose =async (product: any) => {
    setIsShowAddProduct(false);
    console.log(product);
    try {
      const response = await fetch('/api/admin/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(product),
      })

      if (!response.ok) {
        const errorData = await response.json();
        console.error(errorData);
        throw new Error(errorData.error || 'Network response was not ok');
      }

    } catch (error) {
      console.error('Create error:', error);
    }

  };

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-zinc-900">
      {/* Sidebar */}
      <div className="sticky top-0 h-screen flex-shrink-0">
        <AdminSidebar />
      </div>

      {/* Main Content */}
      <main className="flex-1 flex flex-col">
        {/* Navbar */}
        <div className="sticky top-0 z-10">
          <Navbar />
        </div>

        {/* Content Area */}
        <div className="flex-1 p-6 relative">
          {/* Product List Placeholder */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
              Products
            </h1>
            <div className="bg-white dark:bg-zinc-800 rounded-xl shadow-lg p-6">
              {/* This is where you'd add your product list component */}
              <p className="text-gray-600 dark:text-gray-300">
                Product list will be displayed here
              </p>
            </div>
          </div>

          {/* Add Product Button - Fixed Position */}
          <Button
            onClick={() => setIsShowAddProduct(true)}
            className="fixed bottom-6 right-6 bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-700 hover:to-purple-700 text-white rounded-full p-4 shadow-lg z-20 flex items-center gap-2"
          >
            <FaPlus /> Add Product
          </Button>
        </div>

        {/* Add Product Modal */}
        {isShowAddProduct && (
          <div className="fixed inset-0 pt-8 h-screen w-screen bg-black bg-opacity-35 z-30 flex items-center justify-center">
              <AddProduct onCancel={() => setIsShowAddProduct(false)} onSubmit={handleAddProductClose} />
          </div>
        )}
      </main>
    </div>
  );
}