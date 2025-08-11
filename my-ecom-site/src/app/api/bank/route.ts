import dbConnect from "@/lib/dbConnect";
import BankAccount from "@/models/schemas/BankAccount";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        await dbConnect();

        const {
            accountHolder,
            accountNumber,
            accountType,
            bankName,
            branchAddress,
            branchName,
            currency,
            currentBalance,
            isActive,
            minimumBalance = 0,
            purpose,
            routingNumber,
            swiftCode
        } = await req.json();

        // Validate required fields
        if (!accountHolder || !accountNumber || !bankName || !currency || !purpose) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        // Validate field formats
        const stringFields = [
            accountNumber, bankName, purpose, routingNumber, swiftCode, branchName
        ].filter(Boolean);

        if (stringFields.some(field => typeof field !== 'string' || field.trim() !== field)) {
            return NextResponse.json(
                { error: "Fields must be properly formatted strings" },
                { status: 400 }
            );
        }

        // Validate address
        if (!branchAddress || 
            !branchAddress.street || 
            !branchAddress.city || 
            !branchAddress.country) {
            return NextResponse.json(
                { error: "Branch address must include street, city, and country" },
                { status: 400 }
            );
        }

        // Check for existing account
        const existingBankAccount = await BankAccount?.findOne({
            accountNumber,
            bankName,
            accountHolder
        });

        if (existingBankAccount) {
            return NextResponse.json(
                { 
                    error: "Bank account with these details already exists",
                    accountId: existingBankAccount._id 
                },
                { status: 409 } // 409 Conflict is more appropriate than 204
            );
        }

        // Create new account
        const newBankAccount = new BankAccount({
            accountHolder,
            accountNumber,
            accountType,
            bankName,
            branchName,
            currency,
            currentBalance: Number(currentBalance) || 0,
            isActive: Boolean(isActive),
            minimumBalance: Number(minimumBalance) || 0,
            purpose,
            routingNumber,
            swiftCode,
            branchAddress
        });

        const savedAccount = await newBankAccount.save();

        if (!savedAccount) {
            return NextResponse.json(
                { error: "Failed to create bank account" },
                { status: 500 }
            );
        }

        return NextResponse.json(
            { 
                message: "Bank account successfully created", 
                accountId: savedAccount._id 
            },
            { status: 201 } // 201 Created is standard for successful POST
        );

    } catch (error) {
        console.error("Bank account creation error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}