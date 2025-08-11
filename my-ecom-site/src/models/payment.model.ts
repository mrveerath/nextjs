import mongoose, { Schema, Document } from "mongoose";

interface IPaymentTransaction extends Document {
  orderId: mongoose.Types.ObjectId; // Links to the associated order
  userId: mongoose.Types.ObjectId; // Links to the customer
  amount: number; // Payment amount
  method: "credit_card" | "debit_card" | "paypal" | "cash"; // Payment method
  transactionId?: string; // Gateway-specific ID (e.g., Stripe charge ID)
  status: "pending" | "success" | "failed" | "refunded"; // Payment outcome
  gatewayResponse?: string; // Raw response from payment gateway (optional)
  createdAt: Date; // When the transaction was initiated
  updatedAt: Date; // When the status last changed
}

const paymentTransactionSchema: Schema<IPaymentTransaction> = new Schema(
  {
    orderId: {
      type: Schema.Types.ObjectId,
      ref: "Order",
      required: true,
      index: true, // Fast lookup by order
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true, // Fast lookup by user
    },
    amount: {
      type: Number,
      required: true,
      min: 0,
    },
    method: {
      type: String,
      enum: ["credit_card", "debit_card", "paypal", "cash"],
      required: true,
    },
    transactionId: {
      type: String,
      sparse: true, // Allows nulls while maintaining uniqueness for non-COD
    },
    status: {
      type: String,
      enum: ["pending", "success", "failed", "refunded"],
      default: "pending",
      index: true, // Fast filtering by status
    },
    gatewayResponse: {
      type: String,
      maxlength: [1000, "Gateway response cannot exceed 1000 characters"],
    },
  },
  { timestamps: true }
);

// Pre-save hook: Validate transactionId for non-COD methods
paymentTransactionSchema.pre("save", function (next) {
  if (this.method !== "cash" && !this.transactionId && this.status === "success") {
    next(new Error("Transaction ID is required for successful non-COD payments"));
  }
  next();
});

// Indexes for optimization
paymentTransactionSchema.index({ orderId: 1, createdAt: -1 }); // Fast payment history per order
paymentTransactionSchema.index({ userId: 1, createdAt: -1 }); // Fast payment history per user
paymentTransactionSchema.index({ transactionId: 1 }, { sparse: true }); // Fast lookup by gateway ID

const PaymentTransaction = mongoose.models.paymentTransaction || mongoose.model<IPaymentTransaction>("PaymentTransaction", paymentTransactionSchema);
export default PaymentTransaction;