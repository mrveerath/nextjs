import dbConnect from "@/lib/dbConnect";
import NationalDocuments from "@/models/schemas/NationalDocuments";
import Person from "@/models/schemas/Person";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
    try {
        await dbConnect();
        const { id } = await params;

        if (!id) {
            return NextResponse.json({ error: "National Document ID is required" }, { status: 400 });
        }

        const docs = await NationalDocuments.findById(id)
            .lean();

        if (!docs) {
            return NextResponse.json({ error: "Person not found" }, { status: 404 });
        }


        return NextResponse.json(
            {
                message: "Person retrieved successfully",
                data: docs,
            },
            { status: 200 }
        );
    } catch (error) {
        console.error("Error fetching person:", error);
        return NextResponse.json(
            {
                error: "Failed to retrieve person",
                details: error instanceof Error ? error.message : "Unknown error",
            },
            { status: 500 }
        );
    }
}
export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
    try {
        const { userId } = await req.json();
        const { id } = await params; // Use the params from the destructured parameter

        if (!userId || !id) {
            return NextResponse.json(
                { error: "Please Provide The National Document Id And UserId" },
                { status: 400 }
            );
        }

        const deletedND = await NationalDocuments.findByIdAndDelete(id); // Add await
        if (!deletedND) {
            return NextResponse.json(
                { error: "National Document not found" },
                { status: 404 }
            );
        }

        const user = await Person.findById(userId); // Find by userId, not document id
        if (user) {
            user.nationalDocuments = user.nationalDocuments.filter((docs: any) => docs._id != id);
            await user.save();
            return NextResponse.json(
                { message: "User National Document Deleted" },
                { status: 200 }
            );
        }

        return NextResponse.json(
            { error: "User not found" },
            { status: 404 }
        );

    } catch (error) {
        return NextResponse.json(
            { error: "Internal Server Error", err: error },
            { status: 500 }
        );
    }
}
export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
    try {
        const { id } = await params;
        const { newDocument } = await req.json();

        if (!id || !newDocument) {
            return NextResponse.json({ error: "Please provide the person ID or document details" }, { status: 400 });
        }

        const existedPerson = await Person.findById(id);
        if (!existedPerson) {
            return NextResponse.json({ error: "No person exists with the provided ID" }, { status: 400 });
        }

        const createdDocument = new NationalDocuments(newDocument);
        await createdDocument.save();

        existedPerson.nationalDocuments.push(createdDocument._id);
        await existedPerson.save();

        return NextResponse.json({ message: "A new document is created successfully", document: createdDocument }, { status: 200 });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
    }
}
