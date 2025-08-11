import mongoose, { Schema, Document } from "mongoose";

interface ICartItem {
  productId: mongoose.Types.ObjectId; // Links to Product
  variant?: { name: string; value: string }; // Matches Product.variants
  quantity: number;
}

interface ICart extends Document {
  userId: mongoose.Types.ObjectId; // Unique per user
  items: ICartItem[];
  updatedAt: Date; // Tracks last modification
}

const cartSchema: Schema<ICart> = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true, // Ensures one cart per user
      index: true, // Fast lookup by user
    },
    items: [
      {
        productId: {
          type: Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },
        variant: {
          name: { type: String }, // e.g., "Size"
          value: { type: String }, // e.g., "M"
        },
        quantity: {
          type: Number,
          required: true,
          min: 1,
          default: 1,
        },
      },
    ],
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: false } // Only updatedAt is needed, createdAt isn’t relevant
);

// Pre-save hook: Update timestamp on modification
cartSchema.pre("save", function (next) {
  this.updatedAt = new Date();
  next();
});

// Indexes for optimization
cartSchema.index({ userId: 1 }); // Fast retrieval by user
cartSchema.index({ "items.productId": 1 }); // Fast checks for specific products in cart

const Cart =mongoose.models.Cart || mongoose.model<ICart>("Cart", cartSchema);
export default Cart;