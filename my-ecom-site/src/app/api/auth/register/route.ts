import dbConnect from "@/lib/dbConnect";
import { sendOtpToTheUser } from "@/lib/email";
import { sendWhatsAppMessage } from "@/lib/whatsappSms"; // Assuming SMS OTP function
import User from "@/models/user.model";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const { signinType, emailOrPhone, name,password,region } = await req.json();

        if (!signinType || !name || !password || !region) {
            return NextResponse.json({ error: "Signin type and name are required" }, { status: 400 });
        }

        if (signinType !== "email" && signinType !== "phone") {
            return NextResponse.json({ error: "Invalid signin type" }, { status: 400 });
        }

        await dbConnect();

        if (signinType === "email") {
            if (!emailOrPhone) {
                return NextResponse.json({ error: "Email is required for email sign-in" }, { status: 400 });
            }

            const existingUser = await User.findOne({ email:emailOrPhone });
            if (existingUser) {
                return NextResponse.json({ error: "User with this email already exists" }, { status: 400 });
            }

            const user = await new User({ email: emailOrPhone, name,phone:'', role: "user",signedUpWith: "email" ,password, isActive: false,region }).save();
            const token = await user.generateVerification("email");

            const otpSent:boolean = await sendOtpToTheUser(emailOrPhone, token,'Validation');
            if (!otpSent) {
                return NextResponse.json({ error: "Failed to send OTP. Try again." }, { status: 500 });
            }
            await user.save();

            return NextResponse.json({ message: "User created. OTP sent via email.", user:{email:emailOrPhone,signedUpWith: "email"} }, { status: 201 });

        } else if (signinType === "phone") {
            if (!emailOrPhone) {
                return NextResponse.json({ error: "Phone number is required for phone sign-in" }, { status: 400 });
            }

            const existingUser = await User.findOne({ phone: emailOrPhone });
            if (existingUser) {
                return NextResponse.json({ error: "User with this phone number already exists" }, { status: 400 });
            }

            const user = await new User({ phone: emailOrPhone, name,signedUpWith: "phone", email:"", password,role: "user", isActive: false,region }).save();
            const token = await user.generateVerification("phone");

            const otpSent = await sendWhatsAppMessage(emailOrPhone, "otp_verification",[token]);
            if (!otpSent) {
                return NextResponse.json({ error: "Failed to send OTP. Try again." }, { status: 500 });
            }
            await user.save();

            return NextResponse.json({ message: "User created. OTP sent via SMS.", user:{email:emailOrPhone,signedUpWith: "email"} }, { status: 201 });
        }
    } catch (error) {
        console.error("Registration error:", error);
        return NextResponse.json({ error: "Internal server error" }, { status: 500 });
    }
}

// Handle GET requests
export async function GET() {
    return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
}
