import { I_Inventory } from "@/models/inventrylog.model"; // Corrected typo from "inventrylog" to "inventorylog"
import { IProduct } from "@/models/product.model";
import mongoose from "mongoose";
import { useEffect, useRef, useState } from "react";
import ProductField from "../Fields/ProductField";

// Props interface for the component
interface InventoryFormProps {
    onInventoryAdd: (inventory: I_Inventory) => void; // Callback to handle new inventory addition
}

export default function InventoryForm({ onInventoryAdd }: InventoryFormProps) {
    // State for product search and selection
    const [productSearch, setProductSearch] = useState<string>(""); // Search input for products
    const [selectedProduct, setSelectedProduct] = useState<IProduct | null>(null); // Currently selected product
    const [productList, setProductList] = useState<IProduct[]>([]); // Filtered list of products
    const [showProductsList, setShowProductList] = useState<boolean>(false); // Toggle product dropdown visibility



    // Initial state for inventory details, aligned with I_Inventory schema (warehouseId omitted)
    const [inventoryDetails, setInventoryDetails] = useState<Partial<I_Inventory>>({
        name: "", // Inventory name
        quantity: 0, // Total quantity
        reservedQuantity: 0, // Reserved quantity
        location: { rowNumber: 1, columnNumber: 1, rackNumber: 1 }, // Default location
        status: "available", // Default status
    });

    // Handle changes to text and number inputs
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setInventoryDetails((prev: Partial<I_Inventory>) => ({
            ...prev,
            [name]: name === "quantity" || name === "reservedQuantity" ? Number(value) : value,
        }));
    };

    // Handle changes to location fields
    const handleLocationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setInventoryDetails((prev: Partial<I_Inventory>) => ({
            ...prev,
            location: {
                ...prev.location!,
                [name]: Math.max(1, Number(value)), // Ensure minimum value of 1
            },
        }));
    };


    // Select a product from the dropdow
    // Handle form submission
    const handleSubmit = () => {
        onInventoryAdd(inventoryDetails as I_Inventory); // Pass inventory details to parent
        // Reset form after submission
        setInventoryDetails({
            name: "",
            quantity: 0 ,
            reservedQuantity: 0,
            location: { rowNumber: 1, columnNumber: 1, rackNumber: 1 },
            status: "available",
        });
    };

    return (
        <div

            className="p-4 bg-zinc-50 flex flex-col gap-4 dark:bg-zinc-800 rounded-lg shadow-md max-w-4xl mx-auto"
        >
            {/* Form Header */}
            <h2 className="text-2xl font-bold text-zinc-700 dark:text-zinc-200 mb-4">Inventory</h2>

            {/* Inventory Name and Status */}
            <div className="flex w-full gap-4">
                <div className="flex flex-col w-full">
                    <label className="text-pink-600 mb-2 font-bold" htmlFor="inventoryName">
                        Inventory Name
                    </label>
                    <input
                        name="name"
                        value={inventoryDetails.name}
                        onChange={handleChange}
                        className="p-2 bg-zinc-700 border border-zinc-600 rounded-md focus:ring-2 focus:ring-pink-600 outline-none text-zinc-100"
                        type="text"
                        placeholder="Enter inventory name"
                        id="inventoryName"
                        required
                    />
                </div>
                <div className="flex flex-col w-full">
                    <label className="text-pink-600 mb-2 font-bold" htmlFor="inventoryStatus">
                        Inventory Status
                    </label>
                    <select
                        name="status"
                        value={inventoryDetails.status}
                        onChange={handleChange}
                        className="p-2 bg-zinc-700 border border-zinc-600 rounded-md focus:ring-2 focus:ring-pink-600 outline-none text-zinc-100"
                        id="inventoryStatus"
                    >
                        <option value="" disabled>Select Status</option>
                        <option value="available">Available</option>
                        <option value="out-of-stock">Out Of Stock</option>
                        <option value="low-stock">Low Stock</option>
                    </select>
                </div>
            </div>

            {/* Location Fields */}
            <div className="flex w-full flex-col">
                <label className="text-pink-600 mb-2 font-bold" htmlFor="rowNumber">
                    Location
                </label>
                <div className="flex gap-2">
                    <input
                        name="rowNumber"
                        value={inventoryDetails.location?.rowNumber ?? 1}
                        onChange={handleLocationChange}
                        className="p-2 bg-zinc-700 border border-zinc-600 rounded-md focus:ring-2 focus:ring-pink-600 outline-none text-zinc-100"
                        type="number"
                        placeholder="Row Number"
                        id="rowNumber"
                        min="1"
                    />
                    <input
                        name="columnNumber"
                        value={inventoryDetails.location?.columnNumber ?? 1}
                        onChange={handleLocationChange}
                        className="p-2 bg-zinc-700 border border-zinc-600 rounded-md focus:ring-2 focus:ring-pink-600 outline-none text-zinc-100"
                        type="number"
                        placeholder="Column Number"
                        id="columnNumber"
                        min="1"
                    />
                    <input
                        name="rackNumber"
                        value={inventoryDetails.location?.rackNumber ?? 1}
                        onChange={handleLocationChange}
                        className="p-2 bg-zinc-700 border border-zinc-600 rounded-md focus:ring-2 focus:ring-pink-600 outline-none text-zinc-100"
                        type="number"
                        placeholder="Rack Number"
                        id="rackNumber"
                        min="1"
                    />
                </div>
            </div>

            {/* Quantity Fields */}
            <div className="flex w-full gap-4">
                <div className="flex flex-col w-full">
                    <label className="text-pink-600 mb-2 font-bold" htmlFor="quantity">
                        Quantity
                    </label>
                    <input
                        name="quantity"
                        value={inventoryDetails.quantity }
                        onChange={handleChange}
                        className="p-2 bg-zinc-700 border border-zinc-600 rounded-md focus:ring-2 focus:ring-pink-600 outline-none text-zinc-100"
                        type="number"
                        placeholder="Enter Quantity"
                        id="quantity"
                        min="0"
                        required
                    />
                </div>
                <div className="flex flex-col w-full">
                    <label className="text-pink-600 mb-2 font-bold" htmlFor="reservedQuantity">
                        Reserved Quantity
                    </label>
                    <input
                        name="reservedQuantity"
                        value={inventoryDetails.reservedQuantity ?? 0}
                        onChange={handleChange}
                        className="p-2 bg-zinc-700 border border-zinc-600 rounded-md focus:ring-2 focus:ring-pink-600 outline-none text-zinc-100"
                        type="number"
                        placeholder="Enter Reserved Quantity"
                        id="reservedQuantity"
                        min="0"
                    />
                </div>
            </div>

            {/* Submit Button */}
            <button
                onClick={handleSubmit}
                className="mt-4 p-2 bg-pink-600 text-white rounded-md hover:bg-pink-700 focus:ring-2 focus:ring-pink-600 outline-none"
            >
                Save Inventory
            </button>
        </div>
    );
}