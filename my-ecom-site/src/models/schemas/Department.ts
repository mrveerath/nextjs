import mongoose, { Schema, Document, Types } from "mongoose";
import { IAdmin } from "../admin.model"; // Adjust the import path based on your file structure
import { IAddress, IContacts, IRegions } from "../Company";
import { IAssets } from "./Assets";
import { IIncident_Reports } from "./Incident.reports";

// Define the IDepartment interface
export interface IDepartment extends Document {
    name: string;
    head: IAdmin | Types.ObjectId;
    description: string;
    departmentContact: Partial<IContacts>;
    totalEmployee: number;
    headRegion: IRegions | Types.ObjectId;
    employees: IAdmin[] | Types.ObjectId[];
    departmentType: "Customer Support Specialist" |
    "Delivery & Logistics Worker" |
    "Warehouse Operative" |
    "Finance & Admin Generalist" |
    "Marketing & Content Creator" |
    "Product & Inventory Manager" |
    "IT & Data Specialist" |
    "Regional Operations Lead" |
    "Security Personnel" |
    "Executive Leader";
    assets: IAssets[] | Types.ObjectId[];
    incidentReports: IIncident_Reports[] | Types.ObjectId[];
    status: "Active" | "Inactive"; // Added status field
    createdAt: Date;
    address:IAddress;
    updatedAt: Date;
}

const departmentSchema: Schema<IDepartment> = new Schema(
    {
        name: {
            type: String,
            required: [true, "Department name is required"],
            trim: true,
            unique: true,
        },
        head: {
            type: Schema.Types.ObjectId,
            ref: "Admin",
            required: [true, "Department head is required"],
        },
        description: {
            type: String,
            default: "",
        },
        departmentContact: {
            type: {
                phone: { type: String, required: [true, "Contact phone is required"] },
                email: { type: String, required: [true, "Contact email is required"] },
                // Add other IContacts fields if they exist
            },
            required: [true, "Department contact is required"],
        },
        address: { 
            type: {
                street: String,
                city: String,
                state: String,
                postalCode: String,
                country: String
            },
            required: false // Adjust based on your requirements
        },
        totalEmployee: {
            type: Number,
            required: [true, "Total number of employees is required"],
            min: [0, "Total employees cannot be negative"],
        },
        headRegion: {
            type: Schema.Types.ObjectId,
            ref: "Region",
            required: [true, "Head region is required"],
        },
        employees: [
            {
                type: Schema.Types.ObjectId,
                ref: "Admin",
            },
        ],
        departmentType: {
            type: String,
            enum: [
                "Customer Support Specialist",
                "Delivery & Logistics Worker",
                "Warehouse Operative",
                "Finance & Admin Generalist",
                "Marketing & Content Creator",
                "Product & Inventory Manager",
                "IT & Data Specialist",
                "Regional Operations Lead",
                "Security Personnel",
                "Executive Leader",
            ],
            required: [true, "Department type is required"],
        },
        assets: [
            {
                type: Schema.Types.ObjectId,
                ref: "Asset",
            },
        ],
        incidentReports: [
            {
                type: Schema.Types.ObjectId,
                ref: "IncidentReport",
            },
        ],
        status: {
            type: String,
            enum: ["Active", "Inactive"],
            default: "Active",
            required: true,
        },
    },
    { timestamps: true }
);

// [Keep your existing indexes and validation...]

const Department = mongoose.models.Department || mongoose.model<IDepartment>("Department", departmentSchema);
export default Department;