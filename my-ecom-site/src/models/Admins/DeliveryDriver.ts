import mongoose, { Document, Schema } from "mongoose";

export interface IRegionalDeliveryDriver extends Document {
    driverId: string;           // Unique identifier for the driver
    name: string;
    email: string;
    phoneNumber: string;
    isActive: boolean;          // Whether the driver is active in the system
    createdAt: Date;
    updatedAt: Date;
    region: string;             // Primary operating region (e.g., "Northwest")
    deliveryZones: string[];    // Specific zones within the region (e.g., ["Zone A", "Zone B"])
    vehicle: {
        type: string;           // e.g., "bike", "car", "van"
        licensePlate?: string;  // Optional vehicle identifier
        capacity?: number;      // Max capacity in kg or volume
    };
    availability: {
        day: string;
        startTime: string;
        endTime: string;
    }[];
    status: "available" | "on-delivery" | "off-duty"; // Current status
    deliveryCount: number;      // Total deliveries completed
    averageRating?: number;     // Average customer rating (e.g., 4.5 out of 5)
    lastLocation?: {
        latitude: number;
        longitude: number;
        timestamp: Date;
    };
}

const RegionalDeliveryDriverSchema = new Schema<IRegionalDeliveryDriver>(
    {
        driverId: {
            type: String,
            required: true,
            unique: true,
            match: [/^DRIVER-\d+$/, "Driver ID must follow the format DRIVER-<number>"],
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
        region: {
            type: String,
            required: true,
        },
        deliveryZones: {
            type: [String], // Array of zone names
            required: true,
            validate: {
                validator: (zones: string[]) => zones.length > 0,
                message: "At least one delivery zone is required",
            },
        },
        vehicle: {
            type: {
                type: String,
                enum: ["bike", "scooter", "car", "van", "truck"],
                required: true,
            },
            licensePlate: {
                type: String,
                sparse: true, // Allows null/undefined but enforces uniqueness when present
                unique: true,
            },
            capacity: {
                type: Number,
                min: [0, "Capacity cannot be negative"],
            },
        },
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
            enum: ["available", "on-delivery", "off-duty"],
            default: "off-duty",
        },
        deliveryCount: {
            type: Number,
            default: 0,
            min: [0, "Delivery count cannot be negative"],
        },
        averageRating: {
            type: Number,
            min: [0, "Rating cannot be negative"],
            max: [5, "Rating cannot exceed 5"],
        },
        lastLocation: {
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
RegionalDeliveryDriverSchema.index({ region: 1, "deliveryZones": 1 }); // For regional/zone-based lookups
RegionalDeliveryDriverSchema.index({ status: 1 });                    // For finding available drivers
RegionalDeliveryDriverSchema.index({ "vehicle.type": 1 });            // For vehicle-based filtering
RegionalDeliveryDriverSchema.index(
    { "lastLocation.latitude": 1, "lastLocation.longitude": 1 }        // For geospatial queries
);

const RegionalDeliveryDriver =
    mongoose.models.RegionalDeliveryDriver ||
    mongoose.model<IRegionalDeliveryDriver>("RegionalDeliveryDriver", RegionalDeliveryDriverSchema);

export default RegionalDeliveryDriver;