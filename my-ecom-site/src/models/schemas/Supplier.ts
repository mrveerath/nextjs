import mongoose, { Document, Schema, Types } from "mongoose";
import { IPerson } from "./Person";
import { C_Contract_Detail,} from "./Carrier";

// Certification sub-document interface
export interface I_Supplier_Certification {
    certificateName: string;
    certificateNumber: string;
    issuedDate: Date;  // Changed to Date type
    expiryDate?: Date;
}

// Product details sub-document interface
export interface S_Supplier_Products {
    productName: string;
    unitPrice: number;
    minimumOrderQuantity: number;
    totalOrderQuantity: number;
    productDescription:string
}

// Communication log sub-document interface
interface S_Communication_Log {
    date: Date;
    type: "email" | "call" | "meeting" | "other";
    summary: string;
    loggedBy: Types.ObjectId;
}

// Risk assessment sub-document interface
export interface S_Risk_Assesment {
    financialStability: "high" | "medium" | "low";
    geopoliticalRisk: "high" | "medium" | "low";
    lastEvaluated: Date;
}

// Main supplier interface
export interface ISupplier extends Document {
    name: string;
    supplierType: "Manufacturer"| "Distributor"| "Wholesaler"| "Other"
    person: IPerson;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    regionsServed: string[];
    products: S_Supplier_Products[];
    certifications: I_Supplier_Certification[];
    paymentTerms: string;
    contractDetails?: C_Contract_Detail;
    communicationLogs: S_Communication_Log[];
    riskAssessment: S_Risk_Assesment;
    lastOrderDate?: Date;
    totalOrders: number;
    totalSpend: number;
}

// Supplier schema definition
const SupplierSchema = new Schema<ISupplier>(
    {
        // Basic supplier information
        name: {
            type: String,
            required: true,
            trim: true,
            unique: true,
            maxlength: [100, "Name cannot exceed 100 characters"],
        },
        supplierType: {
            type: String,
            enum: ["manufacturer", "distributor", "wholesaler", "other"],
            required: true,
            default: "distributor",
        },
        person: {
            type: Schema.Types.ObjectId,
            ref: "Person",
            required: true
        },
        isActive: { 
            type: Boolean, 
            default: true 
        },

        // Operational details
        regionsServed: {
            type: [String],
            required: [true, "At least one region is required"],
        },

        // Product catalog
        products: [{
            productName: { type: String, required: true, trim: true },
            unitPrice: { type: Number, required: true, min: 0 },
            totalOrderQuantity: { type: Number, required: true, min: 1 },
            minimunOrderQuantity:{type:Number,required:true,min:1},
            productDescription:{type:String,required:true}
        }],

        // Certifications
        certifications: [{
            certificateName: { type: String, required: true, trim: true, maxlength: 100 },
            certificateNumber: { type: String, required: true, trim: true },
            issuedDate: { type: Date, required: true },
            expiryDate: { type: Date },
        }],
        // Performance and contract
        paymentTerms: {
            type: String,
            required: true,
            enum: ["Net 30", "Net 60", "Prepaid", "COD", "Custom"],
            default: "Net 30",
        },
        contractDetails: Schema.Types.Mixed, // Assuming C_Contract_Detail is compatible

        // Communication and risk
        communicationLogs: [{
            date: { type: Date, default: Date.now },
            type: { type: String, enum: ["email", "call", "meeting", "other"], required: true },
            summary: { type: String, required: true, trim: true, maxlength: 500 },
            loggedBy: { type: Schema.Types.ObjectId, ref: "LogisticsTeam", required: true },
        }],
        riskAssessment: {
            financialStability: { type: String, enum: ["high", "medium", "low"], default: "medium" },
            geopoliticalRisk: { type: String, enum: ["high", "medium", "low"], default: "low" },
            lastEvaluated: { type: Date, default: Date.now },
        },

        // Order statistics
        lastOrderDate: { type: Date },
        totalOrders: { type: Number, default: 0, min: 0 },
        totalSpend: { type: Number, default: 0, min: 0 },
    },
    { timestamps: true }
);

// Indexes for better query performance
SupplierSchema.index({ name: 1 });
SupplierSchema.index({ regionsServed: 1 });
SupplierSchema.index({ "products.productId": 1 });
SupplierSchema.index({ "communicationLogs.date": 1 });

const Supplier = mongoose.models.Supplier || mongoose.model<ISupplier>("Supplier", SupplierSchema);
export default Supplier;