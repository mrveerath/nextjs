import mongoose, { Schema, Document } from "mongoose";

interface IWishlistItem {
  productId: mongoose.Types.ObjectId; // Links to Product
  addedAt: Date; // When the product was added to the wishlist
}

interface IWishlist extends Document {
  userId: mongoose.Types.ObjectId; // Unique per user
  items: IWishlistItem[];
  updatedAt: Date; // Tracks last modification
}

const wishlistSchema: Schema<IWishlist> = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true, // Ensures one wishlist per user
      index: true, // Fast lookup by user
    },
    items: [
      {
        productId: {
          type: Schema.Types.ObjectId,
          ref: "Product",
          required: true,
        },
        addedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
    updatedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: false } // Only updatedAt is needed, createdAt isn’t critical
);

// Pre-save hook: Update timestamp on modification
wishlistSchema.pre("save", function (next) {
  this.updatedAt = new Date();
  next();
});

// Indexes for optimization
wishlistSchema.index({ userId: 1 }); // Fast retrieval by user
wishlistSchema.index({ "items.productId": 1 }); // Fast checks for specific products in wishlist

const Wishlist =mongoose.models.Wishlist || mongoose.model<IWishlist>("Wishlist", wishlistSchema);
export default Wishlist;