import dbConnect from "@/lib/dbConnect";
import User, { IUser } from "@/models/user.model";

export async function PUT(req: Request) {
  try {
    const { user, otp } = await req.json();
    if (!user || !otp) {
      return new Response(JSON.stringify({ error: "User ID or OTP is missing" }), { status: 400 });
    }

    await dbConnect();

    // Find user by email or phone
    const existedUser: IUser | null = await User.findOne({
      $or: [{ email: user }, { phone: user }],
    });

    if (!existedUser) {
      return new Response(JSON.stringify({ error: "User not found" }), { status: 404 });
    }

    // Verify OTP using the signedUpWith type
    const verifyOtp = await existedUser.verifyOtp(existedUser.signedUpWith, otp);

    if (!verifyOtp) {
      return new Response(JSON.stringify({ error: "Invalid or expired OTP" }), { status: 400 });
    }

    // Ensure the user document is updated in the response
    const updatedUser = await User.findById(existedUser._id);
    return new Response(
      JSON.stringify({
        message: `${existedUser.signedUpWith === "email" ? "Email" : "Phone"} verified successfully`,
        user: {
          id: updatedUser?._id,
          isEmailVerified: updatedUser?.isEmailVerified,
          isPhoneVerified: updatedUser?.isPhoneVerified,
        },
      }),
      { status: 200 }
    );
  } catch (error) {
    console.error("Verification error:", error);
    return new Response(JSON.stringify({ error: "Internal server error" }), { status: 500 });
  }
}