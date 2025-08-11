import mongoose, { Schema, Document } from "mongoose";

interface ICoupon extends Document {
  code: string; // Unique discount code (e.g., "SAVE10")
  discountType: "percentage" | "fixed"; // Type of discount
  discountValue: number; // Amount or percentage of discount
  minOrderAmount?: number; // Minimum order value to apply coupon
  maxUses?: number; // Maximum number of uses allowed
  usedCount: number; // Number of times coupon has been used
  expiresAt?: Date; // Expiration date (optional)
  isActive: boolean; // Enable/disable coupon
  createdAt: Date;
  updatedAt: Date;
}

const couponSchema: Schema<ICoupon> = new Schema(
  {
    code: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true,
      index: true, // Fast lookup by code
    },
    discountType: {
      type: String,
      enum: ["percentage", "fixed"],
      required: true,
    },
    discountValue: {
      type: Number,
      required: true,
      min: 0, // No negative discounts
      validate: {
        validator: function (value: number) {
          if (this.discountType === "percentage") return value <= 100;
          return true; // No upper limit for fixed amounts
        },
        message: "Percentage discount cannot exceed 100",
      },
    },
    minOrderAmount: {
      type: Number,
      min: 0,
      default: 0, // No minimum by default
    },
    maxUses: {
      type: Number,
      min: 1,
      default: null, // Null means unlimited uses
    },
    usedCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    expiresAt: {
      type: Date,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

// Pre-save hook: Validate usage limits
couponSchema.pre("save", function (next) {
  if (this.maxUses !== null && this.usedCount > this.maxUses) {
    next(new Error("Used count cannot exceed maximum uses"));
  }
  if (this.expiresAt && this.expiresAt < new Date()) {
    this.isActive = false; // Auto-deactivate if expired
  }
  next();
});

// Indexes for optimization
couponSchema.index({ code: 1 }); // Fast lookup by coupon code
couponSchema.index({ isActive: 1, expiresAt: 1 }); // Fast filtering of active/valid coupons

const Coupon =mongoose.models.coupon || mongoose.model<ICoupon>("Coupon", couponSchema);
export default Coupon;