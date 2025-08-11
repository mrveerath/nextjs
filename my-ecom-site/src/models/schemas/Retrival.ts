import mongoose, { Document, Schema, Types } from "mongoose";

// Define the structure of the delivery address
interface DeliveryAddress {
    street: string; // Street name and number
    city: string; // City name
    state: string; // State or province
    country: string; // Country name
    postalCode: string; // Postal or ZIP code
}

// Define the structure of delivery details
interface DeliveryDetails {
    address: DeliveryAddress; // Shipping address for the client
    estimatedDeliveryDate: Date; // Expected date of delivery
    trackingNumber: string | undefined; // Optional tracking number for shipment
    deliveredAt: Date | undefined; // Actual delivery timestamp, undefined until delivered
}

// Interface for RetrievalRequest, extending Mongoose Document for MongoDB integration
export interface IRetrievalRequest extends Document {
    orderId: Types.ObjectId; // Reference to the customer's order
    clientId: Types.ObjectId; // Reference to the client who placed the order
    warehouseId: Types.ObjectId; // Warehouse from which the product is retrieved
    productId: Types.ObjectId; // Product being retrieved, linked to I_Inventory
    quantity: number; // Number of units requested by the client
    requestDate: Date; // Date when the retrieval request was created
    status: "pending" | "approved" | "rejected" | "in-progress" | "completed"; // Current status of the request
    approvedBy: Types.ObjectId | undefined; // Manager who approved the request, undefined until approved
    approvedAt: Date | undefined; // Timestamp of approval, undefined until approved
    rejectionReason: string | undefined; // Reason for rejection, undefined if not rejected
    deliveryBoy: Types.ObjectId | undefined; // Delivery boy assigned, undefined until assigned
    retrievalDate: Date | undefined; // Date the product was retrieved, undefined until retrieved
    deliveryDetails: DeliveryDetails; // Details about the delivery process
    priority: "low" | "medium" | "high"; // Priority level of the retrieval request
}

// Define the schema for RetrievalRequest with strict typing
const RetrievalRequestSchema = new Schema<IRetrievalRequest>(
    {
        orderId: {
            type: Schema.Types.ObjectId, // MongoDB ObjectId type
            ref: "Order", // References the Order collection
            required: true, // Must be provided
            unique: true, // Ensures one retrieval request per order
        },
        clientId: {
            type: Schema.Types.ObjectId, // MongoDB ObjectId type
            ref: "User", // References the Client collection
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
            type: Number, // Number of units to retrieve
            required: true, // Must be provided
            min: [1, "Quantity must be at least 1"], // Enforces minimum value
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
        deliveryBoy: {
            type: Schema.Types.ObjectId, // MongoDB ObjectId type
            ref: "DeliveryBoy", // References the DeliveryBoy collection
            required: false, // Optional, set only when assigned
        },
        retrievalDate: {
            type: Date, // Date type for retrieval timestamp
            required: false, // Optional, set only when retrieved
        },
        deliveryDetails: {
            address: {
                street: {
                    type: String, // Street name and number
                    required: true, // Must be provided
                },
                city: {
                    type: String, // City name
                    required: true, // Must be provided
                },
                state: {
                    type: String, // State or province
                    required: true, // Must be provided
                },
                country: {
                    type: String, // Country name
                    required: true, // Must be provided
                },
                postalCode: {
                    type: String, // Postal or ZIP code
                    required: true, // Must be provided
                },
            },
            estimatedDeliveryDate: {
                type: Date, // Expected delivery date
                required: true, // Must be provided
            },
            trackingNumber: {
                type: String, // Tracking number for shipment
                required: false, // Optional, set later if available
            },
            deliveredAt: {
                type: Date, // Actual delivery timestamp
                required: false, // Optional, set only when delivered
            },
        },
        priority: {
            type: String, // String type for priority level
            enum: ["low", "medium", "high"], // Allowed values
            default: "medium", // Defaults to "medium"
            required: true, // Must be provided (default ensures it)
        },
    },
    {
        timestamps: true, // Automatically adds createdAt and updatedAt fields
    }
);

// Add indexes for efficient querying
RetrievalRequestSchema.index({ warehouseId: 1, status: 1 }); // Index for filtering by warehouse and status
RetrievalRequestSchema.index({ orderId: 1 }); // Index for quick lookup by order
RetrievalRequestSchema.index({ clientId: 1 }); // Index for filtering by client
RetrievalRequestSchema.index({ productId: 1 }); // Index for filtering by product
RetrievalRequestSchema.index({ deliveryBoy: 1 }); // Index for filtering by delivery boy

// Create or retrieve the RetrievalRequest model
const RetrievalRequest =
    (mongoose.models.RetrievalRequest as mongoose.Model<IRetrievalRequest>) ||
    mongoose.model<IRetrievalRequest>("RetrievalRequest", RetrievalRequestSchema);

export default RetrievalRequest;