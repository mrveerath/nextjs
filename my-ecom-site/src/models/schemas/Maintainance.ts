import mongoose, { Schema, Document, Types } from "mongoose";
import { IAssets } from "./Assets";

export interface IMaintenance extends Document {
  maintenanceDate: Date;
  description: string;
  asset: IAssets;
  cost: number;
}

const MaintenanceSchema: Schema = new Schema({
  maintenanceDate: { 
    type: Date, 
    required: true 
  },

  description: { 
    type: String, 
    required: true, 
    trim: true 
  },

  asset: { 
    type: Schema.Types.ObjectId, 
    ref: "Assets", 
    required: true 
  },

  cost: { 
    type: Number, 
    required: true, 
    min: 0 
  },
}, { timestamps: true });

const Maintenance =mongoose.models.Maintenance || mongoose.model<IMaintenance>("Maintenance", MaintenanceSchema);
export default Maintenance;
