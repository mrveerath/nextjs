import mongoose, { Schema, Document, Types } from "mongoose";
import { IRegions } from "../Company";
import { IPerson } from "./Person";
import { IAdmin } from "../admin.model";
import { ITransaction } from "./Transaction";

// Define enums
enum LiabilityType {
  CURRENT = "current",
  LONG_TERM = "long_term",
  CONTINGENT = "contingent",
  LEASE = "lease",
}

enum LiabilityCategory {
  ACCOUNTS_PAYABLE = "accounts_payable",
  SHORT_TERM_LOAN = "short_term_loan",
  ACCRUED_EXPENSES = "accrued_expenses",
  BANK_LOAN = "bank_loan",
  MORTGAGE = "mortgage",
  BONDS_PAYABLE = "bonds_payable",
  LAWSUIT = "lawsuit",
  WARRANTY = "warranty",
  LEASE_OBLIGATION = "lease_obligation",
}

enum ICurrency {
  USD = "USD",
  EUR = "EUR",
  GBP = "GBP",
  INR = "INR",
}

enum LiabilityStatus {
  ACTIVE = "active",
  PAID = "paid",
  DEFAULTED = "defaulted",
  UNDER_REVIEW = "under_review",
}

export interface ILiability extends Document {
  name: string;
  liabilityType: "current" | "long_term" | "contingent" | "lease";
  liabilityCategory: 
    "accounts_payable" |
    "short_term_loan" |
    "accrued_expenses" |
    "bank_loan" |
    "mortgage" |
    "bonds_payable" |
    "lawsuit" |
    "warranty" |
    "lease_obligation";
  description: string;
  referenceNumber?: string;
  creditor: IPerson | Types.ObjectId;
  amount: number;
  currency: string;
  interestRate?: number;
  startDate: Date;
  dueDate?: Date;
  paymentSchedule?: {
    frequency: "monthly" | "quarterly" | "annually" | "one_time";
    amount: number;
    nextPaymentDate?: Date;
  };
  status: "active" | "paid" | "defaulted" | "under_review";
  relatedEntity?: {
    entityType: "Invoice" | "Loan" | "Contract" | "Asset";
    entityId: Types.ObjectId;
  };
  region: IRegions | Types.ObjectId;
  filePaths?: string[];
  paidAmount: number;
  outstandingBalance: number;
  updatedBy: IAdmin | Types.ObjectId;
  totalTransactions: (ITransaction | Types.ObjectId)[];
  notes?: string;
}

const liabilitySchema: Schema<ILiability> = new Schema(
  {
    name: {
      type: String,
      required: [true, "Liability name is required"],
      trim: true,
    },
    liabilityType: {
      type: String,
      enum: Object.values(LiabilityType),
      required: [true, "Liability type is required"],
    },
    liabilityCategory: {
      type: String,
      enum: Object.values(LiabilityCategory),
      required: [true, "Liability category is required"],
    },
    description: {
      type: String,
      default: "",
    },
    referenceNumber: {
      type: String,
      unique: true,
      sparse: true,
    },
    creditor: {
      type: Schema.Types.ObjectId,
      ref: "Person",
      required: [true, "Creditor is required"],
    },
    amount: {
      type: Number,
      required: [true, "Liability amount is required"],
      min: [0, "Amount cannot be negative"],
    },
    currency: {
      type: String,
      enum: Object.values(ICurrency),
      default: ICurrency.USD,
    },
    interestRate: {
      type: Number,
      default: 0,
      min: [0, "Interest rate cannot be negative"],
    },
    startDate: {
      type: Date,
      required: [true, "Start date is required"],
    },
    dueDate: {
      type: Date,
      default: null,
    },
    paymentSchedule: {
      frequency: {
        type: String,
        enum: ["monthly", "quarterly", "annually", "one_time"],
        default: "one_time",
      },
      amount: {
        type: Number,
        default: 0,
        min: [0, "Payment amount cannot be negative"],
      },
      nextPaymentDate: {
        type: Date,
        default: null,
      },
    },
    status: {
      type: String,
      enum: Object.values(LiabilityStatus),
      default: LiabilityStatus.ACTIVE,
    },
    relatedEntity: {
      entityType: {
        type: String,
        enum: ["Invoice", "Loan", "Contract", "Asset"],
      },
      entityId: {
        type: Schema.Types.ObjectId,
        refPath: "relatedEntity.entityType",
      },
    },
    region: {
      type: Schema.Types.ObjectId,
      ref: "Regions",
      required: [true, "Region is required"],
    },
    filePaths: {
      type: [String],
      default: [],
    },
    paidAmount: {
      type: Number,
      default: 0,
      min: [0, "Paid amount cannot be negative"],
    },
    outstandingBalance: {
      type: Number,
      default: function () {
        return this.amount;
      },
      min: [0, "Outstanding balance cannot be negative"],
    },
    updatedBy: {
      type: Schema.Types.ObjectId,
      ref: "Admin",
      required: [true, "Updated by admin is required"],
    },
    totalTransactions: [
      {
        type: Schema.Types.ObjectId,
        ref: "Transaction",
      },
    ],
    notes: {
      type: String,
      default: "",
    },
  },
  { timestamps: true }
);

// Indexes
liabilitySchema.index({ region: 1, liabilityType: 1, liabilityCategory: 1 });
liabilitySchema.index({ referenceNumber: 1 }, { unique: true, sparse: true });
liabilitySchema.index({ creditor: 1 });
liabilitySchema.index({ status: 1 });
liabilitySchema.index({ "relatedEntity.entityId": 1 });

// Middleware
liabilitySchema.pre<ILiability>("save", function (next) {
  // Auto-calculate outstanding balance
  this.outstandingBalance = this.amount - this.paidAmount;
  
  // Validate payment schedule for non-one-time payments
  if (this.paymentSchedule?.frequency !== "one_time" && !this.paymentSchedule?.nextPaymentDate) {
    throw new Error("Next payment date is required for recurring payments");
  }
  
  next();
});

// Static methods
liabilitySchema.statics.findByCreditor = function(creditorId: Types.ObjectId) {
  return this.find({ creditor: creditorId });
};

liabilitySchema.statics.findByStatus = function(status: LiabilityStatus) {
  return this.find({ status });
};

// Create and export the model
const Liability = mongoose.models.Liability || mongoose.model<ILiability>("Liability", liabilitySchema);
export default Liability;