import mongoose, { Schema, Document } from "mongoose";

interface IShippingRate extends Document {
  name: string; // e.g., "Standard Shipping", "Express Delivery"
  cost: number; // Shipping cost in base currency
  estimatedDays: number; // Estimated delivery time in days
  country: string; // Country code (e.g., "US", "UK") or "ALL" for global
  minOrderAmount?: number; // Minimum order value for this rate (e.g., free shipping over $50)
  isActive: boolean; // Enable/disable the shipping option
  createdAt: Date;
  updatedAt: Date;
}

const shippingRateSchema: Schema<IShippingRate> = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      index: true, // Fast lookup and sorting
    },
    cost: {
      type: Number,
      required: true,
      min: 0,
    },
    estimatedDays: {
      type: Number,
      required: true,
      min: 1,
      validate: {
        validator: Number.isInteger,
        message: "Estimated days must be an integer",
      },
    },
    country: {
      type: String,
      required: true,
      uppercase: true,
      trim: true,
      index: true, // Fast filtering by country
    },
    minOrderAmount: {
      type: Number,
      min: 0,
      default: 0, // No minimum by default
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

// Indexes for optimization
shippingRateSchema.index({ country: 1, isActive: 1 }); // Fast retrieval of active rates per country
shippingRateSchema.index({ name: 1, country: 1 }); // Fast lookup by name and country

const ShippingRate =mongoose.models.shippingRate || mongoose.model<IShippingRate>("ShippingRate", shippingRateSchema);
export default ShippingRate;