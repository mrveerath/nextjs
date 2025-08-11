import mongoose, { Document, Schema, Types } from "mongoose";
import { IAssets } from "./schemas/Assets"; // Assuming this defines warehouse assets
import { IAddress, ICo_Ordinates, IContacts, IRegions } from "./Company"; // Assuming this defines contact info (phone, email)
import { IIncident_Reports } from "./schemas/Incident.reports"; // Assuming this defines incident reports
import { ISafety_Records } from "./schemas/Safety.records"; // Assuming this defines safety records
import { IWorker } from "./Admins/Workers"; // Assuming this defines worker details
import { IRetrievalRequest } from "./schemas/Retrival";
import { I_Inventory } from "./inventrylog.model";

// Main Warehouse Interface
export interface IWarehouse extends Document {
    name: string; // Name of the warehouse (e.g., "North Region Warehouse")
    headRegion: Types.ObjectId | IRegions; // Main region it operates under (e.g., "Uttar Pradesh")
    districts: string[]; // Exactly 4 districts under this warehouse
    address:IAddress // Address Of The Warehouse
    location: ICo_Ordinates; // Physical location (e.g., coordinates)
    createdAt: Date; // Auto-generated creation date
    updatedAt: Date; // Auto-generated update date
    manager: Types.ObjectId; // Reference to the warehouse manager
    inventories: Types.ObjectId[] | I_Inventory; // References to inventory items stored
    securityGuards: Types.ObjectId[]; // References to security guards
    deliveryBoys: Types.ObjectId[]; // References to delivery personnel
    workers: IWorker[]; // List of workers employed (embedded)
    assets: IAssets[]; // List of assets like forklifts (embedded)
    operationalStatus: "active" | "inactive" | "under-maintenance"; // Current status
    contact: IContacts; // Contact details (e.g., phone, email)
    safetyRecords: ISafety_Records[]; // Embedded safety inspection logs
    lastInspection?: ISafety_Records; // Most recent safety inspection
    environmentalImpact: {
        energyConsumption: number; // Monthly energy use in kWh
        waterUsage?: number; // Monthly water use in liters (optional)
        carbonFootprint?: number; // Annual CO2e in kg (optional)
        renewableEnergyPercentage?: number; // % of energy from renewables (optional)
    };
    storageCapacity: {
        maxVolume: number; // Total volume capacity in cubic meters
        maxWeight: number; // Total weight capacity in kg
        currentVolume: number; // Current volume used
        currentWeight: number; // Current weight used
        utilizationPercentage: number; // % of volume used (auto-calculated)
    };
    zones: {
        name: string; // Zone name (e.g., "Zone A")
        type: "general" | "cold" | "hazardous" | "high-value"; // Zone type
        capacity: number; // Zone capacity in cubic meters
        currentLoad: number; // Current usage in cubic meters
    }[]; // Warehouse zones for organization
    incidentReports: IIncident_Reports[]; // Embedded incident logs
    maintenanceSchedule: {
        nextMaintenanceDate: Date; // Next scheduled maintenance
        frequency: "weekly" | "monthly" | "quarterly" | "yearly"; // How often
        lastMaintenanceDate?: Date; // Last maintenance (optional)
    },
    retrivalProducts:IRetrievalRequest[]
}

// Warehouse Schema Definition
const WarehouseSchema = new Schema<IWarehouse | any>(
    {
        name: {
            type: String,
            required: true
        }, // Unique name for the warehouse
        headRegion: {
            type: Schema.Types.ObjectId,
            ref:"Region",
            required: true
        }, // Region it belongs to
        districts: {
            type: [String],
            required: true,
            validate: {
                validator: (d: string[]) => d.length === 4, // Must have exactly 4 districts
                message: "Each warehouse must cover exactly 4 districts",
            },
        },
        manager: {
            type: Types.ObjectId,
            ref: "WarehouseManager", // Links to WarehouseManager collection
            required: true,
        },
        inventories: [
            {
                type: Types.ObjectId,
                ref: "Inventory"
            }
        ], // References to stored items
        securityGuards: [
            {
                type: Types.ObjectId,
                ref: "SecurityGuard"
            }
        ], // References to guards
        deliveryBoys: [
            {
                type: Types.ObjectId,
                ref: "DeliveryBoy"
            }
        ], // References to delivery staff
        workers: [
            {
                type: Schema.Types.Mixed,
                required: true
            }
        ], // Embedded worker details (assumes IWorker structure)
        assets: [
            {
                type: Schema.Types.Mixed,
                required: true
            }
        ], // Embedded assets (assumes IAssets structure)
        operationalStatus: {
            type: String,
            enum: ["active", "inactive", "under-maintenance"], // Warehouse status
            default: "active",
        },
        address:{
            street:{
                type:String,
                required:true
            },
            city:{
                type:String,
                required:true
            },
            state:{
                type:String,
                required:true
            },
            country:{
                type:String,
                required:true
            },
            postalCode:{
                type:String,
                required:true
            }
        }, //Warehouse address
        contact: {
            type: Schema.Types.Mixed,
            required: true
        }, // Embedded contact info (assumes IContacts structure)
        location: {
            type: Schema.Types.Mixed,
            required: true
        }, // Embedded location (assumes ILocation structure)
        safetyRecords: [
            {
                type: Schema.Types.Mixed,
                default: []
            }
        ], // Embedded safety logs (assumes ISafety_Records)
        lastInspection: { type: Schema.Types.Mixed }, // Last safety record (optional)
        environmentalImpact: {
            energyConsumption: {
                type: Number,
                required: true,
                min: 0
            }, // Required energy usage
            waterUsage: {
                type: Number,
                min: 0
            }, // Optional water usage
            carbonFootprint: {
                type: Number,
                min: 0
            }, // Optional carbon footprint
            renewableEnergyPercentage: {
                type: Number,
                min: 0,
                max: 100
            }, // Optional renewable %
        },
        storageCapacity: {
            maxVolume: {
                type: Number,
                required: true,
                min: 0
            }, // Max space in m³
            maxWeight: {
                type: Number,
                required: true,
                min: 0
            }, // Max weight in kg
            currentVolume: {
                type: Number,
                default: 0,
                min: 0
            }, // Current space used
            currentWeight: {
                type: Number,
                default: 0,
                min: 0
            }, // Current weight used
            utilizationPercentage: {
                type: Number,
                default: 0,
                min: 0,
                max: 100
            }, // % space used
        },
        zones: [
            {
                name: { type: String, required: true }, // Zone identifier
                type: {
                    type: String,
                    enum: ["general", "cold", "hazardous", "high-value"], // Zone category
                    required: true,
                },
                capacity: {
                    type: Number,
                    required: true,
                    min: 0
                }, // Zone max capacity
                currentLoad: {
                    type: Number,
                    default: 0,
                    min: 0
                }, // Zone current usage
            },
        ],
        incidentReports: [
            {
                type: Schema.Types.Mixed,
                default: []
            }
        ], // Embedded incidents (assumes IIncident_Reports)
        maintenanceSchedule: {
            nextMaintenanceDate: {
                type: Date,
                required: true
            }, // Next maintenance date
            frequency: {
                type: String,
                enum: ["weekly", "monthly", "quarterly", "yearly"], // Maintenance frequency
                required: true,
            },
            lastMaintenanceDate: {
                type: Date
            }, // Last maintenance (optional)
        },
        retrivalProducts:[
            {
                type:Schema.Types.ObjectId,
                ref:"RetrievalRequest"
            }
        ]
    },
    { timestamps: true } // Adds createdAt and updatedAt automatically
);

// Pre-save hook to calculate utilization percentage
WarehouseSchema.pre("save", function (next) {
    const warehouse = this as IWarehouse | any;
    if (warehouse.storageCapacity) {
        warehouse.storageCapacity.utilizationPercentage =
            (warehouse.storageCapacity.currentVolume / warehouse.storageCapacity.maxVolume) * 100;
    }
    next();
});

// Indexes for efficient queries
WarehouseSchema.index({ headRegion: 1, districts: 1 }); // Query by region and districts
WarehouseSchema.index({ manager: 1 }); // Query by manager
WarehouseSchema.index({ operationalStatus: 1 }); // Query by status

// Model Creation
const Warehouse =
    mongoose.models.Warehouse || mongoose.model<IWarehouse>("Warehouse", WarehouseSchema);

export default Warehouse;