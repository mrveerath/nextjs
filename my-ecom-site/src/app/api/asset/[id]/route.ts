import { NextRequest, NextResponse } from "next/server";
import Asset from "@/models/schemas/Assets";
import dbConnect from "@/lib/dbConnect";


/**
 * Update an existing asset
 * @param req - Request containing updated asset data
 * @param params - Route parameters
 */
export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
    try {
        await dbConnect();
        
        const updateData = await req.json();
        
        // Check if asset exists
        const existingAsset = await Asset.findById(params.id);
        if (!existingAsset) {
            return NextResponse.json(
                { error: "Asset not found" },
                { status: 404 }
            );
        }

        // Prevent changing serial number to an existing one
        if (updateData.serialNumber && updateData.serialNumber !== existingAsset.serialNumber) {
            const assetWithNewSerial = await Asset.findOne({ 
                serialNumber: updateData.serialNumber 
            });
            
            if (assetWithNewSerial) {
                return NextResponse.json(
                    { error: "Another asset already uses this serial number" },
                    { status: 409 }
                );
            }
        }

        // Validate ownership status changes
        if (updateData.ownershipStatus && updateData.ownershipStatus !== existingAsset.ownershipStatus) {
            if (existingAsset.ownershipStatus === 'leased' && updateData.ownershipStatus === 'owned') {
                if (!updateData.purchasedFrom || !updateData.purchasedDate) {
                    return NextResponse.json(
                        { error: "Purchase details are required when changing to owned" },
                        { status: 400 }
                    );
                }
            }
            
            if (updateData.ownershipStatus === 'leased') {
                if (!updateData.leaseProvider || !updateData.leaseStartDate || !updateData.leaseEndDate) {
                    return NextResponse.json(
                        { error: "Lease details are required when changing to leased" },
                        { status: 400 }
                    );
                }
            }
        }

        // Update asset
        const updatedAsset = await Asset.findByIdAndUpdate(
            params.id,
            { ...updateData, updatedAt: new Date() },
            { new: true }
        ).populate('updatedBy');

        return NextResponse.json(
            { message: "Asset updated successfully", asset: updatedAsset }
        );

    } catch (error) {
        console.error("Update asset error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
/**
 * Delete an asset
 * @param req - Request
 * @param params - Route parameters
 */
export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
    try {
        await dbConnect();
        
        // Check if asset exists
        const asset = await Asset.findById(params.id);
        if (!asset) {
            return NextResponse.json(
                { error: "Asset not found" },
                { status: 404 }
            );
        }

        // Prevent deletion of assets with maintenance history
        if (asset.maintainanceHistory && asset.maintainanceHistory.length > 0) {
            return NextResponse.json(
                { error: "Cannot delete asset with maintenance history" },
                { status: 400 }
            );
        }

        // Soft delete (set status to disposed) or hard delete
        // await Asset.findByIdAndUpdate(params.id, { status: "disposed" });
        await Asset.findByIdAndDelete(params.id);

        return NextResponse.json(
            { message: "Asset deleted successfully" }
        );

    } catch (error) {
        console.error("Delete asset error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
/**
 * Transfer asset to new owner/department/location
 * @param req - Request containing transfer details
 * @param params - Route parameters
 */
export async function POST(req: NextRequest, { params }: { params: { id: string } }) {
    try {
        await dbConnect();
        
        const { newAssignedTo, newDepartment, newLocation, notes } = await req.json();
        
        // Check if asset exists
        const asset = await Asset.findById(params.id);
        if (!asset) {
            return NextResponse.json(
                { error: "Asset not found" },
                { status: 404 }
            );
        }

        // Validate new assignment
        if (!newAssignedTo) {
            return NextResponse.json(
                { error: "New assigned admin is required" },
                { status: 400 }
            );
        }

        // Update asset
        const updatedAsset = await Asset.findByIdAndUpdate(
            params.id,
            { 
                assignedTo: newAssignedTo,
                department: newDepartment || asset.department,
                location: newLocation || asset.location,
                notes: notes ? `${asset.notes || ''}\nTransfer: ${notes}` : asset.notes,
                updatedAt: new Date()
            },
            { new: true }
        ).populate('assignedTo');

        return NextResponse.json(
            { message: "Asset transferred successfully", asset: updatedAsset }
        );

    } catch (error) {
        console.error("Transfer asset error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
/**
 * Update an existing asset
 * @param req - Request containing updated asset data
 * @param params - Route parameters
 */
export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
    try {
        await dbConnect();
        
        const updateData = await req.json();
        
        // Check if asset exists
        const existingAsset = await Asset.findById(params.id);
        if (!existingAsset) {
            return NextResponse.json(
                { error: "Asset not found" },
                { status: 404 }
            );
        }

        // Prevent changing serial number to an existing one
        if (updateData.serialNumber && updateData.serialNumber !== existingAsset.serialNumber) {
            const assetWithNewSerial = await Asset.findOne({ 
                serialNumber: updateData.serialNumber 
            });
            
            if (assetWithNewSerial) {
                return NextResponse.json(
                    { error: "Another asset already uses this serial number" },
                    { status: 409 }
                );
            }
        }

        // Validate ownership status changes
        if (updateData.ownershipStatus && updateData.ownershipStatus !== existingAsset.ownershipStatus) {
            if (existingAsset.ownershipStatus === 'leased' && updateData.ownershipStatus === 'owned') {
                if (!updateData.purchasedFrom || !updateData.purchasedDate) {
                    return NextResponse.json(
                        { error: "Purchase details are required when changing to owned" },
                        { status: 400 }
                    );
                }
            }
            
            if (updateData.ownershipStatus === 'leased') {
                if (!updateData.leaseProvider || !updateData.leaseStartDate || !updateData.leaseEndDate) {
                    return NextResponse.json(
                        { error: "Lease details are required when changing to leased" },
                        { status: 400 }
                    );
                }
            }
        }

        // Update asset
        const updatedAsset = await Asset.findByIdAndUpdate(
            params.id,
            { ...updateData, updatedAt: new Date() },
            { new: true }
        ).populate('updatedBy');

        return NextResponse.json(
            { message: "Asset updated successfully", asset: updatedAsset }
        );

    } catch (error) {
        console.error("Update asset error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
/**
 * Get asset by ID
 * @param req - Request containing asset ID
 * @param params - Route parameters
 */
export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
    try {
        await dbConnect();
        
        const asset = await Asset.findById(params.id)
            .populate('purchasedFrom')
            .populate('leaseProvider')
            .populate('region')
            .populate('assignedTo')
            .populate('updatedBy')
            .populate('warehouse')
            .populate('maintainanceHistory');

        if (!asset) {
            return NextResponse.json(
                { error: "Asset not found" },
                { status: 404 }
            );
        }

        return NextResponse.json(asset);

    } catch (error) {
        console.error("Get asset error:", error);
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}