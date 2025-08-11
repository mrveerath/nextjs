import mongoose, { Document, Schema, Types } from "mongoose";
import { IPerson } from "../schemas/Person";
import { IRegions } from "../Company";

export interface IAccountant extends Document {
    personDetail: IPerson;        // Links to personal details
    isActive: boolean;            // Indicates if the accountant is active
    createdAt: Date;              // Auto-managed creation timestamp
    updatedAt: Date;              // Auto-managed update timestamp
    userId: string;               // Login ID
    password: string;             // Password (to be hashed in practice)
    assignedRegion?: IRegions;      // Optional region they manage
    transactionRecords: {         // Financial transactions they process
        transactionId: string;
        type: "credit" | "debit" | "refund" | "adjustment";
        amount: number;
        currency: string;
        date: Date;
        accountId: string;
        description?: string;
    }[];
    managedAccounts: {            // Accounts under their supervision
        accountId: string;
        name: string;
        balance: number;
        lastUpdated: Date;
    }[];
    calculationHistory: {         // Record of financial calculations
        calculationId: string;
        type: "total" | "tax" | "reconciliation" | "projection";
        result: number;
        date: Date;
        notes?: string;
    }[];
    status: "available" | "busy"; // Workload status
    lastReconciliation?: Date;    // Last account reconciliation date
    reportLogs?: {                // Optional logs of generated reports
        reportId: string;
        type: "income" | "balance" | "cash-flow";
        generatedDate: Date;
        fileReference?: string;
    }[];
    salaryOfEmployee: {           // Salary details of the accountant
        amount: number;
        currency: string;
        paymentFrequency: "monthly" | "bi-weekly" | "yearly";
    };
    workingHours: {               // Weekly working schedule
        day: string;
        startTime: string;
        endTime: string;
    }[];
    auditLog: {                   // Log of audits performed or received
        auditId: string;
        type: "internal" | "external" | "self";
        date: Date;
        auditor: string;
        findings?: string;
    }[];
}
const AccountantSchema = new Schema<IAccountant>(
    {
        personDetail: {
            type: Types.ObjectId,
            ref: "Person",
            required: [true, "Person details are required"],
        },
        isActive: {
            type: Boolean,
            default: true,
        },
        userId: {
            type: String,
            required: [true, "User ID is required"],
            unique: true,
        },
        password: {
            type: String,
            required: [true, "Password is required"],
        },
        assignedRegion: {
            type: String,
        },
        transactionRecords: [
            {
                transactionId: {
                    type: String,
                    required: [true, "Transaction ID is required"],
                    unique: true,
                },
                type: {
                    type: String,
                    enum: ["credit", "debit", "refund", "adjustment"],
                    required: [true, "Transaction type is required"],
                },
                amount: {
                    type: Number,
                    required: [true, "Amount is required"],
                    min: [0, "Amount cannot be negative"],
                },
                currency: {
                    type: String,
                    required: [true, "Currency is required"],
                    match: [/^[A-Z]{3}$/, "Use 3-letter ISO currency code (e.g., USD)"],
                    default: "USD",
                },
                date: {
                    type: Date,
                    default: Date.now,
                },
                accountId: {
                    type: String,
                    required: [true, "Account ID is required"],
                },
                description: {
                    type: String,
                    maxlength: [200, "Description cannot exceed 200 characters"],
                },
            },
        ],
        managedAccounts: [
            {
                accountId: {
                    type: String,
                    required: [true, "Account ID is required"],
                },
                name: {
                    type: String,
                    required: [true, "Account name is required"],
                },
                balance: {
                    type: Number,
                    required: [true, "Balance is required"],
                },
                lastUpdated: {
                    type: Date,
                    default: Date.now,
                },
            },
        ],
        calculationHistory: [
            {
                calculationId: {
                    type: String,
                    required: [true, "Calculation ID is required"],
                    unique: true,
                },
                type: {
                    type: String,
                    enum: ["total", "tax", "reconciliation", "projection"],
                    required: [true, "Calculation type is required"],
                },
                result: {
                    type: Number,
                    required: [true, "Result is required"],
                },
                date: {
                    type: Date,
                    default: Date.now,
                },
                notes: {
                    type: String,
                    maxlength: [200, "Notes cannot exceed 200 characters"],
                },
            },
        ],
        status: {
            type: String,
            enum: ["available", "busy"],
            default: "available",
        },
        lastReconciliation: {
            type: Date,
        },
        reportLogs: [
            {
                reportId: {
                    type: String,
                    required: [true, "Report ID is required"],
                    unique: true,
                },
                type: {
                    type: String,
                    enum: ["income", "balance", "cash-flow"],
                    required: [true, "Report type is required"],
                },
                generatedDate: {
                    type: Date,
                    default: Date.now,
                },
                fileReference: {
                    type: String,
                },
            },
        ],
        salaryOfEmployee: {
            amount: {
                type: Number,
                required: [true, "Salary amount is required"],
                min: [0, "Salary cannot be negative"],
            },
            currency: {
                type: String,
                required: [true, "Currency is required"],
                match: [/^[A-Z]{3}$/, "Use 3-letter ISO currency code (e.g., USD)"],
                default: "USD",
            },
            paymentFrequency: {
                type: String,
                enum: ["monthly", "bi-weekly", "yearly"],
                required: [true, "Payment frequency is required"],
                default: "monthly",
            },
        },
        workingHours: [
            {
                day: {
                    type: String,
                    enum: [
                        "Monday",
                        "Tuesday",
                        "Wednesday",
                        "Thursday",
                        "Friday",
                        "Saturday",
                        "Sunday",
                    ],
                    required: [true, "Day is required"],
                },
                startTime: {
                    type: String,
                    required: [true, "Start time is required"],
                    match: [/^([01]\d|2[0-3]):([0-5]\d)$/, "Use HH:MM 24-hour format (e.g., 09:00)"],
                },
                endTime: {
                    type: String,
                    required: [true, "End time is required"],
                    match: [/^([01]\d|2[0-3]):([0-5]\d)$/, "Use HH:MM 24-hour format (e.g., 17:00)"],
                },
            },
        ],
        auditLog: [
            {
                auditId: {
                    type: String,
                    required: [true, "Audit ID is required"],
                    unique: true,
                },
                type: {
                    type: String,
                    enum: ["internal", "external", "self"],
                    required: [true, "Audit type is required"],
                },
                date: {
                    type: Date,
                    default: Date.now,
                },
                auditor: {
                    type: String,
                    required: [true, "Auditor name or ID is required"],
                },
                findings: {
                    type: String,
                    maxlength: [500, "Findings cannot exceed 500 characters"],
                },
            },
        ],
    },
    { timestamps: true }
);

// Indexes for efficient querying
AccountantSchema.index({ assignedRegion: 1 });
AccountantSchema.index({ "transactionRecords.accountId": 1 });
AccountantSchema.index({ "managedAccounts.accountId": 1 });
AccountantSchema.index({ status: 1 });
AccountantSchema.index({ "auditLog.date": 1 }); // For sorting audit logs by date

const Accountant =
    mongoose.models.Accountant ||
    mongoose.model<IAccountant>("Accountant", AccountantSchema);

export default Accountant;