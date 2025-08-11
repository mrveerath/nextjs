import mongoose, { Document, Schema, Types } from "mongoose";

export interface IEmployeeLeave extends Document {
    leaveId: string;            // Unique identifier for the leave record
    employeeId: Types.ObjectId; // Reference to the employee (e.g., Worker, Manager, etc.)
    employeeType: string;       // Type of employee (e.g., "Worker", "WarehouseManager")
    warehouseId: Types.ObjectId; // Reference to the Warehouse
    leaveType: string;          // e.g., "Sick", "Vacation", "Maternity"
    startDate: Date;            // Leave start date
    endDate: Date;              // Leave end date
    duration: number;           // Duration in days (calculated)
    status: "pending" | "approved" | "rejected" | "cancelled"; // Leave status
    reason: string;             // Reason for the leave
    appliedDate: Date;          // Date the leave was requested
    approvedBy?: {
        adminId: Types.ObjectId; // Reference to SuperAdmin or WarehouseManager
        name: string;
    };                          // Who approved/rejected the leave (optional)
    approvedDate?: Date;        // Date of approval/rejection
    createdAt: Date;
    updatedAt: Date;
    notes?: string;             // Optional notes (e.g., "Doctor’s note provided")
    leaveBalance?: {
        annual: number;         // Remaining annual leave days
        sick: number;           // Remaining sick leave days
        other: number;          // Remaining other leave days (e.g., maternity)
        lastUpdated: Date;
    };                          // Optional leave balance tracking
}

const EmployeeLeaveSchema = new Schema<IEmployeeLeave>(
    {
        leaveId: {
            type: String,
            required: true,
            unique: true,
            match: [/^LV-\d+$/, "Leave ID must follow the format LV-<number>"],
        },
        employeeId: {
            type: Schema.Types.ObjectId,
            required: true,
            index: true, // Index for quick lookups by employee
        },
        employeeType: {
            type: String,
            required: true,
            enum: [
                "Worker",
                "WarehouseManager",
                "SecurityGuard",
                "RegionalDeliveryDriver",
                "SuperAdmin",
            ], // Add more employee types as needed
        },
        warehouseId: {
            type: Schema.Types.ObjectId,
            ref: "Warehouse",
            required: true,
        },
        leaveType: {
            type: String,
            required: true,
            enum: [
                "Sick",
                "Vacation",
                "Maternity",
                "Paternity",
                "Bereavement",
                "Unpaid",
                "Other",
            ],
        },
        startDate: {
            type: Date,
            required: true,
        },
        endDate: {
            type: Date,
            required: true,
        },
        duration: {
            type: Number,
            required: true,
            min: [1, "Duration must be at least 1 day"],
        },
        status: {
            type: String,
            enum: ["pending", "approved", "rejected", "cancelled"],
            default: "pending",
        },
        reason: {
            type: String,
            required: true,
            maxlength: [500, "Reason cannot exceed 500 characters"],
        },
        appliedDate: {
            type: Date,
            required: true,
            default: Date.now,
        },
        approvedBy: {
            adminId: {
                type: Schema.Types.ObjectId,
                refPath: "approvedByModel", // Dynamic reference to SuperAdmin or WarehouseManager
            },
            name: {
                type: String,
            },
        },
        approvedByModel: {
            type: String,
            enum: ["SuperAdmin", "WarehouseManager"],
        },
        approvedDate: {
            type: Date,
        },
        notes: {
            type: String,
            maxlength: [1000, "Notes cannot exceed 1000 characters"],
        },
        leaveBalance: {
            annual: {
                type: Number,
                default: 20, // Example default annual leave entitlement
                min: [0, "Annual leave balance cannot be negative"],
            },
            sick: {
                type: Number,
                default: 10, // Example default sick leave entitlement
                min: [0, "Sick leave balance cannot be negative"],
            },
            other: {
                type: Number,
                default: 5, // Example default for other leave types
                min: [0, "Other leave balance cannot be negative"],
            },
            lastUpdated: {
                type: Date,
                default: Date.now,
            },
        },
    },
    { timestamps: true } // Automatically manages createdAt and updatedAt
);

// Pre-save hook to calculate duration and validate dates
EmployeeLeaveSchema.pre("save", function (next) {
    const doc = this as IEmployeeLeave;

    // Calculate duration in days
    const start = new Date(doc.startDate);
    const end = new Date(doc.endDate);
    const diffTime = end.getTime() - start.getTime();
    doc.duration = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; // Include both start and end days

    // Validate endDate is after startDate
    if (end < start) {
        return next(new Error("End date must be after start date"));
    }

    // Update leave balance (example logic, adjust as needed)
    if (doc.status === "approved" && !doc.isModified("leaveBalance")) {
        if (doc.leaveType === "Vacation") {
            doc.leaveBalance!.annual -= doc.duration;
        } else if (doc.leaveType === "Sick") {
            doc.leaveBalance!.sick -= doc.duration;
        } else if (["Maternity", "Paternity", "Bereavement"].includes(doc.leaveType)) {
            doc.leaveBalance!.other -= doc.duration;
        }
        doc.leaveBalance!.lastUpdated = new Date();
    }

    next();
});

// Indexes for efficient queries
EmployeeLeaveSchema.index({ employeeId: 1, startDate: 1 }); // For employee leave history
EmployeeLeaveSchema.index({ warehouseId: 1 });             // For warehouse-specific leaves
EmployeeLeaveSchema.index({ status: 1 });                 // For status filtering
EmployeeLeaveSchema.index({ leaveType: 1 });              // For leave type analysis

const EmployeeLeave =
    mongoose.models.EmployeeLeave ||
    mongoose.model<IEmployeeLeave>("EmployeeLeave", EmployeeLeaveSchema);

export default EmployeeLeave;