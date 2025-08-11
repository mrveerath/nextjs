import { ProductType } from "@/utils/api";
import React from "react";

export default function Product({ product }: { product: ProductType }): React.ReactElement {
  return (
    <div className="p-6 max-w-sm bg-white dark:bg-gray-800 rounded-lg shadow-lg flex flex-col items-center space-y-4 transition-colors duration-300">
      {/* Image Section */}
      <div className="w-full h-64 overflow-hidden rounded-lg">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover transition-transform duration-300 ease-in-out transform hover:scale-105"
        />
      </div>

      {/* Product Title and Category */}
      <div className="text-center">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-200">{product.title}</h2>
        <h3 className="text-sm text-gray-600 dark:text-gray-400">{product.category}</h3>
      </div>

      {/* Price */}
      <p className="text-lg font-medium text-gray-900 dark:text-gray-200">{`Price: $${product.price.toFixed(2)}`}</p>

      {/* Add to Cart Button */}
      <button className="w-full py-2 px-4 bg-blue-500 dark:bg-blue-600 text-white rounded-lg hover:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 dark:focus:ring-blue-500 focus:ring-opacity-50 transition">
        Add To Cart
      </button>
    </div>
  );
}
