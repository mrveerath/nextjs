import mongoose, { Document, Schema } from "mongoose";

export interface ISecurityGuard extends Document {
    isActive: boolean;          // Whether the guard is active in the system
    createdAt: Date;
    updatedAt: Date;
    assignment: {
        type: "head-office" | "regional-office" | "warehouse"; // Guard role
        region: string;         // e.g., "Northeast"
        location: string;       // e.g., "Head Office A", "Regional Office B", "Warehouse C"
        department?: string;    // Optional, e.g., "Inventory" (mostly for warehouse guards)
    };
    certifications: string[];   // e.g., ["Firearms", "First Aid", "CCTV Monitoring"]
    shiftSchedule: {
        day: string;
        startTime: string;
        endTime: string;
    }[];
    status: "on-duty" | "off-duty" | "on-break"; // Current duty status
    patrolCount: number;        // Total patrols completed
    incidentReports: {
        date: Date;
        description: string;
        resolved: boolean;
    }[];
    lastCheckIn?: {
        location: string;       // e.g., "Gate 1", "Main Entrance"
        latitude?: number;
        longitude?: number;
        timestamp: Date;
    };
}

const SecurityGuardSchema = new Schema<ISecurityGuard>(
    {

        isActive: {
            type: Boolean,
            default: true,
        },
        assignment: {
            type: {
                type: String,
                enum: ["head-office", "regional-office", "warehouse"],
                required: true,
            },
            region: {
                type: String,
                required: true,
            },
            location: {
                type: String,
                required: true, // e.g., "Head Office A", "Regional Office B", "Warehouse C"
            },
            department: {
                type: String, // Optional, e.g., "Shipping" within a warehouse
            },
        },
        certifications: {
            type: [String], // e.g., ["Firearms", "First Aid"]
            required: true,
            validate: {
                validator: (certs: string[]) => certs.length > 0,
                message: "At least one certification is required",
            },
        },
        shiftSchedule: [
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
                    required: true,
                },
                startTime: {
                    type: String,
                    required: true,
                    match: [/^([01]\d|2[0-3]):([0-5]\d)$/, "Use HH:MM 24-hour format (e.g., 09:00)"],
                },
                endTime: {
                    type: String,
                    required: true,
                    match: [/^([01]\d|2[0-3]):([0-5]\d)$/, "Use HH:MM 24-hour format (e.g., 17:00)"],
                },
            },
        ],
        status: {
            type: String,
            enum: ["on-duty", "off-duty", "on-break"],
            default: "off-duty",
        },
        patrolCount: {
            type: Number,
            default: 0,
            min: [0, "Patrol count cannot be negative"],
        },
        incidentReports: [
            {
                date: {
                    type: Date,
                    default: Date.now,
                },
                description: {
                    type: String,
                    required: true,
                    maxlength: [1000, "Description cannot exceed 1000 characters"],
                },
                resolved: {
                    type: Boolean,
                    default: false,
                },
            },
        ],
        lastCheckIn: {
            location: {
                type: String, // e.g., "Main Entrance", "Gate 2"
            },
            latitude: {
                type: Number,
                min: [-90, "Latitude must be between -90 and 90"],
                max: [90, "Latitude must be between -90 and 90"],
            },
            longitude: {
                type: Number,
                min: [-180, "Longitude must be between -180 and 180"],
                max: [180, "Longitude must be between -180 and 180"],
            },
            timestamp: {
                type: Date,
                default: Date.now,
            },
        },
    },
    { timestamps: true } // Automatically manages createdAt and updatedAt
);

// Indexes for efficient queries
SecurityGuardSchema.index({ "assignment.type": 1, "assignment.region": 1 }); // For role/region lookups
SecurityGuardSchema.index({ "assignment.location": 1 });                    // For specific location lookups
SecurityGuardSchema.index({ status: 1 });                                  // For finding on-duty guards
SecurityGuardSchema.index({ "certifications": 1 });                        // For filtering by certifications
SecurityGuardSchema.index(
    { "lastCheckIn.latitude": 1, "lastCheckIn.longitude": 1 }              // For geospatial queries
);

const SecurityGuard =
    mongoose.models.SecurityGuard ||
    mongoose.model<ISecurityGuard>("SecurityGuard", SecurityGuardSchema);

export default SecurityGuard;