import mongoose, { Schema, Document } from "mongoose";

interface ICategory extends Document {
  name: string;
  description?: string;
  parentId?: mongoose.Types.ObjectId; // Reference to parent category for nesting
  isActive: boolean;
  slug?: string; // URL-friendly identifier (e.g., "smartphones")
  createdAt: Date;
  updatedAt: Date;
}

const categorySchema: Schema<ICategory> = new Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true, // Optimized for lookups and sorting
    },
    description: {
      type: String,
    },
    parentId: {
      type: Schema.Types.ObjectId,
      ref: "Category", // Self-reference for nesting
      default: null,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    slug: {
      type: String,
      unique: true,
      trim: true,
      lowercase: true,
    },
  },
  { timestamps: true }
);

// Pre-save hook: Generate slug from name if not provided
categorySchema.pre("save", function (next) {
  if (!this.slug) {
    this.slug = this.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-") // Replace non-alphanumeric with hyphen
      .replace(/(^-|-$)/g, ""); // Remove leading/trailing hyphens
  }
  next();
});

// Indexes for optimization
categorySchema.index({ parentId: 1 }); // Fast retrieval of subcategories
categorySchema.index({ slug: 1 }); // Fast URL-based lookups
categorySchema.index({ name: "text" }); // Full-text search on category names

const Category =mongoose.models.category || mongoose.model<ICategory>("category", categorySchema);
export default Category;