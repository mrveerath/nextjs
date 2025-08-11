import mongoose, { Document, Schema, Types } from "mongoose";

export interface ISuperAdmin extends Document {
    adminId: string;            // Unique identifier for the super admin
    name: string;
    email: string;
    phoneNumber: string;
    isActive: boolean;          // Whether the admin is active in the system
    createdAt: Date;
    updatedAt: Date;

    // Scope of Oversight
    scope: {
        regions: string[];      // e.g., ["Northeast", "Southeast"]
        warehouses: {
            warehouseId: Types.ObjectId; // Reference to Warehouse
            name: string;           // Embedded for quick access
        }[];
    };

    // Privileges
    privileges: {
        accessLevel: "full" | "regional" | "restricted"; // Scope of control
        permissions: string[];  // e.g., ["manage_users", "edit_inventory", "view_financials"]
    };

    // Security
    security: {
        mfaEnabled: boolean;    // Multi-factor authentication status
        lastLogin: {
            date: Date;
            ipAddress?: string;
        };
        passwordLastUpdated: Date;
    };

    // Oversight Metrics
    oversightMetrics: {
        totalWarehouses: number; // Number of warehouses managed
        totalStaff: number;     // Total staff across all warehouses
        operationalStatusSummary: {
            active: number;
            inactive: number;
            underMaintenance: number;
        };
        lastUpdated: Date;
    };

    // Activity Log
    activityLog: {
        date: Date;
        action: string;         // e.g., "Approved budget", "Updated inventory"
        details: string;
        affectedEntity?: string; // e.g., "WH-001", "User-123"
    }[];

    // Emergency Contact
    emergencyContact?: {
        name: string;
        phoneNumber: string;
    };

    // Additional Features
    notifications: {
        type: "email" | "sms" | "both";
        preferences: string[];  // e.g., ["critical_alerts", "daily_reports"]
    };
    reportsAccess: {
        financial: boolean;
        operational: boolean;
        compliance: boolean;
    };
}

const SuperAdminSchema = new Schema<ISuperAdmin>(
    {
        adminId: {
            type: String,
            required: true,
            unique: true,
            match: [/^SA-\d+$/, "Admin ID must follow the format SA-<number>"],
        },
        name: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            match: [/.+\@.+\..+/, "Please enter a valid email address"],
        },
        phoneNumber: {
            type: String,
            required: true,
            match: [/^\+?[1-9]\d{1,14}$/, "Please enter a valid phone number"],
        },
        isActive: {
            type: Boolean,
            default: true,
        },
        scope: {
            regions: {
                type: [String],
                required: true,
                validate: {
                    validator: (regions: string[]) => regions.length > 0,
                    message: "At least one region is required",
                },
            },
            warehouses: [
                {
                    warehouseId: {
                        type: Schema.Types.ObjectId,
                        ref: "Warehouse",
                        required: true,
                    },
                    name: {
                        type: String,
                        required: true,
                    },
                },
            ],
        },
        privileges: {
            accessLevel: {
                type: String,
                enum: ["full", "regional", "restricted"],
                required: true,
            },
            permissions: {
                type: [String],
                required: true,
                validate: {
                    validator: (perms: string[]) => perms.length > 0,
                    message: "At least one permission is required",
                },
            },
        },
        security: {
            mfaEnabled: {
                type: Boolean,
                default: false,
            },
            lastLogin: {
                date: { type: Date },
                ipAddress: { type: String },
            },
            passwordLastUpdated: {
                type: Date,
                default: Date.now,
            },
        },
        oversightMetrics: {
            totalWarehouses: {
                type: Number,
                default: 0,
                min: [0, "Total warehouses cannot be negative"],
            },
            totalStaff: {
                type: Number,
                default: 0,
                min: [0, "Total staff cannot be negative"],
            },
            operationalStatusSummary: {
                active: { type: Number, default: 0, min: 0 },
                inactive: { type: Number, default: 0, min: 0 },
                underMaintenance: { type: Number, default: 0, min: 0 },
            },
            lastUpdated: {
                type: Date,
                default: Date.now,
            },
        },
        activityLog: [
            {
                date: {
                    type: Date,
                    default: Date.now,
                },
                action: {
                    type: String,
                    required: true,
                },
                details: {
                    type: String,
                    required: true,
                    maxlength: [500, "Details cannot exceed 500 characters"],
                },
                affectedEntity: {
                    type: String,
                },
            },
        ],
        emergencyContact: {
            name: { type: String },
            phoneNumber: { type: String, match: [/^\+?[1-9]\d{1,14}$/] },
        },
        notifications: {
            type: {
                type: String,
                enum: ["email", "sms", "both"],
                default: "email",
            },
            preferences: {
                type: [String],
                default: ["critical_alerts"],
            },
        },
        reportsAccess: {
            financial: { type: Boolean, default: true },
            operational: { type: Boolean, default: true },
            compliance: { type: Boolean, default: true },
        },
    },
    { timestamps: true } // Automatically manages createdAt and updatedAt
);

// Indexes for efficient queries
SuperAdminSchema.index({ "scope.regions": 1 });              // For region-based lookups
SuperAdminSchema.index({ "scope.warehouses.warehouseId": 1 }); // For warehouse lookups
SuperAdminSchema.index({ "privileges.accessLevel": 1 });     // For access level filtering
SuperAdminSchema.index({ "security.lastLogin.date": 1 });    // For login history

const SuperAdmin =
    mongoose.models.SuperAdmin ||
    mongoose.model<ISuperAdmin>("SuperAdmin", SuperAdminSchema);

export default SuperAdmin;