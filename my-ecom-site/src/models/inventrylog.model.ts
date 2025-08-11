import mongoose, { Schema, Document } from "mongoose";

// Sub-schema for Location
export interface ILocation {
    rowNumber: number;
    columnNumber: number;
    rackNumber: number;
}

// Interface for Inventory document extending Mongoose Document
export interface I_Inventory extends Document {
    name: string;
    productId: mongoose.Types.ObjectId | string; // Can be ObjectId or string depending on context
    warehouseId: mongoose.Types.ObjectId | string; // Can be ObjectId or string depending on context
    quantity: number;
    reservedQuantity?: number; // Optional field for reserved stock
    location?: ILocation; // Optional location details
    batchNumber?: string; // Optional batch identifier
    lastUpdated?: Date; // Optional timestamp of last update
    status: "available" | "out-of-stock" | "low-stock"; // Enum for inventory status
}

// Define the Inventory schema with validation and defaults
const inventorySchema: Schema<I_Inventory> = new Schema(
    {
        // Name of the inventory entry
        name: {
            type: String,
            required: true, // Must be provided
            trim: true, // Removes leading/trailing whitespace
            maxlength: 100, // Limits name length
            index: true, // Indexed for faster queries
        },
        // Reference to the Product
        productId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Product", // Links to Product collection
            // required: true, // Must be provided
            index: true, // Indexed for faster lookups
        },
        // Reference to the Warehouse
        warehouseId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Warehouse", // Links to Warehouse collection
            // required: true, // Must be provided
            index: true, // Indexed for faster lookups
        },
        // Total quantity in stock
        quantity: {
            type: Number,
            required: true, // Must be provided
            min: 0, // Cannot be negative
            default: 0, // Defaults to 0 if not specified
        },
        // Quantity reserved for orders
        reservedQuantity: {
            type: Number,
            min: 0, // Cannot be negative
            default: 0, // Defaults to 0 if not specified
        },
        // Location details within the warehouse
        location: {
            rowNumber: { type: Number, min: 1, sparse: true }, // Minimum value 1, sparse index for optional field
            columnNumber: { type: Number, min: 1, sparse: true }, // Minimum value 1, sparse index
            rackNumber: { type: Number, min: 1, sparse: true }, // Minimum value 1, sparse index
        },
        // Batch identifier for tracking
        batchNumber: {
            type: String,
            trim: true, // Removes leading/trailing whitespace
            sparse: true, // Sparse index for optional field
        },
        // Timestamp of last update
        lastUpdated: {
            type: Date,
            default: Date.now, // Defaults to current timestamp
        },
        // Status of the inventory
        status: {
            type: String,
            enum: ["available", "out-of-stock", "low-stock"], // Restricted to these values
            default: "available", // Defaults to "available"
            index: true, // Indexed for faster queries
        },
    },
    { timestamps: true } // Automatically adds createdAt and updatedAt fields
);

// Pre-save hook to update status and lastUpdated based on quantity
inventorySchema.pre("save", function (next) {
    if (this.quantity === 0) {
        this.status = "out-of-stock"; // Set to out-of-stock if quantity is 0
    } else if (this.quantity <= 10) {
        this.status = "low-stock"; // Set to low-stock if quantity is 10 or less
    } else {
        this.status = "available"; // Set to available if quantity is above 10
    }
    this.lastUpdated = new Date(); // Update timestamp before saving
    next(); // Proceed with save
});

// Compound unique index to prevent duplicate entries for the same product, warehouse, and batch
inventorySchema.index({ productId: 1, warehouseId: 1, batchNumber: 1 }, { unique: true });

// Export the Inventory model
export const Inventory = mongoose.model<I_Inventory>("Inventory", inventorySchema);