import mongoose, { Schema, Document } from "mongoose";
import { ICompany } from "../Company";
import { Types } from "mongoose";
import { IAccountant } from "../Admins/RegionalAccountants";

// Enums
enum TransactionType {
  ASSET_PURCHASE = "asset_purchase",
  ASSET_DISPOSAL = "asset_disposal",
  LIABILITY_INCURRED = "liability_incurred",
  LIABILITY_PAYMENT = "liability_payment",
  INCOME_RECEIVED = "income_received", 
  EXPENSE_PAID = "expense_paid",
}

enum ICurrency {
  USD = "USD",
  EUR = "EUR",
  GBP = "GBP",
  INR = "INR",
}

enum TransactionStatus {
  PENDING = "pending",
  COMPLETED = "completed",
  FAILED = "failed",
}

enum IMethods {
  CASH = "cash",
  BANK = "bank",
  CREDIT_CARD = "credit_card",
  LOAN = "loan",
  CHECK = "check",
  OTHER = "other",
}

enum IEntity_Type {
  ASSET = "Asset",
  LIABILITY = "Liability",
  INCOME = "Income",
  EXPENSE = "Expense",
  PERSON = "Person",
}

// Define the ITransaction interface
export interface ITransaction extends Document {
  _id:Types.ObjectId
  company: ICompany;
  transactionType: TransactionType;
  description: string;
  transactionId?: string; 
  amount: number;
  currency: ICurrency;
  transactionDate: Date;
  status: TransactionStatus;
  relatedEntity: {
    entityId: mongoose.Types.ObjectId;
    entityType: IEntity_Type;
  }; 
  source?: {
    method: IMethods;
    sourceId?: mongoose.Types.ObjectId;
    sourceType?: "Asset" | "Liability";
    details?: string;
  };
  destination?: {
    method: IMethods;
    destinationId?: mongoose.Types.ObjectId;
    destinationType?: "Person" | "Liability" | "Asset";
    details?: string;
  };
  updatedBy: IAccountant;
  notes?: string;
  partialDisposal?: boolean;
}

// Create the Mongoose schema
const transactionSchema: Schema<ITransaction> = new Schema(
  {
    company: {
      type: Schema.Types.ObjectId,
      ref: "Company",
      required: [true, "Company is required"],
    },
    transactionType: {
      type: String,
      enum: Object.values(TransactionType),
      required: [true, "Transaction type is required"],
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
    amount: {
      type: Number,
      required: [true, "Amount is required"],
      min: [0, "Amount cannot be negative"],
    },
    currency: {
      type: String,
      enum: Object.values(ICurrency),
      default: ICurrency.USD,
    },
    transactionDate: {
      type: Date,
      required: [true, "Transaction date is required"],
      default: Date.now,
    },
    status: {
      type: String,
      enum: Object.values(TransactionStatus),
      default: TransactionStatus.COMPLETED,
    },
    relatedEntity: {
      entityId: {
        type: Schema.Types.ObjectId,
        refPath: "relatedEntity.entityType",
        required: [true, "Related entity ID is required"],
      },
      entityType: {
        type: String,
        enum: Object.values(IEntity_Type),
        required: [true, "Related entity type is required"],
      },
    },
    source: {
      method: {
        type: String,
        enum: Object.values(IMethods),
        required: [function () { return !!this.source; }, "Method is required if source is provided"],
        default: null,
      },
      sourceId: {
        type: Schema.Types.ObjectId,
        refPath: "source.sourceType",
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
    destination: {
      method: {
        type: String,
        enum: Object.values(IMethods),
        required: [function () { return !!this.destination; }, "Method is required if destination is provided"],
        default: null,
      },
      destinationId: {
        type: Schema.Types.ObjectId,
        refPath: "destination.destinationType",
        default: null,
      },
      destinationType: {
        type: String,
        enum: ["Person", "Liability", "Asset"],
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
    partialDisposal: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

// Indexes
transactionSchema.index({ company: 1, transactionType: 1 });
transactionSchema.index({ transactionId: 1 }, { unique: true, sparse: true });

// Validation
transactionSchema.pre("validate", function (next) {
  if (this.source?.sourceId && !this.source.sourceType) {
    return next(new Error("Source type is required if sourceId is provided"));
  }
  if (this.destination?.destinationId && !this.destination.destinationType) {
    return next(new Error("Destination type is required if destinationId is provided"));
  }
  if (this.source?.method && !this.source.sourceType) {
    return next(new Error("Source type is required if method is provided"));
  }
  if (this.destination?.method && !this.destination.destinationType) {
    return next(new Error("Destination type is required if method is provided"));
  }
  next();
});

// Post-save hooks to update related entities
transactionSchema.post("save", async function (doc) {
  if (doc.status === TransactionStatus.COMPLETED) {
    try {
      switch (doc.transactionType) {
        case TransactionType.ASSET_PURCHASE:
          if (doc.source?.sourceType === "Asset") {
            const sourceAsset = await mongoose.model("Asset").findById(doc.source.sourceId);
            if (sourceAsset.value < doc.amount) throw new Error("Insufficient source asset value");
            await mongoose.model("Asset").updateOne(
              { _id: doc.source.sourceId },
              { $inc: { value: -doc.amount } }
            );
          }
          await mongoose.model("Asset").updateOne(
            { _id: doc.relatedEntity.entityId },
            { $set: { value: doc.amount, acquisitionDate: doc.transactionDate } },
            { upsert: true }
          );
          break;

        case TransactionType.ASSET_DISPOSAL:
          const asset = await mongoose.model("Asset").findById(doc.relatedEntity.entityId);
          if (!asset || asset.value < doc.amount) throw new Error("Insufficient asset value for disposal");
          await mongoose.model("Asset").updateOne(
            { _id: doc.relatedEntity.entityId },
            { $inc: { value: -doc.amount } }
          );
          if (asset.value - doc.amount <= 0 && !doc.partialDisposal) {
            await mongoose.model("Asset").updateOne(
              { _id: doc.relatedEntity.entityId },
              { $set: { disposalDate: doc.transactionDate, disposalValue: doc.amount } }
            );
          }
          if (doc.destination?.destinationType === "Asset") {
            await mongoose.model("Asset").updateOne(
              { _id: doc.destination.destinationId },
              { $inc: { value: doc.amount } }
            );
          }
          break;

        case TransactionType.LIABILITY_INCURRED:
          await mongoose.model("Liability").updateOne(
            { _id: doc.relatedEntity.entityId },
            { $inc: { outstandingBalance: doc.amount } },
            { upsert: true }
          );
          break;

        case TransactionType.LIABILITY_PAYMENT:
          const liability = await mongoose.model("Liability").findById(doc.relatedEntity.entityId);
          if (!liability || liability.outstandingBalance < doc.amount) throw new Error("Insufficient liability balance");
          await mongoose.model("Liability").updateOne(
            { _id: doc.relatedEntity.entityId },
            { $inc: { paidAmount: doc.amount, outstandingBalance: -doc.amount } }
          );
          break;

        case TransactionType.INCOME_RECEIVED:
          if (doc.destination?.destinationType === "Asset") {
            await mongoose.model("Asset").updateOne(
              { _id: doc.destination.destinationId },
              { $inc: { value: doc.amount } }
            );
          }
          break;

        case TransactionType.EXPENSE_PAID:
          if (doc.source?.sourceType === "Asset") {
            const sourceAsset = await mongoose.model("Asset").findById(doc.source.sourceId);
            if (sourceAsset.value < doc.amount) throw new Error("Insufficient source asset value");
            await mongoose.model("Asset").updateOne(
              { _id: doc.source.sourceId },
              { $inc: { value: -doc.amount } }
            );
          }
          break;
      }
    } catch (error:any) {
      console.error(`Transaction ${doc._id} failed to update related entities: ${error.message}`);
      throw error; // Re-throw to rollback or handle upstream
    }
  }
});

// Update hook for status changes
transactionSchema.post("findOneAndUpdate", async function (doc) {
  if (doc.status === TransactionStatus.COMPLETED) {
    // Reuse the same logic as post-save
    await transactionSchema.options.hooks.execPost("save", doc, [], () => {});
  }
});

// Create and export the model
const Transaction = mongoose.model<ITransaction>("Transaction", transactionSchema);
export default Transaction;