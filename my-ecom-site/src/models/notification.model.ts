import mongoose, { Schema, Document, mongo } from "mongoose";

export interface INotification extends Document {
  userId: mongoose.Types.ObjectId; // The recipient user
  type: "order" | "promo" | "account"; // Category of notification
  message: string; // Notification content
  isRead: boolean; // Whether the user has seen it
  orderId?: mongoose.Types.ObjectId; // Links to Order if type is "order"
  createdAt: Date; // When the notification was created
  updatedAt: Date; // When it was last modified (e.g., marked read)
}

const notificationSchema: Schema<INotification> = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true, // Fast lookup by user
    },
    type: {
      type: String,
      enum: ["order", "promo", "account"],
      required: true,
      index: true, // Fast filtering by type
    },
    message: {
      type: String,
      required: true,
      trim: true,
      maxlength: [500, "Message cannot exceed 500 characters"],
    },
    isRead: {
      type: Boolean,
      default: false,
    },
    orderId: {
      type: Schema.Types.ObjectId,
      ref: "Order",
      default: null, // Only set if type is "order"
    },
  },
  { timestamps: true }
);

// Pre-save hook: Validate orderId for "order" type
notificationSchema.pre("save", function (next) {
  if (this.type === "order" && !this.orderId) {
    next(new Error("Order ID is required for 'order' type notifications"));
  }
  if (this.type !== "order" && this.orderId) {
    next(new Error("Order ID should only be set for 'order' type notifications"));
  }
  next();
});

// Indexes for optimization
notificationSchema.index({ userId: 1, createdAt: -1 }); // Fast retrieval of recent notifications per user
notificationSchema.index({ userId: 1, isRead: 1 }); // Fast filtering of unread notifications
notificationSchema.index({ orderId: 1 }, { sparse: true }); // Fast lookup by order where applicable

const Notification =mongoose.models.Notification || mongoose.model<INotification>("Notification", notificationSchema);
export default Notification;