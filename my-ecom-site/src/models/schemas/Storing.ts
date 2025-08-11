import mongoose, { Document, Schema, Types } from "mongoose";

// Define the structure of a distribution plan entry
interface DistributionPlanEntry {
    district: string; // Name of the district within the region
    allocatedQuantity: number; // Quantity allocated to this district
}

// Define the structure of the source of the products
interface SourceDetails {
    supplierId: Types.ObjectId; // Reference to the supplier providing the products
    purchaseOrderNumber: string; // Supplier’s purchase order number
    deliveryDate: Date; // Date the products were delivered to the warehouse
}

// Interface for StorageRequest, extending Mongoose Document for MongoDB integration
export interface IStorageRequest extends Document {
    procurementId: Types.ObjectId; // Reference to the regional procurement order
    regionId: Types.ObjectId; // Region requesting the storage, linked to IRegions
    warehouseId: Types.ObjectId; // Warehouse where products will be stored
    productId: Types.ObjectId; // Product to store, linked to I_Inventory
    quantity: number; // Total number of units to store
    batchNumber: string | undefined; // Optional batch identifier for the product
    requestDate: Date; // Date when the storage request was created
    status: "pending" | "approved" | "rejected" | "in-progress" | "completed"; // Current status of the request
    approvedBy: Types.ObjectId | undefined; // Manager who approved, undefined until approved
    approvedAt: Date | undefined; // Timestamp of approval, undefined until approved
    rejectionReason: string | undefined; // Reason for rejection, undefined if not rejected
    storageDate: Date | undefined; // Date the product was stored, undefined until stored
    distributionPlan: DistributionPlanEntry[]; // Plan to distribute products across region’s districts
    source: SourceDetails; // Origin details of the products
    storageZone: "general" | "cold" | "hazardous" | "high-value"; // Target storage zone in the warehouse
}

// Define the schema for StorageRequest with strict typing
const StorageRequestSchema = new Schema<IStorageRequest>(
    {
        procurementId: {
            type: Schema.Types.ObjectId, // MongoDB ObjectId type
            ref: "Procurement", // References the Procurement collection
            required: true, // Must be provided
            unique: true, // Ensures one storage request per procurement
        },
        regionId: {
            type: Schema.Types.ObjectId, // MongoDB ObjectId type
            ref: "Region", // References the Region collection (assumed from IWarehouseManager)
            required: true, // Must be provided
        },
        warehouseId: {
            type: Schema.Types.ObjectId, // MongoDB ObjectId type
            ref: "Warehouse", // References the Warehouse collection
            required: true, // Must be provided
        },
        productId: {
            type: Schema.Types.ObjectId, // MongoDB ObjectId type
            ref: "Inventory", // References the Inventory collection
            required: true, // Must be provided
        },
        quantity: {
            type: Number, // Total number of units to store
            required: true, // Must be provided
            min: [1, "Quantity must be at least 1"], // Enforces minimum value
        },
        batchNumber: {
            type: String, // Optional batch identifier (e.g., "BAT-2025-001")
            required: false, // Optional field
        },
        requestDate: {
            type: Date, // Date type for request creation
            default: Date.now, // Defaults to current timestamp
            required: true, // Must be provided (default ensures it)
        },
        status: {
            type: String, // String type for status
            enum: ["pending", "approved", "rejected", "in-progress", "completed"], // Allowed values
            default: "pending", // Defaults to "pending" when created
            required: true, // Must be provided (default ensures it)
        },
        approvedBy: {
            type: Schema.Types.ObjectId, // MongoDB ObjectId type
            ref: "WarehouseManager", // References the WarehouseManager collection
            required: false, // Optional, set only when approved
        },
        approvedAt: {
            type: Date, // Date type for approval timestamp
            required: false, // Optional, set only when approved
        },
        rejectionReason: {
            type: String, // String type for rejection reason
            required: false, // Optional, set only if rejected
        },
        storageDate: {
            type: Date, // Date type for storage timestamp
            required: false, // Optional, set only when stored
        },
        distributionPlan: [
            {
                district: {
                    type: String, // Name of the district (e.g., "District A")
                    required: true, // Must be provided for each entry
                },
                allocatedQuantity: {
                    type: Number, // Quantity allocated to this district
                    required: true, // Must be provided for each entry
                    min: [0, "Allocated quantity cannot be negative"], // Enforces non-negative value
                },
            },
        ],
        source: {
            supplierId: {
                type: Schema.Types.ObjectId, // MongoDB ObjectId type
                ref: "Supplier", // References the Supplier collection
                required: true, // Must be provided
            },
            purchaseOrderNumber: {
                type: String, // Supplier’s PO number (e.g., "PO-12345")
                required: true, // Must be provided
            },
            deliveryDate: {
                type: Date, // Date the products arrived at the warehouse
                required: true, // Must be provided
            },
        },
        storageZone: {
            type: String, // String type for storage zone
            enum: ["general", "cold", "hazardous", "high-value"], // Allowed values matching IWarehouse zones
            required: true, // Must be provided
        },
    },
    {
        timestamps: true, // Automatically adds createdAt and updatedAt fields
    }
);

// Pre-save hook to validate the distribution plan against the requested quantity
StorageRequestSchema.pre("save", function (next) {
    const request = this as IStorageRequest; // Type assertion for 'this'
    const totalAllocated = request.distributionPlan.reduce(
        (sum, plan) => sum + plan.allocatedQuantity,
        0
    ); // Sum of all allocated quantities
    if (totalAllocated > request.quantity) {
        next(new Error("Total allocated quantity exceeds requested quantity")); // Error if over-allocated
    }
    next(); // Proceed if validation passes
});

// Add indexes for efficient querying
StorageRequestSchema.index({ warehouseId: 1, status: 1 }); // Index for filtering by warehouse and status
StorageRequestSchema.index({ procurementId: 1 }); // Index for quick lookup by procurement
StorageRequestSchema.index({ regionId: 1 }); // Index for filtering by region
StorageRequestSchema.index({ productId: 1 }); // Index for filtering by product

// Create or retrieve the StorageRequest model
const StorageRequest =
    mongoose.models.StorageRequest ||
    mongoose.model<IStorageRequest>("StorageRequest", StorageRequestSchema);

export default StorageRequest;