import mongoose, { Schema, Document } from "mongoose";
// import sanitizeHtml from "sanitize-html";

export interface IDimensions {
  length: number;
  width: number;
  height: number;
}

export interface IProduct extends Document {
  _id:mongoose.Types.ObjectId
  name: string;
  description: string;
  basePrice: number;
  variants: mongoose.Types.ObjectId[]; 
  stock: number; 
  category: mongoose.Types.ObjectId; 
  manufacturer: mongoose.Types.ObjectId; 
  images: string[];
  isActive: boolean;
  visibility: "public" | "private" | "archived"; 
  sku?: string;
  tags?: string[];
  weight?: number;
  dimensions?: IDimensions;
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
  totalStock?: number; 
}

/**
 * Product Schema for e-commerce application
 */
const productSchema: Schema<IProduct> = new Schema(
  {
    /** Product name, indexed for fast lookup */
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
      index: true,
    },
    /** Sanitized product description */
    description: {
      type: String,
      required: true,
      maxlength: 5000,
    },
    /** Base price of the product */
    basePrice: {
      type: Number,
      required: true,
      min: 0,
    },
    /** References to product variants */
    variants: [{
      type: mongoose.Schema.Types.ObjectId,
      ref: "ProductVariant",
    }],
    /** Total stock (optional, can be overridden by virtual) */
    stock: {
      type: Number,
      required: true,
      min: 0,
      index: true,
    },
    /** Reference to category */
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
      index: true,
    },
    /** Reference to manufacturer */
    manufacturer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Manufacturer",
      required: true,
      index: true,
    },
    /** Array of image URLs */
    images: {
      type: [String],
      validate: [(v: string[]) => v.length <= 10, "Too many images (max 10)"],
      default: ["https://example.com/default-product-image.png"],
    },
    /** Product active status */
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
    /** Visibility for filtering (public, private, archived) */
    visibility: {
      type: String,
      enum: ["public", "private", "archived"],
      default: "public",
      index: true,
    },
    /** Stock Keeping Unit, unique if provided */
    sku: {
      type: String,
      unique: true,
      sparse: true,
      trim: true,
    },
    /** Tags for categorization and search */
    tags: [{
      type: String,
      trim: true,
      maxlength: 50,
    }],
    /** Product weight in grams */
    weight: {
      type: Number,
      min: 0,
    },
    /** Product dimensions */
    dimensions: {
      length: { type: Number, min: 0 },
      width: { type: Number, min: 0 },
      height: { type: Number, min: 0 },
    },
    /** User who created the product */
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

// Virtual for total stock from variants
productSchema.virtual("totalStock", {
  ref: "ProductVariant",
  localField: "_id",
  foreignField: "productId",
  count: false,
  justOne: false,
  options: { sum: { field: "stock" } }, // Hypothetical, use aggregation in practice
});

// Pre-save hooks
productSchema.pre("save", function (next) {
  // this.description = sanitizeHtml(this.description);
  if (!this.sku) {
    this.sku = `${this.name.slice(0, 3).toUpperCase()}-${Date.now()}`;
  }
  if (!this.images || this.images.length === 0) {
    this.images = ["https://example.com/default-product-image.png"];
  }
  next();
});

// Indexes for filtering
productSchema.index({ category: 1, isActive: 1, visibility: 1 }); // Filter by category and status
productSchema.index({ stock: 1, basePrice: 1 }); // Filter by stock and price
productSchema.index({ manufacturer: 1 });
productSchema.index({ name: "text", description: "text", tags: "text" }); // Full-text search

const Product = mongoose.models.Product || mongoose.model<IProduct>("Product", productSchema);
export default Product;