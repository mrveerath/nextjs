import mongoose, { Document, Schema, Types } from "mongoose";

export interface IEmployeeAttendance extends Document {
    attendanceId: string;       // Unique identifier for the attendance record
    employeeId: Types.ObjectId; // Reference to the employee (e.g., Worker, Manager, etc.)
    employeeType: string;       // Type of employee (e.g., "Worker", "WarehouseManager")
    warehouseId: Types.ObjectId; // Reference to the Warehouse
    date: Date;                 // Date of the attendance record
    shift: {
        scheduledStart: string; // e.g., "09:00"
        scheduledEnd: string;   // e.g., "17:00"
        actualCheckIn?: string; // e.g., "09:05"
        actualCheckOut?: string;// e.g., "17:10"
    };
    status: "present" | "absent" | "late" | "left-early" | "on-leave"; // Attendance status
    overtimeHours?: number;     // Extra hours worked beyond scheduled end
    absenceReason?: string;     // e.g., "Sick", "Personal Leave"
    createdAt: Date;
    updatedAt: Date;
    notes?: string;             // Optional notes (e.g., "Arrived late due to traffic")
    verifiedBy?: {
        adminId: Types.ObjectId; // Reference to SuperAdmin or WarehouseManager
        name: string;
    };                          // Who verified the record (optional)
}

const EmployeeAttendanceSchema = new Schema<IEmployeeAttendance>(
    {
        attendanceId: {
            type: String,
            required: true,
            unique: true,
            match: [/^ATT-\d+$/, "Attendance ID must follow the format ATT-<number>"],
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
        date: {
            type: Date,
            required: true,
            default: Date.now,
        },
        shift: {
            scheduledStart: {
                type: String,
                required: true,
                match: [/^([01]\d|2[0-3]):([0-5]\d)$/, "Use HH:MM 24-hour format (e.g., 09:00)"],
            },
            scheduledEnd: {
                type: String,
                required: true,
                match: [/^([01]\d|2[0-3]):([0-5]\d)$/, "Use HH:MM 24-hour format (e.g., 17:00)"],
            },
            actualCheckIn: {
                type: String,
                match: [/^([01]\d|2[0-3]):([0-5]\d)$/, "Use HH:MM 24-hour format (e.g., 09:05)"],
            },
            actualCheckOut: {
                type: String,
                match: [/^([01]\d|2[0-3]):([0-5]\d)$/, "Use HH:MM 24-hour format (e.g., 17:10)"],
            },
        },
        status: {
            type: String,
            enum: ["present", "absent", "late", "left-early", "on-leave"],
            required: true,
            default: "absent",
        },
        overtimeHours: {
            type: Number,
            min: [0, "Overtime hours cannot be negative"],
            default: 0,
        },
        absenceReason: {
            type: String,
            maxlength: [200, "Reason cannot exceed 200 characters"],
        },
        notes: {
            type: String,
            maxlength: [500, "Notes cannot exceed 500 characters"],
        },
        verifiedBy: {
            adminId: {
                type: Schema.Types.ObjectId,
                refPath: "verifiedByModel", // Dynamic reference to SuperAdmin or WarehouseManager
            },
            name: {
                type: String,
            },
        },
        verifiedByModel: {
            type: String,
            enum: ["SuperAdmin", "WarehouseManager"],
        },
    },
    { timestamps: true } // Automatically manages createdAt and updatedAt
);

// Pre-save hook to calculate overtime and status
EmployeeAttendanceSchema.pre("save", function (next) {
    const doc = this as IEmployeeAttendance;

    if (doc.shift.actualCheckIn && doc.shift.actualCheckOut) {
        const [startH, startM] = doc.shift.scheduledStart.split(":").map(Number);
        const [endH, endM] = doc.shift.scheduledEnd.split(":").map(Number);
        const [checkInH, checkInM] = doc.shift.actualCheckIn.split(":").map(Number);
        const [checkOutH, checkOutM] = doc.shift.actualCheckOut.split(":").map(Number);

        const scheduledStartMins = startH * 60 + startM;
        const scheduledEndMins = endH * 60 + endM;
        const actualCheckInMins = checkInH * 60 + checkInM;
        const actualCheckOutMins = checkOutH * 60 + checkOutM;

        // Calculate overtime
        if (actualCheckOutMins > scheduledEndMins) {
            doc.overtimeHours = (actualCheckOutMins - scheduledEndMins) / 60;
        }

        // Determine status
        if (actualCheckInMins > scheduledStartMins + 15) { // Late if more than 15 mins late
            doc.status = "late";
        } else if (actualCheckOutMins < scheduledEndMins - 15) { // Left early if more than 15 mins early
            doc.status = "left-early";
        } else {
            doc.status = "present";
        }
    } else if (doc.absenceReason) {
        doc.status = "on-leave";
    }

    next();
});

// Indexes for efficient queries
EmployeeAttendanceSchema.index({ employeeId: 1, date: 1 }); // For employee attendance history
EmployeeAttendanceSchema.index({ warehouseId: 1 });         // For warehouse-specific attendance
EmployeeAttendanceSchema.index({ status: 1 });             // For status filtering
EmployeeAttendanceSchema.index({ date: 1 });               // For date-based queries

const EmployeeAttendance =
    mongoose.models.EmployeeAttendance ||
    mongoose.model<IEmployeeAttendance>("EmployeeAttendance", EmployeeAttendanceSchema);

export default EmployeeAttendance;