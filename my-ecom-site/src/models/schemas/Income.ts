import mongoose, { Schema, Document, Types } from "mongoose";
import { IRegions, IWarehouse, ICompany } from "../Company";
import { IAssets } from "./Assets"; // Assuming this is in the same directory
import { IPerson } from "./Person";
import { IAdmin } from "../admin.model";

// Define enums
enum IncomeType {
  OPERATING = "operating",
  NON_OPERATING = "non_operating",
  OTHER = "other",
}

enum IncomeCategory {
  SALES_REVENUE = "sales_revenue",
  SERVICE_FEES = "service_fees",
  RENTAL_INCOME = "rental_income",
  INVESTMENT_INCOME = "investment_income",
  GRANTS = "grants",
  REFUNDS = "refunds",
}

enum ICurrency {
  USD = "USD",
  EUR = "EUR",
  GBP = "GBP",
  INR = "INR",
}

enum IncomeStatus {
  PENDING = "pending",
  RECEIVED = "received",
  OVERDUE = "overdue",
}

// Define the IIncome interface
export interface IIncome extends Document {
  _id:Types.ObjectId
  name: string;
  incomeType: IncomeType;
  incomeCategory: IncomeCategory;
  description: string;
  transactionId?: string;
  source: IPerson;
  amount: number;
  currency: ICurrency;
  frequency: "one_time" | "monthly" | "quarterly" | "annually";
  transactionDate: Date;
  dueDate?: Date;
  status: IncomeStatus;
  relatedAsset?: IAssets;
  region?: IRegions;
  warehouse?: IWarehouse;
  filePath?: string;
  updatedBy: IAdmin;
  notes?: string;
}

// Create the Mongoose schema
const incomeSchema: Schema<IIncome> = new Schema(
  {
    name: {
      type: String,
      required: [true, "Income name is required"],
      trim: true,
    },
    incomeType: {
      type: String,
      enum: Object.values(IncomeType),
      required: [true, "Income type is required"],
    },
    incomeCategory: {
      type: String,
      enum: Object.values(IncomeCategory),
      required: [true, "Income category is required"],
    },
    description: {
      type: String,
      default: "",
    },
    transactionId: {
      type: String,
      unique: true,
      sparse: true,
    },
    source: {
      type: Schema.Types.ObjectId,
      ref: "Person", // Customer, tenant, or payer
      required: [true, "Income source is required"],
    },
    amount: {
      type: Number,
      required: [true, "Income amount is required"],
      min: [0, "Amount cannot be negative"],
    },
    currency: {
      type: String,
      enum: Object.values(ICurrency),
      default: ICurrency.USD,
    },
    frequency: {
      type: String,
      enum: ["one_time", "monthly", "quarterly", "annually"],
      default: "one_time",
    },
    transactionDate: {
      type: Date,
      required: [true, "Transaction date is required"],
    },
    dueDate: {
      type: Date,
      default: null, // For expected income
    },
    status: {
      type: String,
      enum: Object.values(IncomeStatus),
      default: IncomeStatus.RECEIVED,
    },
    relatedAsset: {
      type: Schema.Types.ObjectId,
      ref: "Asset", // e.g., income from a rental property
      default: null,
    },
    region: {
      type: Schema.Types.ObjectId,
      ref: "Regions",
      default: null,
    },
    warehouse: {
      type: Schema.Types.ObjectId,
      ref: "Warehouse",
      default: null,
    },
    filePath: {
      type: String,
      default: null,
    },
    updatedBy: {
      type: Schema.Types.ObjectId,
      ref: "Admin",
      required: [true, "Updated by admin is required"],
    },
    notes: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

// Indexes
incomeSchema.index({ company: 1, incomeType: 1, incomeCategory: 1 });
incomeSchema.index({ transactionId: 1 }, { unique: true, sparse: true });

// Validation
incomeSchema.pre("validate", function (next) {
  if (this.status === IncomeStatus.OVERDUE && !this.dueDate) {
    next(new Error("Due date is required for overdue income"));
  }
  next();
});

// Create and export the model
const Income = mongoose.model<IIncome>("Income", incomeSchema);
export default Income;