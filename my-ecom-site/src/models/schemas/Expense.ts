import mongoose, { Schema, Document, Types } from "mongoose";
import { IRegions } from "../Company";
import { IPerson } from "./Person";
import { IAdmin } from "../admin.model";
import { IAssets } from "./Assets";
import { ILiability } from "./Liabilities";

// Define enums
export enum ExpenseType {
  OPERATING = "operating",
  NON_OPERATING = "non_operating",
  CAPITAL = "capital",
}

export enum ExpenseCategory {
  SALARIES = "salaries",
  UTILITIES = "utilities",
  RENT = "rent",
  MAINTENANCE = "maintenance",
  INTEREST = "interest",
  LEGAL_FEES = "legal_fees",
  EQUIPMENT_PURCHASE = "equipment_purchase",
  PROPERTY_MAINTENANCE = "property_maintenance",
}

export enum ICurrency {
  USD = "USD",
  EUR = "EUR",
  GBP = "GBP",
  INR = "INR",
}

export enum ExpenseStatus {
  PENDING = "pending",
  PAID = "paid",
  OVERDUE = "overdue",
}

export enum PaymentMethod {
  CASH = "cash",
  BANK = "bank",
  CREDIT_CARD = "credit_card",
  LOAN = "loan",
  CHECK = "check",
  OTHER = "other",
}

// Define the IExpense interface
export interface IExpense extends Document {
  _id: Types.ObjectId
  name: string;
  expenseType: ExpenseType;
  expenseCategory: ExpenseCategory;
  description: string;
  transactionId?: string;
  recipient: IPerson;
  amount: number;
  currency: ICurrency;
  frequency: "one_time" | "monthly" | "quarterly" | "annually";
  transactionDate: Date;
  dueDate?: Date;
  status: ExpenseStatus;
  relatedAsset?: IAssets;
  relatedLiability?: ILiability;
  region?: IRegions;
  filePath?: string;
  paidFrom: {
    method: PaymentMethod;
    sourceId?: mongoose.Types.ObjectId;
    sourceType?: "Asset" | "Liability";
    details?: string;
  };
  updatedBy: IAdmin;
  notes?: string;
}

// Create the Mongoose schema
const expenseSchema: Schema<IExpense> = new Schema(
  {
    name: {
      type: String,
      required: [true, "Expense name is required"],
      trim: true,
    },
    expenseType: {
      type: String,
      enum: Object.values(ExpenseType),
      required: [true, "Expense type is required"],
    },
    expenseCategory: {
      type: String,
      enum: Object.values(ExpenseCategory),
      required: [true, "Expense category is required"],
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
    recipient: {
      type: Schema.Types.ObjectId,
      ref: "Person",
      required: [true, "Expense recipient is required"],
    },
    amount: {
      type: Number,
      required: [true, "Expense amount is required"],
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
      default: null,
    },
    status: {
      type: String,
      enum: Object.values(ExpenseStatus),
      default: ExpenseStatus.PAID,
    },
    relatedAsset: {
      type: Schema.Types.ObjectId,
      ref: "Asset",
      default: null,
    },
    relatedLiability: {
      type: Schema.Types.ObjectId,
      ref: "Liability",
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
    paidFrom: {
      method: {
        type: String,
        enum: Object.values(PaymentMethod),
        required: [true, "Payment method is required"],
      },
      sourceId: {
        type: Schema.Types.ObjectId,
        refPath: "paidFrom.sourceType",
        default: null,
      },
      sourceType: {
        type: String,
        enum: ["Asset", "Liability"],
        default: null,
      },
      details: {
        type: String,
        default: null,
      },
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
expenseSchema.index({ company: 1, expenseType: 1, expenseCategory: 1 });
expenseSchema.index({ transactionId: 1 }, { unique: true, sparse: true });

// Validation
expenseSchema.pre("validate", function (next) {
  if (this.status === ExpenseStatus.OVERDUE && !this.dueDate) {
    next(new Error("Due date is required for overdue expenses"));
  }
  if (this.status === ExpenseStatus.PAID && !this.paidFrom.method) {
    next(new Error("Payment method is required for paid expenses"));
  }
  if (this.paidFrom.sourceId && !this.paidFrom.sourceType) {
    next(new Error("Source type must be specified if sourceId is provided"));
  }
  next();
});

// Create and export the model
const Expense = mongoose.models.Expense || mongoose.model<IExpense>("Expense", expenseSchema);
export default Expense;