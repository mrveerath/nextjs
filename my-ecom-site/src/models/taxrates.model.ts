import mongoose, { Schema, Document, Model } from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

interface IAdmin extends Document {
  name: string;
  email: string;
  password: string;
  adminType: "super" | "product" | "order" | "support"; // Categories of admins
  isActive: boolean;
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;

  // Instance method
  comparePassword(candidatePassword: string): Promise<boolean>;
}

interface IAdminModel extends Model<IAdmin> {
  generateAccessToken(adminId: string): Promise<string>;
}

const adminSchema: Schema<IAdmin> = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email format"],
      index: true, // Fast lookup by email
    },
    password: {
      type: String,
      required: true,
      minlength: 8,
      match: [
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character",
      ],
    },
    adminType: {
      type: String,
      enum: ["super", "product", "order", "support"],
      required: true,
      index: true, // Fast filtering by type
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    lastLogin: {
      type: Date,
    },
  },
  { timestamps: true }
);

// Pre-save hook: Hash password
adminSchema.pre("save", async function (next) {
  try {
    if (this.isModified("password")) {
      const salt = await bcrypt.genSalt(10);
      this.password = await bcrypt.hash(this.password, salt);
    }
    next();
  } catch (error) {
    next(error as Error);
  }
});

// Instance method: Compare password
adminSchema.methods.comparePassword = async function (candidatePassword: string): Promise<boolean> {
  return bcrypt.compare(candidatePassword, this.password);
};

// Static method: Generate access token
adminSchema.statics.generateAccessToken = async function (adminId: string): Promise<string> {
  const admin = await this.findById(adminId);
  if (!admin) throw new Error("Admin not found");
  const secret = process.env.TOKEN_SECRET_KEY || "default-secret";
  return jwt.sign({ id: admin._id, email: admin.email, adminType: admin.adminType }, secret, { expiresIn: "1h" });
};

// Indexes for optimization
adminSchema.index({ email: 1 }); // Fast email lookups
adminSchema.index({ adminType: 1, isActive: 1 }); // Fast filtering of active admins by type

const Admin =mongoose.models.admins || mongoose.model<IAdmin, IAdminModel>("Admin", adminSchema);
export default Admin;