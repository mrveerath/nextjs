import dbConnect from "@/lib/dbConnect";
import Person from "@/models/schemas/Person";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest, {params}:{ params: {id: string}}) {
  try {
    await dbConnect();
    const { id } =await params;

    if (!id) {
      return NextResponse.json({ error: "Person ID is required" }, { status: 400 });
    }
    console.log("The user id:", id);

    const person = await Person.findById(id)
      .lean();

    if (!person) {
      return NextResponse.json({ error: "Person not found" }, { status: 404 });
    }


    return NextResponse.json(
      {
        message: "Person retrieved successfully",
        data:person,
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
export async function PATCH (req:NextRequest,{params}:{params:{id:string}}){
  try {
    const {updateType,data} = await req.json()
    const {id} = await params
    if(!updateType ||!data ||!id){
      return NextResponse.json({error:"Please Provide UpdateType updateData And PersonId"},{status:400})
    }
    await dbConnect()
    const existedPerson = await Person.findById(id)
    if(!existedPerson){
      return NextResponse.json({error:"The Person Doesn't Exixt"},{status:404})
    }
    if(updateType === "address"){
      existedPerson.address = data;
      await existedPerson.save()
      return NextResponse.json({message:"The Person Address Is Updated Successfully"},{status:200})
    }
    else if(updateType === "personalDetail"){
      existedPerson.firstName = data.firstName
      existedPerson.lastName = data.lastName
      existedPerson.email = data.email
      existedPerson.department = data.department
      existedPerson.nationality = data.nationality
      existedPerson.dateOfBirth = data.dateOfBirth
      await existedPerson.save()
      return NextResponse.json({message:"The User Detail Is Updated Successfully"},{status:200})
    }
    else{
      return NextResponse.json({message:"Undefined Task"},{status:300})
    }
  } catch (error) {
    return NextResponse.json({error:"Internal Server Error",err:error},{status:500})
  }
}
export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
    try {
        await dbConnect();
        const { id } = await params;

        if (!id) {
            return NextResponse.json({ error: "Please provide the person ID" }, { status: 400 });
        }

        const isDeleted = await Person.findByIdAndDelete(id);
        if (!isDeleted) {
            return NextResponse.json({ error: "Failed to delete person" }, { status: 412 });
        }

        return NextResponse.json({ message: "Person deleted successfully" }, { status: 200 });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}
