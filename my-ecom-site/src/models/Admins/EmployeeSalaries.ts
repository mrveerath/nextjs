import mongoose, { Document, Schema } from "mongoose";

export interface IEmployeeSalary extends Document {
    salaryId: string;           // Unique identifier for the salary record
    employeeId: string;         // Reference to the employee (e.g., workerId, managerId, guardId)
    employeeType: string;       // Type of employee (e.g., "Worker", "WarehouseManager", "SecurityGuard")
    baseSalary: number;         // Base salary amount
    period: {
        type: "monthly" | "bi-weekly" | "weekly"; // Payment frequency
        startDate: Date;
        endDate: Date;
    };
    bonuses?: {
        amount: number;
        reason: string;         // e.g., "Performance Bonus", "Holiday Bonus"
    }[];
    deductions?: {
        amount: number;
        reason: string;         // e.g., "Tax", "Insurance"
    }[];
    overtimePay?: number;       // Additional pay for overtime hours
    netSalary: number;          // Calculated net salary (base + bonuses - deductions + overtime)
    status: "pending" | "paid" | "disputed"; // Payment status
    paymentDate?: Date;         // Date of payment (if paid)
    createdAt: Date;
    updatedAt: Date;
    notes?: string;             // Optional notes (e.g., "Delayed due to bank holiday")
}

const EmployeeSalarySchema = new Schema<IEmployeeSalary>(
    {
        salaryId: {
            type: String,
            required: true,
            unique: true,
            match: [/^SAL-\d+$/, "Salary ID must follow the format SAL-<number>"],
        },
        employeeId: {
            type: String,
            required: true,
            index: true, // Index for quick lookups by employee
        },
        employeeType: {
            type: String,
            required: true,
            enum: ["Worker", "WarehouseManager", "SecurityGuard", "RegionalAccountant", "DeliveryDriver"], // Add more as needed
        },
        baseSalary: {
            type: Number,
            required: true,
            min: [0, "Base salary cannot be negative"],
        },
        period: {
            type: {
                type: String,
                enum: ["monthly", "bi-weekly", "weekly"],
                required: true,
            },
            startDate: {
                type: Date,
                required: true,
            },
            endDate: {
                type: Date,
                required: true,
            },
        },
        bonuses: [
            {
                amount: {
                    type: Number,
                    required: true,
                    min: [0, "Bonus amount cannot be negative"],
                },
                reason: {
                    type: String,
                    required: true,
                    maxlength: [100, "Reason cannot exceed 100 characters"],
                },
            },
        ],
        deductions: [
            {
                amount: {
                    type: Number,
                    required: true,
                    min: [0, "Deduction amount cannot be negative"],
                },
                reason: {
                    type: String,
                    required: true,
                    maxlength: [100, "Reason cannot exceed 100 characters"],
                },
            },
        ],
        overtimePay: {
            type: Number,
            default: 0,
            min: [0, "Overtime pay cannot be negative"],
        },
        netSalary: {
            type: Number,
            required: true,
            min: [0, "Net salary cannot be negative"],
        },
        status: {
            type: String,
            enum: ["pending", "paid", "disputed"],
            default: "pending",
        },
        paymentDate: {
            type: Date,
        },
        notes: {
            type: String,
            maxlength: [500, "Notes cannot exceed 500 characters"],
        },
    },
    { timestamps: true } // Automatically manages createdAt and updatedAt
);

// Pre-save hook to calculate netSalary
EmployeeSalarySchema.pre("save", function (next) {
    const doc = this as IEmployeeSalary;
    const totalBonuses = doc.bonuses?.reduce((sum, b) => sum + b.amount, 0) || 0;
    const totalDeductions = doc.deductions?.reduce((sum, d) => sum + d.amount, 0) || 0;
    doc.netSalary = doc.baseSalary + totalBonuses - totalDeductions + (doc.overtimePay || 0);
    next();
});

// Indexes for efficient queries
EmployeeSalarySchema.index({ employeeId: 1, "period.startDate": 1 }); // For employee salary history
EmployeeSalarySchema.index({ status: 1 });                           // For payment status filtering
EmployeeSalarySchema.index({ paymentDate: 1 });                      // For paid salary lookups

const EmployeeSalary =
    mongoose.models.EmployeeSalary ||
    mongoose.model<IEmployeeSalary>("EmployeeSalary", EmployeeSalarySchema);

export default EmployeeSalary;