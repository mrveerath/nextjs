import dbConnect from "@/lib/dbConnect";
import NationalDocuments, { INationalDocuments } from "@/models/schemas/NationalDocuments";
import Person from "@/models/schemas/Person";
import { NextRequest, NextResponse } from "next/server";

// POST: Create a new person with national documents
export async function POST(req: NextRequest) {
  try {
    await dbConnect();
    const body = await req.json();
    console.log(body);

    // Destructure person details
    const {
      firstName,
      lastName,
      email,
      phone,
      department,
      nationality,
      dateOfBirth,
      imageUrl,
      address,
      socialMediaLinks,
      nationalDocuments,
    } = body;

    // Validate required person fields
    const requiredFields = { firstName, lastName, email, department, nationality, dateOfBirth, address };
    if (Object.values(requiredFields).some((field) => !field || (typeof field === "string" && !field.trim()))) {
      return NextResponse.json({ error: "Please provide all required person details" }, { status: 400 });
    }

    // Check if person already exists
    const existedPerson = await Person.findOne({
      firstName,
      email,
      department,
      nationality,
    });

    if (existedPerson) {
      return NextResponse.json({ error: "This person already exists" }, { status: 400 });
    }

    // Validate and create national documents (array expected)
    let createdNationalDocs: INationalDocuments[] = [];
    if (nationalDocuments && Array.isArray(nationalDocuments) && nationalDocuments.length > 0) {
      const nationalDocsPromises = nationalDocuments.map(async (doc) => {
        const {
          name,
          documentType,
          documentNumber,
          issuedDate,
          issuedAuthority,
          country,
          documentFileUrl,
          verificationStatus,
          remarks = "", // Optional field with default
        } = doc;

        // Validate required document fields
        const requiredDocFields = {
          name,
          documentType,
          documentNumber,
          issuedDate,
          issuedAuthority,
          country,
          documentFileUrl,
          verificationStatus,
        };
        if (Object.values(requiredDocFields).some((field) => !field || (typeof field === "string" && !field.trim()))) {
          throw new Error(`Invalid document data for document number: ${documentNumber || "unknown"}`);
        }

        const newNationalDocument = new NationalDocuments({
          name,
          documentType,
          documentNumber,
          issuedDate: new Date(issuedDate), // Ensure date format
          issuedAuthority,
          country,
          documentFileUrl,
          verificationStatus,
          remarks,
        });

        return await newNationalDocument.save();
      });

      // Wait for all documents to be saved
      createdNationalDocs = await Promise.all(nationalDocsPromises);
    }

    // Create new person with linked national documents
    const newPerson = new Person({
      firstName,
      lastName,
      email,
      phone: phone || "", // Optional field
      department,
      nationality,
      dateOfBirth: new Date(dateOfBirth), // Ensure date format
      imageUrl: imageUrl || "", // Optional field
      address,
      socialMediaLinks, // Optional field (no default needed as schema might handle it)
      nationalDocuments: createdNationalDocs.map((doc) => doc._id), // Store only IDs
    });

    const savedPerson = await newPerson.save();

    // Return success response with saved data
    return NextResponse.json(
      {
        message: "Person created successfully",
        data: {
          person: savedPerson,
          nationalDocuments: createdNationalDocs,
        },
      },
      { status: 201 } // 201 for resource creation
    );
  } catch (error) {
    console.error("Error processing request:", error);
    return NextResponse.json(
      {
        error: "Failed to process request",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}
