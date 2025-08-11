import mongoose, { Document, Schema, Types } from "mongoose";
import { IPerson } from "../schemas/Person";
import { IRegions, IWarehouse } from "../Company";

export interface IWarehouseManager extends Document {
    personalDetail: IPerson
    isActive: boolean;
    assignedRegion: IRegions
    assignedWarehouse: IWarehouse
    assignedDistricts: string[]
    status: "on-duty" | "off-duty" | "on-leave";
    workingHours: {
        day: string;
        startTime: string;
        endTime: string;
    }[];
    userId: string,
    password: string,
    lastLoggin: Date
}

const WarehouseManagerSchema = new Schema<IWarehouseManager>(
    {
        personalDetail: {
            type: Types.ObjectId,
            ref: "Person"
        },

        isActive: {
            type: Boolean,
            default: true,
        },
        assignedRegion: {
            type: Types.ObjectId,
            ref: "Region"
        },
        assignedWarehouse: {
            type: Types.ObjectId,
            ref: "Warehouse"
        },
        status: {
            type: String,
            enum: ["on-duty", "off-duty", "on-leave"],
            default: "off-duty",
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
    },
    { timestamps: true }
);

// Indexes for efficient queries
WarehouseManagerSchema.index({ "assignment.region": 1, "assignment.warehouses": 1 });
WarehouseManagerSchema.index({ status: 1 });
WarehouseManagerSchema.index({ "certifications": 1 });

const WarehouseManager =
    mongoose.models.WarehouseManager ||
    mongoose.model<IWarehouseManager>("WarehouseManager", WarehouseManagerSchema);

export default WarehouseManager;