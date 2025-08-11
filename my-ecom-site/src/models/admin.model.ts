import mongoose, { Schema, Document, Types } from "mongoose";
import bcrypt from "bcrypt";

// Define the AdminRoles enum
export enum AdminRoles {
    superAdmin = "super_admin",
    regionalManager = "regional_admin",
    departmentHead = "department_head",
    regionalAccountant = "regional_accountant",
    employee = "employee",
    callCenterAgent = "call_center_agent",
    deliveryDriver = "delivery_driver",
    warehouseManager = "warehouse_manager",
    deliveryBoy = "delivery_boy",
    securityGuard = "security_guard",
    workers = "workers",
}

// Define the IAdmin interface
export interface IAdmin extends Document {
    _id: Types.ObjectId;
    personId: string;
    userId: string;
    password: string; 
    adminType: AdminRoles | string;
    lastLogin: Date;

    comparePassword: (password: string) => Promise<boolean>;
}

// Define the admin schema
const adminSchema: Schema<IAdmin> = new Schema(
    {
        personId: {
            type: String,
            required: [true, "Person ID is required"],
            trim: true,
            unique: true,
        },
        userId: {
            type: String,
            required: [true, "User ID is required"],
            trim: true,
            unique: true,
        },
        password: {
            type: String,
            required: [true, "Password is required"],
            minlength: [6, "Password must be at least 6 characters long"],
        },
        adminType: {
            type: String,
            enum: Object.values(AdminRoles),
            required: [true, "Admin role is required"],
        },
        lastLogin: {
            type: Date,
            default: null,
        },
    },
    { timestamps: true }
);
adminSchema.pre("save", async function (next) {
    const admin = this as IAdmin;
    if (!admin.isModified("password")) return next();
    try {
        const salt = await bcrypt.genSalt(10);
        admin.password = await bcrypt.hash(admin.password, salt);
        next();
    } catch (error) {
        next(error as Error);
    }
});

// Method to compare passwords
adminSchema.methods.comparePassword = async function (password: string): Promise<boolean> {
    const admin = this as IAdmin;
    return bcrypt.compare(password, admin.password);
};

// Indexes
adminSchema.index({ personId: 1 }, { unique: true });
adminSchema.index({ userId: 1 }, { unique: true });

// Create and export the model
const Admin = mongoose.models.Admin || mongoose.model<IAdmin>("Admin", adminSchema);
export default Admin;