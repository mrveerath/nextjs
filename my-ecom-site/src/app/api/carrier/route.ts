import dbConnect from "@/lib/dbConnect";
import Carrier from "@/models/schemas/Carrier";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const { carrier } = await req.json();
        const { carrierBasicDetails, carrierContactInfo, contractDetails, serveServiceType, servedRegion, shippingCapabilities } = carrier;

        // Validation
        if (!carrierBasicDetails?.name || !carrierBasicDetails?.trackingUrl) {
            return NextResponse.json({ error: "Please Provide Carrier Basic Details" }, { status: 400 });
        }
        if (!carrierContactInfo?.phone || !carrierContactInfo?.email) {
            return NextResponse.json({ error: "Please Provide Carrier Contact Informations Like : ['phone',['email']]" }, { status: 400 });
        }
        if (!contractDetails || contractDetails.length === 0) {
            return NextResponse.json({ error: "Please Provide Atleast 1 Contact Detail" }, { status: 400 });
        }
        if (!serveServiceType || serveServiceType.length === 0) {
            return NextResponse.json({ error: "Please Provide Atleast 1 Service Type" }, { status: 400 });
        }
        if (!servedRegion || servedRegion.length === 0) {
            return NextResponse.json({ error: "Please Provide Atleast 1 Region" }, { status: 400 });
        }
        if (!shippingCapabilities || shippingCapabilities.length === 0) {
            return NextResponse.json({ error: "Please Provide Atleast 1 Shipping Capabilities" }, { status: 400 });
        }
        await dbConnect()
        // Check for existing carrier
        const existingCarrier = await Carrier.findOne({
            $or: [
                { name: carrierBasicDetails.name },
                { trackingUrl: carrierBasicDetails.trackingUrl },
                { "contractDetails.terms": { $in: contractDetails.map((c: any) => c.terms) } }
            ]
        });

        if (existingCarrier) {
            return NextResponse.json({ error: "Carrier with similar details already exists" }, { status: 409 });
        }

        // Create new carrier
        const newCarrier = new Carrier({
            name: carrierBasicDetails.name,
            contactInfo: carrierContactInfo,
            regionsServed: servedRegion,
            serviceTypes: serveServiceType,
            shippingCapabilities: shippingCapabilities,
            trackingUrl: carrierBasicDetails.trackingUrl,
            contractDetails: contractDetails,
            performanceMetrics: {
                onTimeDeliveryRate: 100,
                avgTransitTime: 0,
                damageRate: 0
            },
            rateStructure: {
                baseRate: 0,
                weightRate: 0,
                volumeRate: 0,
                currency: "USD",
                regionalSurcharges: []
            },
            totalShipments: 0,
            totalCost: 0
        });

        const savedCarrier = await newCarrier.save();

        return NextResponse.json({ 
            message: "Carrier created successfully", 
            carrier: savedCarrier._id
        }, { status: 201 });

    } catch (error) {
        console.error("Error creating carrier:", error);
        return NextResponse.json({ 
            error: "Internal Server Error", 
            details: error instanceof Error ? error.message : String(error) 
        }, { status: 500 });
    }
}

// Add other HTTP methods as needed
export async function GET(req: NextRequest) {
    try {
        const carriers = await Carrier.find({ isDeleted: false });
        return NextResponse.json(carriers, { status: 200 });
    } catch (error) {
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}