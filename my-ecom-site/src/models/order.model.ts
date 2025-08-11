import mongoose, { Schema, Document, Model } from "mongoose";

interface IOrderItem {
  productId: mongoose.Types.ObjectId;
  variant?: { name: string; value: string }; // Matches Product.variants
  name: string; // Denormalized for display
  quantity: number;
  price: number; // Price at order time
  subtotal: number;
}

interface IPaymentDetails {
  mode: "cash_on_delivery" | "prepaid";
  method?: "credit_card" | "debit_card" | "paypal" | "cash";
  transactionId?: string; // For prepaid payments
  amount: number;
  status: "pending" | "paid" | "failed" | "refunded";
  paidAt?: Date;
}

interface IShippingDetails {
  address: {
    street: string;
    city: string;
    state?: string;
    postalCode: string;
    country: string;
  };
  shippingRateId?: mongoose.Types.ObjectId; // Links to ShippingRate
  trackingNumber?: string;
  carrier?: string;
  estimatedDelivery?: Date;
  shippedAt?: Date;
  deliveredAt?: Date;
}

interface IOrderStep {
  status: "pending" | "confirmed" | "processing" | "shipped" | "out-for-delivery" | "delivered" | "cancelled" | "returned";
  timestamp: Date;
  notes?: string;
}

interface IOrder extends Document {
  userId: mongoose.Types.ObjectId;
  orderNumber: string;
  contactNumber: string; // Added for customer contact
  items: IOrderItem[];
  totalAmount: number;
  couponId?: mongoose.Types.ObjectId; // Optional discount
  taxAmount?: number; // Calculated tax
  taxRateId?: mongoose.Types.ObjectId; // Links to TaxRate
  payment: IPaymentDetails;
  shipping: IShippingDetails;
  steps: IOrderStep[];
  currentStatus: "pending" | "confirmed" | "processing" | "shipped" | "out-for-delivery" | "delivered" | "cancelled" | "returned";
  returnId?: mongoose.Types.ObjectId; // Links to Return (if applicable)
  notes?: string; // Customer or admin notes (e.g., "Leave at door")
  createdAt: Date;
  updatedAt: Date;

  // Instance method
  addStep(status: IOrderStep["status"], notes?: string): Promise<void>;
}

interface IOrderModel extends Model<IOrder> {
  generateOrderNumber(): Promise<string>;
}

const orderSchema: Schema<IOrder> = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true, // Fast user order history lookups
    },
    orderNumber: {
      type: String,
      required: true,
      unique: true,
    },
    contactNumber: {
      type: String,
      required: true,
      match: [/^\+?[1-9]\d{1,14}$/, "Invalid contact number"],
      index: true, // Optimized for lookups if needed
    },
    items: [
      {
        productId: { type: Schema.Types.ObjectId, ref: "Product", required: true },
        variant: { name: { type: String }, value: { type: String } },
        name: { type: String, required: true }, // Denormalized product name
        quantity: { type: Number, required: true, min: 1 },
        price: { type: Number, required: true, min: 0 },
        subtotal: { type: Number, required: true, min: 0 },
      },
    ],
    totalAmount: {
      type: Number,
      required: true,
      min: 0,
    },
    couponId: {
      type: Schema.Types.ObjectId,
      ref: "Coupon",
    },
    taxAmount: {
      type: Number,
      min: 0,
      default: 0,
    },
    taxRateId: {
      type: Schema.Types.ObjectId,
      ref: "TaxRate",
    },
    payment: {
      mode: { type: String, enum: ["cash_on_delivery", "prepaid"], required: true },
      method: { type: String, enum: ["credit_card", "debit_card", "paypal", "cash"] },
      transactionId: { type: String },
      amount: { type: Number, required: true, min: 0 },
      status: { type: String, enum: ["pending", "paid", "failed", "refunded"], default: "pending" },
      paidAt: { type: Date },
    },
    shipping: {
      address: {
        street: { type: String, required: true },
        city: { type: String, required: true },
        state: { type: String },
        postalCode: { type: String, required: true },
        country: { type: String, required: true },
      },
      shippingRateId: { type: Schema.Types.ObjectId, ref: "ShippingRate" },
      trackingNumber: { type: String },
      carrier: { type: String },
      estimatedDelivery: { type: Date },
      shippedAt: { type: Date },
      deliveredAt: { type: Date },
    },
    steps: [
      {
        status: {
          type: String,
          enum: ["pending", "confirmed", "processing", "shipped", "out-for-delivery", "delivered", "cancelled", "returned"],
          required: true,
        },
        timestamp: { type: Date, required: true, default: Date.now },
        notes: { type: String },
      },
    ],
    currentStatus: {
      type: String,
      enum: ["pending", "confirmed", "processing", "shipped", "out-for-delivery", "delivered", "cancelled", "returned"],
      required: true,
      default: "pending",
    },
    returnId: {
      type: Schema.Types.ObjectId,
      ref: "Return",
    },
    notes: {
      type: String,
    },
  },
  { timestamps: true }
);

// Pre-save hook: Generate order number and initialize steps
orderSchema.pre("save", async function (next) {
  if (this.isNew) {
    this.orderNumber = await (this.constructor as IOrderModel).generateOrderNumber();
    if (!this.steps.length) {
      this.steps.push({ status: "pending", timestamp: new Date() });
    }
  }

  // Ensure currentStatus matches the latest step
  if (this.steps.length > 0) {
    this.currentStatus = this.steps[this.steps.length - 1].status;
  }

  // Auto-mark COD as paid on delivery
  if (this.payment.mode === "cash_on_delivery" && this.currentStatus === "delivered" && this.payment.status !== "paid") {
    this.payment.status = "paid";
    this.payment.method = "cash";
    this.payment.paidAt = new Date();
  }

  next();
});

// Static method: Generate unique order number
orderSchema.statics.generateOrderNumber = async function (): Promise<string> {
  const date = new Date().toISOString().slice(0, 10).replace(/-/g, ""); // e.g., "20250227"
  const random = Math.floor(1000 + Math.random() * 9000); // 4-digit random number
  const orderNumber = `ORD-${date}-${random}`;
  const exists = await this.exists({ orderNumber });
  return exists ? this.generateOrderNumber() : orderNumber;
};

// Instance method: Add a status step
orderSchema.methods.addStep = async function (status: IOrderStep["status"], notes?: string): Promise<void> {
  this.steps.push({ status, timestamp: new Date(), notes });
  this.currentStatus = status;

  // Handle COD payment on delivery
  if (this.payment.mode === "cash_on_delivery" && status === "delivered" && this.payment.status !== "paid") {
    this.payment.status = "paid";
    this.payment.method = "cash";
    this.payment.paidAt = new Date();
  }

  await this.save();
};

// Indexes for optimization
orderSchema.index({ userId: 1, createdAt: -1 }); // Fast user order history
orderSchema.index({ orderNumber: 1 }); // Fast lookups by order number
orderSchema.index({ currentStatus: 1 }); // Fast filtering by status
orderSchema.index({ contactNumber: 1 }); // Fast lookups by contact number

const Order = mongoose.models.Order || mongoose.model<IOrder, IOrderModel>("Order", orderSchema);
export default Order;