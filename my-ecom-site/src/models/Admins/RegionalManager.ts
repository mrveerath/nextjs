import { IRegions } from "../Company";
import { IDepartment } from "../schemas/Department";
import { IPerson } from "../schemas/Person";
import mongoose, { Schema, Document, Types } from "mongoose";
import { IWarehouse } from "../Warehouse";
import { IBankAccount } from "../schemas/BankAccount";

export interface IRegional_Manager extends Document {
    personDetail: IPerson;
    userId: string;
    password: string;
    assignedRegion: IRegions;
    assignedDepartment: IDepartment;
    assignedWarehouses: IWarehouse[];
    status: "available" | "on leave" | "busy";
    lastLogin?: Date;
    salaryAssigned: {
        amount: number;
        currency: string;
        paymentFrequency: "monthly" | "bi-weekly" | "annually";
    };
    assignedBankAccount: IBankAccount;
}
const RegionalManagerSchema = new Schema<IRegional_Manager>({
    personDetail: { type: Schema.Types.ObjectId, ref: "Person", required: true },
    userId: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    assignedRegion: { type: Schema.Types.ObjectId, ref: "Region", required: true },
    assignedDepartment: { type: Schema.Types.ObjectId, ref: "Department", required: true },
    assignedWarehouses: [{ type: Schema.Types.ObjectId, ref: "Warehouse" }],
    status: {
        type: String,
        enum: ["available", "on leave", "busy"],
        default: "available",
    },
    lastLogin: { type: Date },
    salaryAssigned: {
        amount: { type: Number, required: true },
        currency: { type: String, required: true, default: "USD" },
        paymentFrequency: {
            type: String,
            enum: ["monthly", "bi-weekly", "annually"],
            required: true,
            default: "monthly",
        },
    },
    assignedBankAccount: {
        type: Types.ObjectId,
        ref: "BankAccount"
    },
}, {
    timestamps: true,
});

export const RegionalManager = mongoose.models.RegionalManager || mongoose.model("RegionalManager", RegionalManagerSchema)