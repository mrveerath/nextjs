import mongoose, { Schema, Document, Types } from "mongoose";
import { IPerson } from "./Person";

// Array of valid currencies
export const currencies: string[] = [
    "USD", "EUR", "GBP", "JPY", "CAD", "AUD", "CHF", "CNY", "INR", "BRL",
    "RUB", "MXN", "ZAR", "KRW", "SGD", "NZD", "TRY", "AED", "SAR", "HKD"
];

export interface IBankAccount extends Document {
    _id: Types.ObjectId;
    accountNumber: string;
    currency: string;
    routingNumber?: string;
    bankName: string;
    currentBalance: number;
    swiftCode?: string;
    purpose: string;
    accountHolder: IPerson |Types.ObjectId;
    accountType: "savings" | "checking" | "business" | "investment";
    branchName?: string;
    branchAddress?: {
        street: string;
        city: string;
        state?: string;
        country: string;
        postalCode?: string;
    };
    createdAt: Date;
    updatedAt: Date;
    isActive: boolean;
    lastTransactionDate?: Date;
    minimumBalance?: number;
}

// Only define the schema and model if running on the server (Node.js environment)
let BankAccount: mongoose.Model<IBankAccount> | undefined;

if (typeof window === "undefined") {
    // Server-side only
    const BankAccountSchema: Schema = new Schema<IBankAccount>(
        {
            accountNumber: {
                type: String,
                required: true,
                unique: true,
                trim: true,
                index: true,
            },
            currency: {
                type: String,
                required: true,
                enum: currencies,
                uppercase: true,
                trim: true,
            },
            routingNumber: {
                type: String,
                required: false,
                trim: true,
            },
            bankName: {
                type: String,
                required: true,
                trim: true,
                index: true,
            },
            currentBalance: {
                type: Number,
                required: true,
                default: 0,
                min: 0,
            },
            swiftCode: {
                type: String,
                required: false,
                trim: true,
            },
            purpose: {
                type: String,
                required: true,
                trim: true,
            },
            accountHolder: {
                type: Schema.Types.ObjectId,
                ref: "Person",
                required: true,
                index: true,
            },
            accountType: {
                type: String,
                required: true,
                enum: ["savings", "checking", "business", "investment"],
                trim: true,
            },
            branchName: {
                type: String,
                required: false,
                trim: true,
            },
            branchAddress: {
                street: { type: String },
                city: { type: String },
                state: { type: String },
                country: { type: String },
                postalCode: { type: String },
            },
            isActive: {
                type: Boolean,
                default: true,
            },
            lastTransactionDate: {
                type: Date,
                required: false,
            },
            minimumBalance: {
                type: Number,
                required: false,
                default: 0,
                min: 0,
            },
        },
        {
            timestamps: true,
        }
    );

    BankAccount = mongoose.models.BankAccount || mongoose.model<IBankAccount>("BankAccount", BankAccountSchema);
}

export { BankAccount }; // Will be undefined on client-side
export default BankAccount; // Maintains default export compatibility