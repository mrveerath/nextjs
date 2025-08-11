import mongoose, { Document, Schema, Types } from "mongoose";
import { IAdmin } from "../admin.model";
import { IWarehouse } from "../Company";
// Interface for Incident Reports
export interface IIncident_Reports extends Document {
    date: Date;
    type: string; 
    description: string;
    reportedBy: Types.ObjectId | IAdmin | undefined;
    resolved: boolean;
    resolvedBy?: Types.ObjectId | IAdmin 
    warehouse:Types.ObjectId | IWarehouse | undefined
}

// Incident Report Schema Definition
const IncidentReportSchema = new Schema<IIncident_Reports | any >(
    {
        date: {
            type: Date,
            required: true,
            default: Date.now,
        },
        type: {
            type: String,
            required: true,
            enum: ["theft", "damage", "accident", "other"],
        },
        description: {
            type: String,
            required: true,
            maxlength: 500,
        },
        reportedBy: {
            type: Types.ObjectId,
            ref: "Admin",
            required: true,
        },
        resolved: {
            type: Boolean,
            required: true,
            default: false,
        },
        resolvedBy: {
            type: Types.ObjectId,
            ref: "Admin",
        },
        warehouse:{
            type:Types.ObjectId,
            ref:"Warehouse"
        }
    },
    {
        timestamps: true,
    }
);

IncidentReportSchema.index({ date: -1 });
IncidentReportSchema.index({ resolved: 1 }); 

// Model Creation
const IncidentReport =
    mongoose.models.IncidentReport ||
    mongoose.model<IIncident_Reports>("IncidentReport", IncidentReportSchema);

export default IncidentReport;