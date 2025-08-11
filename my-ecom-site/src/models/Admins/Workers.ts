import mongoose, { Document, Schema } from "mongoose";

export interface IWorker extends Document {
    workerId: string;           // Unique identifier for the worker
    name: string;
    email?: string;             // Optional, as not all workers may have email
    phoneNumber: string;
    isActive: boolean;          // Whether the worker is active in the system
    createdAt: Date;
    updatedAt: Date;
    assignment: {
        department: string;     // e.g., "Inventory", "Shipping"
        role: string;           // e.g., "Picker", "Loader"
        team?: string;          // Optional team name or ID
    };
    skills: string[];           // e.g., ["Forklift Operation", "Packing"]
    shiftSchedule: {
        day: string;
        startTime: string;
        endTime: string;
    }[];
    status: "on-shift" | "off-shift" | "on-break" | "on-leave"; // Current status
    performance: {
        tasksCompleted: number; // Total tasks completed
        attendanceRate?: number; // Percentage (0-100)
        lastEvaluated: Date;
    };
    incidents: {
        date: Date;
        description: string;
        severity: "minor" | "moderate" | "severe";
    }[];
    emergencyContact?: {
        name: string;
        phoneNumber: string;
    };
}

const WorkerSchema = new Schema<IWorker>(
    {
        workerId: {
            type: String,
            required: true,
            unique: true,
            match: [/^W-\d+$/, "Worker ID must follow the format W-<number>"],
        },
        name: {
            type: String,
            required: true,
        },
        email: {
            type: String,
            unique: true,
            sparse: true, // Allows null/undefined but enforces uniqueness when present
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
        assignment: {
            department: {
                type: String,
                required: true,
            },
            role: {
                type: String,
                required: true,
            },
            team: {
                type: String, // e.g., "Night Shift Team A"
            },
        },
        skills: {
            type: [String], // e.g., ["Packing", "Loading"]
            default: [],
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
            enum: ["on-shift", "off-shift", "on-break", "on-leave"],
            default: "off-shift",
        },
        performance: {
            tasksCompleted: {
                type: Number,
                default: 0,
                min: [0, "Tasks completed cannot be negative"],
            },
            attendanceRate: {
                type: Number,
                min: [0, "Attendance rate cannot be negative"],
                max: [100, "Attendance rate cannot exceed 100"],
            },
            lastEvaluated: {
                type: Date,
                default: Date.now,
            },
        },
        incidents: [
            {
                date: {
                    type: Date,
                    default: Date.now,
                },
                description: {
                    type: String,
                    required: true,
                    maxlength: [500, "Description cannot exceed 500 characters"],
                },
                severity: {
                    type: String,
                    enum: ["minor", "moderate", "severe"],
                    required: true,
                },
            },
        ],
        emergencyContact: {
            name: {
                type: String,
            },
            phoneNumber: {
                type: String,
                match: [/^\+?[1-9]\d{1,14}$/, "Please enter a valid phone number"],
            },
        },
    },
    { timestamps: true } // Automatically manages createdAt and updatedAt
);

// Indexes for efficient queries
WorkerSchema.index({ "assignment.department": 1, "assignment.role": 1 }); // For department/role lookups
WorkerSchema.index({ status: 1 });                                      // For finding active workers
WorkerSchema.index({ "skills": 1 });                                    // For filtering by skills

const Worker =
    mongoose.models.Worker ||
    mongoose.model<IWorker>("Worker", WorkerSchema);

export default Worker;