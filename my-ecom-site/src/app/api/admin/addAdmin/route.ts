import dbConnect from "@/lib/dbConnect";
import Admin from "@/models/admin.model";

export default async function POST(req: Request) {
    try {
        const { email, password, adminType } = await req.json();
        if (!email || !password || !adminType) {
            return new Response(JSON.stringify({ error: "Email, password, and admin type are required" }), { status: 400 });
        }    
        await dbConnect();
        const admin = await Admin.findOne({ email });
        if (admin) {
            return new Response(JSON.stringify({ error: "Admin with this email already exists" }), { status: 400 });
        }
        const newAdmin = await new Admin({ email, password: hashedPassword, adminType, isActive: true }).save();
        return new Response(JSON.stringify({ message: "Admin added successfully", admin: newAdmin }), { status: 201 });
    } catch (error) {    
        return new Response(JSON.stringify({ error: "Internal server error" }), { status: 500 });
    }
}