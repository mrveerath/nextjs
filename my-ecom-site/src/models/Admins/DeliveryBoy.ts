import mongoose, { Document, Schema } from "mongoose";

export interface IDeliveryBoy extends Document {
    name: string;
    email: string;
    phoneNumber: string;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    region: string;
    district: string;
    workingDays: number;
    salary: number;
    // New fields
    availability: { day: string; startTime: string; endTime: string }[];
    deliveryCount: number;
    status: "on-duty" | "off-duty" | "on-break";
    vehicleType: string;
    lastLocation?: {
        latitude: number;
        longitude: number;
        timestamp: Date;
    };
    emergencyContact?: {
        name: string;
        phoneNumber: string;
    };
}

const DeliveryBoySchema = new Schema<IDeliveryBoy>(
    {
        name: { type: String, required: true },
        email: {
            type: String,
            required: true,
            unique: true,
            match: [/.+\@.+\..+/, "Please enter a valid email"],
        },
        phoneNumber: {
            type: String,
            required: true,
            match: [/^\+?[1-9]\d{1,14}$/, "Please enter a valid phone number"],
        },
        isActive: { type: Boolean, default: true },
        region: { type: String, required: true },
        district: { type: String, required: true },
        workingDays: {
            type: Number,
            required: true,
            min: [0, "Working days cannot be negative"],
        },
        salary: {
            type: Number,
            required: true,
            min: [0, "Salary cannot be negative"],
        },
        // New fields
        availability: [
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
                startTime: { type: String, required: true }, // e.g., "09:00"
                endTime: { type: String, required: true },   // e.g., "17:00"
            },
        ],
        deliveryCount: {
            type: Number,
            default: 0,
            min: [0, "Delivery count cannot be negative"],
        },
        status: {
            type: String,
            enum: ["on-duty", "off-duty", "on-break"],
            default: "off-duty",
        },
        vehicleType: {
            type: String,
            enum: ["bike", "scooter", "car", "van", "on-foot"],
            required: true,
        },
        lastLocation: {
            latitude: { type: Number },
            longitude: { type: Number },
            timestamp: { type: Date, default: Date.now },
        },
        emergencyContact: {
            name: { type: String },
            phoneNumber: {
                type: String,
                match: [/^\+?[1-9]\d{1,14}$/, "Please enter a valid phone number"],
            },
        },
    },
    { timestamps: true }
);

// Indexes for frequent queries
DeliveryBoySchema.index({ region: 1, district: 1 }); // Compound index for region+district queries
DeliveryBoySchema.index({ status: 1 });              // For finding available delivery boys
DeliveryBoySchema.index({ "lastLocation.latitude": 1, "lastLocation.longitude": 1 }); // Geospatial queries

const DeliveryBoy =
    mongoose.models.DeliveryBoy ||
    mongoose.model<IDeliveryBoy>("DeliveryBoy", DeliveryBoySchema);

export default DeliveryBoy;