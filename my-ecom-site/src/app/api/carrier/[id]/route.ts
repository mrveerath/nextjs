import { NextRequest, NextResponse } from "next/server";
import Carrier from "@/models/schemas/Carrier";
import dbConnect from "@/lib/dbConnect";

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
    try {
        await dbConnect();
        console.log(params)
        const {id} = params
        
        const carrier = await Carrier.findById(id)
            .select('-isDeleted') // Exclude soft-deleted field
            .lean(); // Convert to plain JavaScript object

        if (!carrier) {
            return NextResponse.json(
                { error: "Carrier not found" },
                { status: 404 }
            );
        }

        return NextResponse.json(carrier, { status: 200 });
    } catch (error) {
        console.error("Error fetching carrier:", error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}