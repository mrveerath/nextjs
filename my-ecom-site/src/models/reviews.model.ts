import mongoose, { Schema, Document } from "mongoose";

interface IReview extends Document {
  userId: mongoose.Types.ObjectId; // The customer who wrote the review
  productId: mongoose.Types.ObjectId; // The product being reviewed
  score: number; // Rating from 1 to 5
  comment?: string; // Optional review text
  isVerified: boolean; // Indicates if the reviewer purchased the product
  createdAt: Date;
  updatedAt: Date;
}

const reviewSchema: Schema<IReview> = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true, // Fast filtering by user
    },
    productId: {
      type: Schema.Types.ObjectId,
      ref: "Product",
      required: true,
      index: true, // Fast filtering by product
    },
    score: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
      validate: {
        validator: Number.isInteger,
        message: "Score must be an integer between 1 and 5",
      },
    },
    comment: {
      type: String,
      trim: true,
      maxlength: [500, "Comment cannot exceed 500 characters"],
    },
    isVerified: {
      type: Boolean,
      default: false, // Set to true if the user purchased the product
    },
  },
  { timestamps: true }
);

// Ensure a user can only review a product once
reviewSchema.index({ userId: 1, productId: 1 }, { unique: true });

// Indexes for optimization
reviewSchema.index({ productId: 1, createdAt: -1 }); // Fast retrieval of recent reviews per product
reviewSchema.index({ productId: 1, isVerified: 1 }); // Fast filtering of verified reviews

const Review =mongoose.models.reviews || mongoose.model<IReview>("Review", reviewSchema);
export default Review;