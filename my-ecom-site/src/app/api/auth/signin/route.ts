import { AUser } from "@/app/Context/AppProvider";
import dbConnect from "@/lib/dbConnect";
import User from "@/models/user.model";
import { NextRequest, NextResponse } from "next/server";
import { serialize } from "cookie";
import { sendOtpToTheUser } from "@/lib/email";
import { sendWhatsAppMessage } from "@/lib/whatsappSms";

// Extend AUser interface for the full response
interface LoginResponse extends AUser {
  accessToken: string;
  isPhoneVerified?: boolean;
}

// Partial response for unverified users
interface UnverifiedResponse {
  signedUpWith: "email" | "phone";
  email?: string;
  phone?: string;
}

export async function POST(req: NextRequest) {
  try {
    // Parse the request body
    const { emailOrPhone, password } = await req.json();
    console.table({ emailOrPhone, password });

    if (!emailOrPhone || !password) {
      return NextResponse.json(
        { error: "Email or phone and password are required" },
        { status: 400 }
      );
    }

    await dbConnect();

    // Find user by email or phone
    const user = await User.findOne({
      $or: [{ email: emailOrPhone }, { phone: emailOrPhone }],
    }).select("+password");

    if (!user) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    // Verify password
    const isPasswordCorrect = await user.validatePassword(password);
    if (!isPasswordCorrect) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    // Check account status
    if (user.isDeleted) {
      return NextResponse.json(
        { error: "Your account has been deleted" },
        { status: 401 }
      );
    }

    if (user.isLocked) {
      return NextResponse.json(
        { error: "Your account has been locked" },
        { status: 401 }
      );
    }

    // Determine registration method and verification status
    const signedUpWith = user.signedUpWith;
    if (!["email", "phone"].includes(signedUpWith)) {
      return NextResponse.json(
        { error: "Invalid registration method" },
        { status: 500 }
      );
    }

    let isVerified = false;
    let otpSentMessage = "";
    let unverifiedResponse: UnverifiedResponse = { signedUpWith };

    if (signedUpWith === "email") {
      isVerified = user.isEmailVerified || false;
      unverifiedResponse.email = user.email;
      if (!isVerified) {
        let token: string;
        if (!user.verificationTokenExpiry || user.verificationTokenExpiry < new Date()) {
          token = await user.generateVerification("email");
          await user.save();
        } else {
          token = user.verificationToken!;
        }
        await sendOtpToTheUser(user.email!, token, "Verification");
        otpSentMessage = "Email verification required. OTP sent to your email.";
      }
    } else if (signedUpWith === "phone") {
      isVerified = user.isPhoneVerified || false;
      unverifiedResponse.phone = user.phone;
      if (!isVerified) {
        let token: string;
        if (!user.verificationTokenExpiry || user.verificationTokenExpiry < new Date()) {
          token = await user.generateVerification("phone");
          await user.save();
        } else {
          token = user.verificationToken!;
        }
        await sendWhatsAppMessage(user.phone!, "otp_verification", [token]);
        otpSentMessage = "Phone verification required. OTP sent to your phone.";
      }
    }

    // If not verified, return partial response with OTP message
    if (!isVerified) {
      return NextResponse.json(
        { message: otpSentMessage, ...unverifiedResponse },
        { status: 403 }
      );
    }

    // If verified, proceed with full login
    const accessToken: string = await User.generateAccessToken(user._id!.toString());
    const refreshToken: string = await User.generateRefreshToken(user._id);

    const refreshTokenCookie = serialize("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    const response: LoginResponse = {
      _id: user._id!.toString(),
      phone: user.phone,
      email: user.email,
      name: user.name,
      role: user.role,
      profileCompletion: user.profileCompletion,
      isEmailVerified: user.isEmailVerified,
      isPhoneVerified: user.isPhoneVerified,
      referallCode: user.referralCode,
      accessToken,
    };

    return NextResponse.json(response, {
      status: 200,
      headers: {
        "Set-Cookie": refreshTokenCookie,
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function GET(req: NextRequest) {
  return NextResponse.json({ error: "Method not allowed" }, { status: 405 });
}