import mongoose, { Schema, Document, Types } from "mongoose";
import { ICo_Ordinates, IRegions, IWarehouse } from "../Company";
import { IMaintenance } from "./Maintainance";
import { IPerson } from "./Person";
import { IAdmin } from "../admin.model";

export interface IAssets extends Document {
  _id: Types.ObjectId;
  name: string;
  serialNumber: string;
  assetsType: "current" | "fixed" | "financial" | "intangible" | "operating" | "non_operating";
  assetCategory: "cash" | "inventory" | "accounts_receivable" | "land" | "building" | 
    "vehicle" | "equipment" | "stocks" | "bonds" | "mutual_funds" | "patents" | 
    "trademarks" | "copyrights" | "machinery" | "tools" | "warehouse_infra" | 
    "real_estate" | "investment_property";
  ownershipStatus: "owned" | "leased" | "sold";
  description: string;
  // Purchase-related fields (for owned assets)
  purchasedFrom?: IPerson | Types.ObjectId;
  purchasedDate?: Date;
  acquisitionCost?: number;
  // Lease-related fields (for leased assets)
  leaseProvider?: IPerson | Types.ObjectId;
  leaseStartDate?: Date;
  leaseEndDate?: Date;
  leaseCostMonthly?: number;
  leaseRenewalOption?: boolean;
  // Common fields
  warrantyExpiryDate?: Date;
  region: IRegions | Types.ObjectId;
  assignedTo: IAdmin | Types.ObjectId;
  warehouse?: IWarehouse | Types.ObjectId;
  location?: ICo_Ordinates;
  currentValue: number;
  currency: "USD" | "EUR" | "GBP" | "JPY" | "CAD" | "AUD" | "CHF" | "CNY" | 
    "INR" | "BRL" | "RUB" | "MXN" | "ZAR" | "KRW" | "SGD" | "NZD" | "TRY" | 
    "AED" | "SAR" | "HKD" | "NRP";
  status: "active" | "maintenance" | "retired" | "damaged" | "underReview" | 
    "approved" | "rejected" | "disposed";
  depreciationRate: number;
  residualValue: number;
  filePath: string[];
  maintainanceHistory: IMaintenance[] | Types.ObjectId[];
  department?: string;
  condition: "new" | "used" | "needs_repair";
  insurance?: {
    policyNumber: string;
    insurer: string;
    coverageAmount: number;
    expiryDate: Date;
  };
  disposalDate?: Date;
  disposalValue?: number;
  updatedBy: IAdmin | Types.ObjectId;
  notes?: string;
}

const assetSchema: Schema<IAssets> = new Schema(
  {
    name: {
      type: String,
      required: [true, "Asset name is required"],
      trim: true,
    },
    serialNumber: {
      type: String,
      required: [true, "Serial number is required"],
      unique: true,
      trim: true,
    },
    assetsType: {
      type: String,
      enum: ["current", "fixed", "financial", "intangible", "operating", "non_operating"],
      required: [true, "Asset type is required"],
    },
    assetCategory: {
      type: String,
      enum: ["cash", "inventory", "accounts_receivable", "land", "building", 
        "vehicle", "equipment", "stocks", "bonds", "mutual_funds", "patents", 
        "trademarks", "copyrights", "machinery", "tools", "warehouse_infra", 
        "real_estate", "investment_property"],
      required: [true, "Asset category is required"],
    },
    ownershipStatus: {
      type: String,
      enum: ["owned", "leased", "sold"],
      required: [true, "Ownership status is required"],
      default: "owned",
    },
    description: {
      type: String,
      default: "",
    },
    // Purchase fields
    purchasedFrom: {
      type: Schema.Types.ObjectId,
      ref: "Person",
    },
    purchasedDate: {
      type: Date,
    },
    acquisitionCost: {
      type: Number,
      min: [0, "Acquisition cost cannot be negative"],
    },
    // Lease fields
    leaseProvider: {
      type: Schema.Types.ObjectId,
      ref: "Person",
    },
    leaseStartDate: {
      type: Date,
    },
    leaseEndDate: {
      type: Date,
    },
    leaseCostMonthly: {
      type: Number,
      min: [0, "Lease cost cannot be negative"],
    },
    leaseRenewalOption: {
      type: Boolean,
      default: false,
    },
    // Common fields
    warrantyExpiryDate: {
      type: Date,
    },
    region: {
      type: Schema.Types.ObjectId,
      ref: "Regions",
      required: [true, "Region is required"],
    },
    assignedTo: {
      type: Schema.Types.ObjectId,
      ref: "Admin",
      required: [true, "Assigned admin is required"],
    },
    warehouse: {
      type: Schema.Types.ObjectId,
      ref: "Warehouse",
    },
    location: {
      type: {
        lat: { type: Number },
        lng: { type: Number },
      },
    },
    currentValue: {
      type: Number,
      default: 0,
      min: [0, "Value cannot be negative"],
    },
    currency: {
      type: String,
      enum: ["USD", "EUR", "GBP", "JPY", "CAD", "AUD", "CHF", "CNY", "INR", 
        "BRL", "RUB", "MXN", "ZAR", "KRW", "SGD", "NZD", "TRY", "AED", 
        "SAR", "HKD", "NRP"],
      default: "USD",
    },
    status: {
      type: String,
      enum: ["active", "maintenance", "retired", "damaged", "underReview", 
        "approved", "rejected", "disposed"],
      default: "active",
    },
    depreciationRate: {
      type: Number,
      default: 0,
      min: [0, "Depreciation rate cannot be negative"],
    },
    residualValue: {
      type: Number,
      default: 0,
      min: [0, "Residual value cannot be negative"],
    },
    filePath: [{
      type: String,
    }],
    maintainanceHistory: [{
      type: Schema.Types.ObjectId,
      ref: "Maintenance",
    }],
    department: {
      type: String,
    },
    condition: {
      type: String,
      enum: ["new", "used", "needs_repair"],
      default: "new",
    },
    insurance: {
      policyNumber: { type: String },
      insurer: { type: String },
      coverageAmount: { type: Number, min: 0 },
      expiryDate: { type: Date },
    },
    disposalDate: {
      type: Date,
    },
    disposalValue: {
      type: Number,
      min: [0, "Disposal value cannot be negative"],
    },
    updatedBy: {
      type: Schema.Types.ObjectId,
      ref: "Admin",
      required: [true, "Updated by admin is required"],
    },
    notes: {
      type: String,
    },
  },
  { timestamps: true }
);

// Indexes
assetSchema.index({ assetsType: 1, assetCategory: 1, ownershipStatus: 1 });
assetSchema.index({ serialNumber: 1 }, { unique: true });
assetSchema.index({ location: "2dsphere" });
assetSchema.index({ status: 1 });

// Validation
assetSchema.pre("validate", function (next) {
  // Validation for owned assets
  if (this.ownershipStatus === "owned") {
    if (!this.purchasedFrom || !this.purchasedDate || !this.acquisitionCost) {
      next(new Error("Purchase details are required for owned assets"));
    }
  }
  
  // Validation for leased assets
  if (this.ownershipStatus === "leased") {
    if (!this.leaseProvider || !this.leaseStartDate || !this.leaseEndDate || !this.leaseCostMonthly) {
      next(new Error("Lease details are required for leased assets"));
    }
  }

  // Disposal validation
  if (this.status === "disposed" && this.ownershipStatus === "sold") {
    if (!this.disposalDate || !this.disposalValue) {
      next(new Error("Disposal date and value are required for sold assets"));
    }
  }

  next();
});

const Asset = mongoose.models.Asset || mongoose.model<IAssets>("Asset", assetSchema);
export default Asset;