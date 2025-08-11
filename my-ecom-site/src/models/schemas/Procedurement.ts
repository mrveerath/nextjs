import mongoose, { Document, Schema, Types } from "mongoose";

// Define the structure of a product entry in the procurement
interface ProductEntry {
    productId: Types.ObjectId; // Reference to the product being procured (links to I_Inventory)
    quantity: number; // Number of units ordered
    unitCost: number; // Cost per unit in the specified currency
    batchNumber: string | undefined; // Optional batch identifier for the product
}

// Interface for Procurement, extending Mongoose Document for MongoDB integration
export interface IProcurement extends Document {
    procurementNumber: string; // Unique identifier for the procurement (e.g., "PROC-2025-001")
    regionId: Types.ObjectId; // Region initiating the procurement (links to IRegions)
    supplierId: Types.ObjectId; // Supplier providing the products (links to Supplier)
    products: ProductEntry[]; // List of products being procured
    totalCost: number; // Total cost of the procurement in the specified currency
    currency: string; // Currency of the transaction (e.g., "USD", "EUR")
    orderDate: Date; // Date the procurement order was placed
    status: "pending" | "ordered" | "delivered" | "cancelled"; // Current status of the procurement
    deliveryDate: Date | undefined; // Expected or actual delivery date, undefined until delivered
    approvedBy: Types.ObjectId | undefined; // Manager who approved, undefined until approved
    approvedAt: Date | undefined; // Timestamp of approval, undefined until approved
    rejectionReason: string | undefined; // Reason for cancellation, undefined if not cancelled
    purchaseOrderNumber: string; // Supplier’s PO number for tracking
    createdBy: Types.ObjectId; // User or admin who created the procurement
}

// Define the schema for Procurement with strict typing
const ProcurementSchema = new Schema<IProcurement>(
    {
        procurementNumber: {
            type: String, // Unique procurement identifier (e.g., "PROC-2025-001")
            required: true, // Must be provided
            unique: true, // Ensures no duplicate procurement numbers
        },
        regionId: {
            type: Schema.Types.ObjectId, // MongoDB ObjectId type
            ref: "Region", // References the Region collection
            required: true, // Must be provided
        },
        supplierId: {
            type: Schema.Types.ObjectId, // MongoDB ObjectId type
            ref: "Supplier", // References the Supplier collection
            required: true, // Must be provided
        },
        products: [
            {
                productId: {
                    type: Schema.Types.ObjectId, // MongoDB ObjectId type
                    ref: "Inventory", // References the Inventory collection
                    required: true, // Must be provided
                },
                quantity: {
                    type: Number, // Number of units ordered
                    required: true, // Must be provided
                    min: [1, "Quantity must be at least 1"], // Enforces minimum value
                },
                unitCost: {
                    type: Number, // Cost per unit in the specified currency
                    required: true, // Must be provided
                    min: [0, "Unit cost cannot be negative"], // Enforces non-negative value
                },
                batchNumber: {
                    type: String, // Optional batch identifier (e.g., "BAT-2025-001")
                    required: false, // Optional field
                },
            },
        ],
        totalCost: {
            type: Number, // Total cost of all products (sum of quantity * unitCost)
            required: true, // Must be provided
            min: [0, "Total cost cannot be negative"], // Enforces non-negative value
        },
        currency: {
            type: String, // Currency code (e.g., "USD", "EUR", "INR")
            required: true, // Must be provided
            match: [/^[A-Z]{3}$/, "Currency must be a 3-letter ISO code"], // Validates ISO 4217 format
        },
        orderDate: {
            type: Date, // Date the procurement order was placed
            default: Date.now, // Defaults to current timestamp
            required: true, // Must be provided (default ensures it)
        },
        status: {
            type: String, // String type for status
            enum: ["pending", "ordered", "delivered", "cancelled"], // Allowed values
            default: "pending", // Defaults to "pending" when created
            required: true, // Must be provided (default ensures it)
        },
        deliveryDate: {
            type: Date, // Expected or actual delivery date
            required: false, // Optional, set when delivered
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
            type: String, // String type for cancellation reason
            required: false, // Optional, set only if cancelled
        },
        purchaseOrderNumber: {
            type: String, // Supplier’s PO number (e.g., "PO-12345")
            required: true, // Must be provided
        },
        createdBy: {
            type: Schema.Types.ObjectId, // MongoDB ObjectId type
            ref: "User", // References a User/Admin collection (assumed)
            required: true, // Must be provided
        },
    },
    {
        timestamps: true, // Automatically adds createdAt and updatedAt fields
    }
);

// Pre-save hook to calculate total cost and validate products
ProcurementSchema.pre("save", function (next) {
    const procurement = this as IProcurement; // Type assertion for 'this'
    const calculatedTotal = procurement.products.reduce(
        (sum, product) => sum + product.quantity * product.unitCost,
        0
    ); // Calculate total cost from products
    if (calculatedTotal !== procurement.totalCost) {
        next(new Error("Total cost does not match the sum of product costs")); // Error if mismatch
    }
    if (procurement.products.length === 0) {
        next(new Error("Procurement must include at least one product")); // Error if no products
    }
    next(); // Proceed if validation passes
});

// Add indexes for efficient querying
ProcurementSchema.index({ procurementNumber: 1 }, { unique: true }); // Index for quick lookup by procurement number
ProcurementSchema.index({ regionId: 1, status: 1 }); // Index for filtering by region and status
ProcurementSchema.index({ supplierId: 1 }); // Index for filtering by supplier
ProcurementSchema.index({ "products.productId": 1 }); // Index for filtering by product

// Create or retrieve the Procurement model
const Procurement =
    (mongoose.models.Procurement as mongoose.Model<IProcurement>) ||
    mongoose.model<IProcurement>("Procurement", ProcurementSchema);

export default Procurement;