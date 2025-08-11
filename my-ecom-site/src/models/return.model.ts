import mongoose, { Schema } from "mongoose";

interface IReturnItem {
    productId: mongoose.Types.ObjectId;
    quantity: number;
    reason: string; // e.g., "Defective", "Wrong item"
  }
  
  interface IReturn extends Document {
    orderId: mongoose.Types.ObjectId;
    userId: mongoose.Types.ObjectId;
    items: IReturnItem[];
    status: "requested" | "approved" | "shipped" | "completed" | "rejected";
    refundAmount?: number; // Amount to refund (optional until completed)
    returnTrackingNumber?: string; // Tracking for return shipment
    notes?: string; // Customer or admin comments
    createdAt: Date;
    updatedAt: Date;
  }
  
  const returnSchema: Schema<IReturn> = new Schema(
    {
      orderId: {
        type: Schema.Types.ObjectId,
        ref: "Order",
        required: true,
        index: true,
      },
      userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true,
      },
      items: [
        {
          productId: { type: Schema.Types.ObjectId, ref: "Product", required: true },
          quantity: { type: Number, required: true, min: 1 },
          reason: { type: String, required: true, trim: true, maxlength: 200 },
        },
      ],
      status: {
        type: String,
        enum: ["requested", "approved", "shipped", "completed", "rejected"],
        default: "requested",
        index: true,
      },
      refundAmount: {
        type: Number,
        min: 0,
      },
      returnTrackingNumber: {
        type: String,
      },
      notes: {
        type: String,
        trim: true,
        maxlength: 500,
      },
    },
    { timestamps: true }
  );
  
  returnSchema.index({ orderId: 1, status: 1 });
  returnSchema.index({ userId: 1, createdAt: -1 });
  
  const Return =mongoose.models.return || mongoose.model<IReturn>("Return", returnSchema);
  export default Return;