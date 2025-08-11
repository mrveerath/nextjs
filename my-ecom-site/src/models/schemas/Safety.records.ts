import mongoose, { Document, Schema, Types } from "mongoose";

// Interface for Safety Records
export interface ISafety_Records extends Document {
    date: Date;
    inspectionType: string; // e.g., "fire-safety", "equipment", "structural"
    description: string;
    inspectionBy: Types.ObjectId; // Reference to WarehouseManager
    problemResolved: string[]; // List of resolved issues
    severity: "low" | "medium" | "high"; // Severity of the inspection findings
}

// Safety Records Schema Definition
const SafetyRecordsSchema = new Schema<ISafety_Records | any>(
    {
        date: {
            type: Date,
            required: true,
            default: Date.now, // Auto-set to current date
        },
        inspectionType: {
            type: String,
            required: true,
            enum: ["fire-safety", "equipment", "structural", "other"], // Simple predefined types
        },
        description: {
            type: String,
            required: true,
            maxlength: [500, "Description cannot exceed 500 characters"], // Keep it short
        },
        inspectionBy: {
            type: Types.ObjectId,
            ref: "WarehouseManager", // Reference to WarehouseManager collection
            required: true,
        },
        problemResolved: {
            type: [String], // Array of resolved issues
            default: [], // Empty by default
        },
        severity: {
            type: String,
            enum: ["low", "medium", "high"],
            required: true,
            default: "low", // Default severity
        },
    },
    {
        timestamps: true, // Adds createdAt and updatedAt
    }
);

// Indexes for Efficient Queries
SafetyRecordsSchema.index({ date: -1 }); // Sort by date descending
SafetyRecordsSchema.index({ inspectionBy: 1 }); // Query by manager (fixed from "inspectionBy.managerId")

// Model Creation
const SafetyRecords =
    mongoose.models.SafetyRecords ||
    mongoose.model<ISafety_Records>("SafetyRecords", SafetyRecordsSchema);

export default SafetyRecords;