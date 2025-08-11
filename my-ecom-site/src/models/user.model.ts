import mongoose, { Schema, Document, Model } from "mongoose";
import crypto from "crypto";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

// Interface definitions
interface IAddress {
  street: string;
  city: string;
  state?: string;
  postalCode: string;
  country: string;
  isDefault: boolean;
}

interface IPreferences {
  newsletter: boolean;
  communication: "email" | "sms";
}

interface IVerificationLog {
  type: "email" | "phone";
  token: string;
  sentAt: Date;
  verifiedAt?: Date;
  attempts: number;
}

interface ILoginAttempt {
  timestamp: Date;
  ipAddress: string;
  userAgent: string;
  success: boolean;
}

interface IRefreshToken {
  token: string;
  expiresAt: Date;
  createdAt: Date;
}

type IRegion = "Koshi" | "Madhesh" |"Bagmati" |"Gandaki" |"Lumbini" | "Karnali" | "Sudurpaschim"


export interface IUser extends Document {
  name: string;
  email: string;
  phone: string;
  password: string;
  addresses: IAddress[];
  signedUpWith: "email" | "phone";
  cartId?: mongoose.Types.ObjectId;
  wishlistId?: mongoose.Types.ObjectId;
  region:IRegion;
  orderHistory: mongoose.Types.ObjectId[];
  preferences: IPreferences;
  isActive: boolean;
  refreshTokens: IRefreshToken[];
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  isUserVerified: boolean;
  verificationToken?: string;
  verificationTokenExpiry?: Date;
  googleId?: string;
  facebookId?: string;
  instagramId?: string;
  lastLogin?: Date;
  isTwoFactorEnabled: boolean;
  profileCompletion: number;
  referralCode: string;
  referredBy?: string;
  createdAt: Date;
  updatedAt: Date;
  verificationLogs: IVerificationLog[];
  loginAttempts: ILoginAttempt[];
  failedLoginCount: number;
  isLocked: boolean;
  lockedUntil?: Date;
  isDeleted: boolean;
  deletedAt?: Date;
  passwordResetToken?: string;
  passwordResetExpiry?: Date;

  generateVerification(type: "email" | "phone"): Promise<string>;
  verifyOtp(type: "email" | "phone", otp: string): Promise<boolean>;
  recordLoginAttempt(ipAddress: string, userAgent: string, success: boolean): Promise<void>;
  validatePassword(password: string): Promise<boolean>;
  generatePasswordResetToken(): Promise<string>;
  verifyPasswordResetToken(token: string): Promise<boolean>;
}

interface IUserModel extends Model<IUser> {
  findByInstagramId(instagramId: string): Promise<IUser | null>;
  findByEmail(email: string): Promise<IUser | null>;
  findByPhone(phone: string): Promise<IUser | null>;
  generateAccessToken(userId: string): Promise<string>;
  generateRefreshToken(userId: string): Promise<string>;
  cleanupExpiredTokens(userId: string): Promise<void>;
}

// Schema definition with type safety
const userSchema = new Schema<IUser, IUserModel>(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      unique: true,
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email"],
    },
    signedUpWith: { type: String, enum: ["email", "phone"] as const, required: true },
    phone: {
      type: String,
      unique: true,
      match: [/^\+[1-9]\d{9,14}$/, "Please enter a valid phone number with country code"],
      index: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"] as const,
      minlength: [8, "Password must be at least 8 characters"] as const,
    },
    addresses: [{
      street: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String },
      postalCode: { type: String, required: true },
      country: { type: String, required: true },
      isDefault: { type: Boolean, default: false },
    }],
    region:{ type: String, enum: ["Koshi", "Madhesh","Bagmati", "Gandaki", "Lumbini", "Karnali", "Sudurpaschim"] as const,required: true },
    cartId: { type: Schema.Types.ObjectId, ref: "Cart" },
    wishlistId: { type: Schema.Types.ObjectId, ref: "Wishlist" },
    orderHistory: [{ type: Schema.Types.ObjectId, ref: "Order" }],
    preferences: {
      newsletter: { type: Boolean, default: false },
      communication: { 
        type: String, 
        enum: ["email", "sms"] as const, 
        default: "email" 
      },
    },
    isActive: { type: Boolean, default: true },
    refreshTokens: [{
      token: { type: String, required: true },
      expiresAt: { type: Date, required: true },
      createdAt: { type: Date, required: true, default: Date.now },
    }],
    isEmailVerified: { type: Boolean, default: false },
    isPhoneVerified: { type: Boolean, default: false },
    isUserVerified: { type: Boolean, default: false },
    verificationToken: { type: String },
    verificationTokenExpiry: { type: Date },
    googleId: { type: String, sparse: true },
    facebookId: { type: String, sparse: true },
    instagramId: { type: String, sparse: true },
    lastLogin: { type: Date },
    isTwoFactorEnabled: { type: Boolean, default: false },
    profileCompletion: { type: Number, default: 0, min: 0, max: 100 },
    referralCode: {
      type: String,
      unique: true,
    },
    referredBy: { type: String },
    verificationLogs: [{
      type: { type: String, enum: ["email", "phone"] as const, required: true },
      token: { type: String, required: true },
      sentAt: { type: Date, required: true, default: Date.now },
      verifiedAt: { type: Date },
      attempts: { type: Number, default: 0, min: 0, max: 5 },
    }],
    loginAttempts: [{
      timestamp: { type: Date, required: true, default: Date.now },
      ipAddress: { type: String, required: true },
      userAgent: { type: String, required: true },
      success: { type: Boolean, required: true },
    }],
    failedLoginCount: { type: Number, default: 0, min: 0 },
    isLocked: { type: Boolean, default: false },
    lockedUntil: { type: Date },
    isDeleted: { type: Boolean, default: false },
    deletedAt: { type: Date },
    passwordResetToken: { type: String },
    passwordResetExpiry: { type: Date },
  },
  { timestamps: true }
);

// Pre-save hook with type safety
userSchema.pre("save", async function (next) {
  try {
    // Type assertion for 'this' context
    const user = this as IUser;

    // Password hashing
    if (user.isModified("password")) {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(user.password, salt);
    }

    // Referral code generation
    if (!user.referralCode) {
      let code: string;
      let attempts = 0;
      do {
        if (attempts++ > 10) throw new Error("Unable to generate unique referral code");
        code = crypto.randomBytes(4).toString("hex").toUpperCase();
      } while (await (user.constructor as IUserModel).exists({ referralCode: code }));
      user.referralCode = code;
    }

    // Lock status check
    if (user.lockedUntil && user.lockedUntil < new Date()) {
      user.isLocked = false;
      user.lockedUntil = undefined;
      user.failedLoginCount = 0;
    }

    // Verification token expiry check
    if (user.verificationTokenExpiry && user.verificationTokenExpiry < new Date()) {
      user.verificationToken = undefined;
      user.verificationTokenExpiry = undefined;
    }

    // Clean up verification logs
    user.verificationLogs = user.verificationLogs.filter(
      (log: IVerificationLog) => !log.verifiedAt && log.sentAt > new Date(Date.now() - 24 * 60 * 60 * 1000)
    );

    // Limit login attempts
    if (user.loginAttempts.length > 100) {
      user.loginAttempts = user.loginAttempts.slice(-100);
    }

    // Profile completion calculation
    const fields: (keyof IUser | string)[] = ["name", "email", "phone", "addresses", "preferences.newsletter", "isEmailVerified", "isPhoneVerified"];
    const filled = fields.filter((f) => {
      if (f === "addresses") return user.addresses.length > 0;
      if (f === "preferences.newsletter") return user.preferences.newsletter === true;
      return !!user.get(f as keyof IUser);
    }).length;
    user.profileCompletion = Math.round((filled / fields.length) * 100);

    next();
  } catch (error) {
    next(error as Error);
  }
});

// Instance methods with type safety
userSchema.methods.generateVerification = async function (this: IUser, type: "email" | "phone"): Promise<string> {
  const existingLog = this.verificationLogs.find(log => log.type === type && !log.verifiedAt);
  if (existingLog && existingLog.attempts >= 5) {
    throw new Error(`Maximum verification attempts reached for ${type}`);
  }

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  this.verificationLogs.push({
    type,
    token: otp,
    sentAt: new Date(),
    attempts: existingLog ? existingLog.attempts + 1 : 1,
  });

  if (!this.isEmailVerified && !this.isPhoneVerified) {
    this.verificationToken = otp;
    this.verificationTokenExpiry = new Date(Date.now() + 10 * 60 * 1000);
  }

  await this.save();
  return otp;
};

userSchema.methods.verifyOtp = async function (this: IUser, type: "email" | "phone", otp: string): Promise<boolean> {
  try {
    console.log(`Verifying OTP for ${type} - OTP: ${otp}`);

    // Find the matching verification log
    const logIndex = this.verificationLogs.findIndex(
      (log: IVerificationLog) =>
        log.type === type &&
        log.token === otp &&
        !log.verifiedAt &&
        log.sentAt > new Date(Date.now() - 10 * 60 * 1000) // Within 10 minutes
    );
    console.log(`Log Index: ${logIndex}, Logs:`, this.verificationLogs);

    if (logIndex === -1) {
      console.log("No matching OTP found or OTP expired");
      return false;
    }

    // Prepare update object
    const updates: any = {
      $set: {
        [`verificationLogs.${logIndex}.verifiedAt`]: new Date(),
        failedLoginCount: 0,
        isLocked: false,
        lockedUntil: undefined,
        isActive:true
      },
    };

    // Set verification status based on type
    if (type === "email") updates.$set.isEmailVerified = true;
    if (type === "phone") updates.$set.isPhoneVerified = true;

    // Clear verification token if it matches
    if (this.verificationToken === otp) {
      updates.$unset = {
        verificationToken: "",
        verificationTokenExpiry: "",
      };
    }

    console.log("Applying updates:", updates);
    await this.updateOne(updates);

    // Refresh the document to ensure we return the latest state
    const refreshedUser = await this.constructor.findById(this._id);
    console.log("User after update:", {
      isEmailVerified: refreshedUser?.isEmailVerified,
      isPhoneVerified: refreshedUser?.isPhoneVerified,
      verificationLogs: refreshedUser?.verificationLogs,
    });

    return true;
  } catch (error) {
    console.error("OTP verification failed:", error);
    return false;
  }
};

userSchema.methods.recordLoginAttempt = async function (
  this: IUser,
  ipAddress: string,
  userAgent: string,
  success: boolean
): Promise<void> {
  this.loginAttempts.push({ ipAddress, userAgent, success, timestamp: new Date() });
  if (!success) {
    this.failedLoginCount += 1;
    if (this.failedLoginCount >= 5) {
      this.isLocked = true;
      this.lockedUntil = new Date(Date.now() + 15 * 60 * 1000);
    }
  } else {
    this.failedLoginCount = 0;
    this.isLocked = false;
    this.lockedUntil = undefined;
    this.lastLogin = new Date();
  }
  await this.save();
};

userSchema.methods.validatePassword = async function (this: IUser, password: string): Promise<boolean> {
  try {
    return bcrypt.compare(password, this.password);
  } catch (error) {
    console.log(error);
    return false;
  }
};

userSchema.methods.generatePasswordResetToken = async function (this: IUser): Promise<string> {
  const token = crypto.randomBytes(20).toString("hex");
  this.passwordResetToken = crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");
  this.passwordResetExpiry = new Date(Date.now() + 15 * 60 * 1000);
  
  await this.save();
  return token;
};

userSchema.methods.verifyPasswordResetToken = async function (this: IUser, token: string): Promise<boolean> {
  const hashedToken = crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");

  if (
    this.passwordResetToken === hashedToken &&
    this.passwordResetExpiry &&
    this.passwordResetExpiry > new Date()
  ) {
    this.passwordResetToken = undefined;
    this.passwordResetExpiry = undefined;
    await this.save();
    return true;
  }
  return false;
};

// Static methods with type safety
userSchema.statics.findByInstagramId = async function (instagramId: string): Promise<IUser | null> {
  return this.findOne({ instagramId, isDeleted: false });
};

userSchema.statics.findByEmail = async function (email: string): Promise<IUser | null> {
  return this.findOne({ email, isDeleted: false }).select("+password");
};

userSchema.statics.findByPhone = async function (phone: string): Promise<IUser | null> {
  return this.findOne({ phone, isDeleted: false }).select("+password");
};

userSchema.statics.generateAccessToken = async function (userId: string): Promise<string> {
  const user = await this.findById(userId).select("+password");
  if (!user || user.isDeleted) throw new Error("User not found");
  
  const secret = process.env.TOKEN_SECRET_KEY;
  if (!secret || secret.length < 32) throw new Error("Invalid token secret key");
  
  return jwt.sign(
    { id: user._id!.toString(), email: user.email, role: user.role },
    secret,
    { expiresIn: "1h" }
  );
};

userSchema.statics.generateRefreshToken = async function (userId: string): Promise<string> {
  const user = await this.findById(new mongoose.Types.ObjectId(userId));
  if (!user || user.isDeleted) throw new Error("User not found");
  const secret = process.env.TOKEN_SECRET_KEY;
  if (!secret || secret.length < 32) throw new Error("Invalid token secret key");

  await this.cleanupExpiredTokens(userId);

  const token = jwt.sign({ id: user._id!.toString() }, secret, { expiresIn: "7d" });
  const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

  user.refreshTokens.push({ token, expiresAt, createdAt: new Date() });
  if (user.refreshTokens.length > 5) {
    user.refreshTokens = user.refreshTokens.slice(-5);
  }
  await user.save();

  return token;
};

userSchema.statics.cleanupExpiredTokens = async function (userId: string): Promise<void> {
  const user = await this.findById(userId);
  if (!user || user.isDeleted) return;

  user.refreshTokens = user.refreshTokens.filter(
    (token: IRefreshToken) => token.expiresAt > new Date()
  );
  await user.save();
};

// Query middleware
userSchema.pre("find", function (next) {
  this.where({ isDeleted: { $ne: true } });
  next();
});

// Indexes
userSchema.index({ "verificationLogs.token": 1 });
userSchema.index({ "refreshTokens.token": 1 });
userSchema.index({ isDeleted: 1 });
userSchema.index({ passwordResetToken: 1 });

// Model creation
const User = (mongoose.models.User as IUserModel) || 
  mongoose.model<IUser, IUserModel>("User", userSchema);

export default User;