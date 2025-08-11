import dbConnect from "@/lib/dbConnect";
import Asset from "@/models/schemas/Assets";
import mongoose from "mongoose";
import { NextRequest, NextResponse } from "next/server";


interface LeaseDetails {
  startDate: Date | string;
  endDate: Date | string;
  provider: any;
  terms?: string;
}

interface PurchaseDetails {
  date: Date | string;
  from: any;
  amount: number;
  documentRef?: string;
}

interface AssetCreateRequest {
  name: string;
  location: {
    latitude: number;
    longitude: number;
  };
  isLeased: boolean;
  leaseDetails?: LeaseDetails;
  purchaseDetails?: PurchaseDetails;
  assetType: string;
  // ... other required fields from schema
}

export async function POST(req: NextRequest) {
  const session = await mongoose.startSession();
  session.startTransaction();
  
  try {
    await dbConnect();
    
    const { completeAssetData }: { completeAssetData: AssetCreateRequest } = await req.json();

    // 1. Validate core required fields
    const requiredFields = ['name', 'location', 'assetType'];
    const missingFields = requiredFields.filter(field => !completeAssetData[field]);
    if (missingFields.length > 0) {
      return NextResponse.json(
        { error: `Missing required fields: ${missingFields.join(', ')}` },
        { status: 400 }
      );
    }

    // 2. Validate location
    const { latitude, longitude } = completeAssetData.location;
    if (latitude === undefined || longitude === undefined || 
        latitude < -90 || latitude > 90 || 
        longitude < -180 || longitude > 180) {
      return NextResponse.json(
        { error: "Valid location coordinates are required (-90 to 90 lat, -180 to 180 lng)" },
        { status: 400 }
      );
    }

    // 3. Check for existing asset
    const existingAsset = await Asset.findOne({
      'location.latitude': latitude,
      'location.longitude': longitude,
      status: { $ne: "disposed" }
    }).session(session);

    if (existingAsset) {
      await session.abortTransaction();
      return NextResponse.json(
        { 
          error: "Asset already exists at this location",
          conflictDetails: {
            id: existingAsset._id,
            name: existingAsset.name,
            status: existingAsset.status,
            type: existingAsset.isLeased ? "leased" : "owned",
            ...(existingAsset.isLeased ? {
              leaseEnd: existingAsset.leaseDetails.endDate
            } : {})
          }
        },
        { status: 409 }
      );
    }

    // 4. Validate lease/purchase details
    if (completeAssetData.isLeased) {
      const { leaseDetails } = completeAssetData;
      if (!leaseDetails?.startDate || !leaseDetails?.endDate || !leaseDetails?.provider) {
        await session.abortTransaction();
        return NextResponse.json(
          { error: "Lease requires start date, end date, and provider" },
          { status: 400 }
        );
      }

      if (new Date(leaseDetails.startDate) >= new Date(leaseDetails.endDate)) {
        await session.abortTransaction();
        return NextResponse.json(
          { error: "Lease end date must be after start date" },
          { status: 400 }
        );
      }
    } else {
      const { purchaseDetails } = completeAssetData;
      if (!purchaseDetails?.date || !purchaseDetails?.from || !purchaseDetails?.amount) {
        await session.abortTransaction();
        return NextResponse.json(
          { error: "Purchase requires date, seller, and amount" },
          { status: 400 }
        );
      }
    }

    // 5. Create and save asset
    const newAsset = new Asset({
      ...completeAssetData,
      status: "active",
      lastUpdated: new Date(),
      verification: { verified: false, lastChecked: null }
    });

    const savedAsset = await newAsset.save({ session });

    await session.commitTransaction();

    return NextResponse.json(
      {
        success: true,
        assetId: savedAsset._id,
        message: "Asset registered successfully",
        nextSteps: completeAssetData.isLeased ? [
          "Upload signed lease agreement",
          "Schedule initial inspection"
        ] : [
          "Record deed/title information",
          "Update property tax records"
        ]
      },
      { status: 201 }
    );

  } catch (error) {
    await session.abortTransaction();
    
    console.error("Asset creation failed:", error);
    
    return NextResponse.json(
      {
        error: "Asset registration failed",
        ...(process.env.NODE_ENV === "development" && {
          details: error instanceof Error ? error.message : "Unknown error"
        })
      },
      { status: 500 }
    );
  } finally {
    session.endSession();
  }
}
/***
 * Get paginated list of assets with filters
 * @param req - Request containing query parameters
 */
export async function GET(req: NextRequest) {
    try {
        await dbConnect();
        
        const { searchParams } = new URL(req.url);
        const page = parseInt(searchParams.get('page') || '1');
        const limit = parseInt(searchParams.get('limit') || '10');
        const status = searchParams.get('status');
        const ownershipStatus = searchParams.get('ownershipStatus');
        const assetType = searchParams.get('assetType');
        const region = searchParams.get('region');
        const searchQuery = searchParams.get('q');

        const query: any = {};
        
        if (status) query.status = status;
        if (ownershipStatus) query.ownershipStatus = ownershipStatus;
        if (assetType) query.assetsType = assetType;
        if (region) query.region = region;
        
        if (searchQuery) {
            query.$or = [
                { name: { $regex: searchQuery, $options: 'i' } },
                { serialNumber: { $regex: searchQuery, $options: 'i' } },
                { description: { $regex: searchQuery, $options: 'i' } }
            ];
        }

        const total = await Asset.countDocuments(query);
        const assets = await Asset.find(query)
            .skip((page - 1) * limit)
            .limit(limit)
            .populate('region')
            .populate('assignedTo')
            .sort({ createdAt: -1 });

        return NextResponse.json({
            total,
            page,
            pages: Math.ceil(total / limit),
            assets
        });

    } catch (error) {
        console.error("List assets error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}


