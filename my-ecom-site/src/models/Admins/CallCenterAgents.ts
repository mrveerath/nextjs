import mongoose, { Document, Schema, Types } from "mongoose";
import { IPerson } from "../schemas/Person";

// Interface for the CallCenterAgent document
export interface ICallCenterAgent extends Document {
    personDetail: IPerson | Types.ObjectId;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    region: string;
    shiftSchedule?: { day: string; startTime: string; endTime: string }[];
    callCount: number;
    chatCount: number;
    returnCount: number;
    status: "available" | "on-call" | "on-chat" | "processing-return" | "offline";
    languages: string[];
    userId: string;
    password: string;
    lastLogin?: Date;
    performanceMetrics?: {
        avgCallResolutionTime: number;
        avgChatResolutionTime: number;
        avgReturnProcessingTime: number;
        customerSatisfactionScore: number;
    };
    assignedRegions?: string[];
    taskHistory: {
        taskType: 
            | "call" 
            | "chat" 
            | "return" 
            | "refund" 
            | "escalation" 
            | "inquiry" 
            | "other";
        description?: string;
        timestamp: Date;
        duration?: number; // In minutes
        outcome?: "resolved" | "pending" | "escalated" | "failed";
        customerId?: Types.ObjectId | string; // Reference to customer if applicable
    }[];
}

// Define the schema
const CallCenterAgentSchema = new Schema<ICallCenterAgent>(
    {
        personDetail: {
            type: Types.ObjectId,
            ref: "Person",
            required: true,
        },
        isActive: {
            type: Boolean,
            default: true,
        },
        region: {
            type: String,
            required: true,
            index: true,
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
                    match: /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/,
                },
                endTime: {
                    type: String,
                    required: true,
                    match: /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/,
                },
            },
        ],
        callCount: {
            type: Number,
            default: 0,
            min: [0, "Call count cannot be negative"],
        },
        chatCount: {
            type: Number,
            default: 0,
            min: [0, "Chat count cannot be negative"],
        },
        returnCount: {
            type: Number,
            default: 0,
            min: [0, "Return count cannot be negative"],
        },
        status: {
            type: String,
            enum: ["available", "on-call", "on-chat", "processing-return", "offline"],
            default: "offline",
        },
        languages: {
            type: [String],
            required: true,
            default: ["English"],
            validate: {
                validator: (v: string[]) => v.length > 0,
                message: "At least one language must be specified",
            },
        },
        userId: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },
        password: {
            type: String,
            required: true,
            minlength: [8, "Password must be at least 8 characters"],
        },
        lastLogin: {
            type: Date,
            default: null,
        },
        performanceMetrics: {
            avgCallResolutionTime: {
                type: Number,
                default: 0,
                min: [0, "Resolution time cannot be negative"],
            },
            avgChatResolutionTime: {
                type: Number,
                default: 0,
                min: [0, "Resolution time cannot be negative"],
            },
            avgReturnProcessingTime: {
                type: Number,
                default: 0,
                min: [0, "Processing time cannot be negative"],
            },
            customerSatisfactionScore: {
                type: Number,
                default: 0,
                min: 0,
                max: 5,
            },
        },
        assignedRegions: {
            type: [String],
            default: [],
        },
        taskHistory: [
            {
                taskType: {
                    type: String,
                    enum: [
                        "call",         // Phone support
                        "chat",         // Live chat support
                        "return",       // Processing a return request
                        "refund",       // Issuing a refund
                        "escalation",   // Escalating an issue to a supervisor
                        "inquiry",      // General customer question
                        "other",        // Miscellaneous tasks
                    ],
                    required: true,
                },
                description: {
                    type: String,
                    trim: true,
                    maxlength: [500, "Description cannot exceed 500 characters"],
                },
                timestamp: {
                    type: Date,
                    default: Date.now,
                    required: true,
                },
                duration: {
                    type: Number, // In minutes
                    min: [0, "Duration cannot be negative"],
                },
                outcome: {
                    type: String,
                    enum: ["resolved", "pending", "escalated", "failed"],
                    default: "pending",
                },
                customerId: {
                    type: Types.ObjectId || String, // Adjust based on your customer model
                    ref: "Customer", // Assuming you have a Customer model
                    required: false,
                },
            },
        ],
    },
    { timestamps: true }
);

// Add indexes for frequent queries
CallCenterAgentSchema.index({ region: 1, status: 1 });
CallCenterAgentSchema.index({ userId: 1 });
CallCenterAgentSchema.index({ languages: 1 });
CallCenterAgentSchema.index({ "taskHistory.timestamp": 1 }); // For querying tasks by time

// Pre-save hook to update counts based on taskHistory (optional)
CallCenterAgentSchema.pre("save", function (next) {
    const agent = this as ICallCenterAgent;
    if (agent.taskHistory && agent.taskHistory.length > 0) {
        agent.callCount = agent.taskHistory.filter(t => t.taskType === "call").length;
        agent.chatCount = agent.taskHistory.filter(t => t.taskType === "chat").length;
        agent.returnCount = agent.taskHistory.filter(t => t.taskType === "return" || t.taskType === "refund").length;
    }
    next();
});

// Model creation
const CallCenterAgent =
    mongoose.models.CallCenterAgent ||
    mongoose.model<ICallCenterAgent>("CallCenterAgent", CallCenterAgentSchema);

export default CallCenterAgent;