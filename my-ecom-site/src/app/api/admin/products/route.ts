import Product from "@/app/Component/Product/Product";
import dbConnect from "@/lib/dbConnect";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    try {
        await dbConnect();
        const products = await Product.find();
        return NextResponse.json({ products }, { status: 200 });
    } catch (error) {
        console.error('Fetch error:', error);
        return NextResponse.json(
            { error: 'Failed to fetch products' },
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {
    try {
        await dbConnect();
        const product = await Product.createOne(await req.json());
        return NextResponse.json({ product }, { status: 201 });
    } catch (error) {
        console.error('Create error:', error);
        return NextResponse.json(
            { error: 'Failed to create product' },
            { status: 500 }
        );
    }
}