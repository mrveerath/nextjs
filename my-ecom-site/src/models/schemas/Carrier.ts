import mongoose, { Document, Schema, Types } from "mongoose";
import { IContacts } from "../Company";

// Shipping capabilities sub-document
export interface C_Shipping_Capabilites {
    method: "Air" | "Sea" | "Ground" | "Express" | "Other";
    maxWeight: number;
    maxVolume: number;
    avgTransitTime: number;
    specialRequirements?: string;
}

// Performance metrics sub-document
export interface C_Performance_Metric {
    onTimeDeliveryRate: number;
    avgTransitTime: number;
    damageRate: number;
    lastUpdated: Date;
}

// Regional surcharge sub-document
export interface C_Regional_Surcharge {
    region: string;
    surcharge: number;
    currency?: string;
}

// Rate structure sub-document
export interface C_Rate_Structure {
    baseRate: number;
    weightRate: number;
    volumeRate: number;
    currency: string;
    regionalSurcharges: C_Regional_Surcharge[];
    minimumCharge?: number;
    fuelSurchargeRate?: number;
}

// Contract details sub-document
export interface C_Contract_Detail {
    startDate: Date;
    endDate: Date;
    terms: string;
    negotiatedRates: boolean;
    documentUrl?: string[];
    renewalTerms?: string;
    contractStatus?: "Active" | "Expired" | "Terminated";
}

// Shipment history sub-document
export interface C_Shipment_History {
    procedurementId: Types.ObjectId;
    status: "scheduled" | "in-transit" | "delivered" | "delayed" | "lost";
    deliveryDate?: Date;
    shipmentTrackingNumber: string;
    actualTransitDays?: number;
}

// Main carrier interface
export interface ICarrier extends Document {
    name: string;
    contactInfo: Partial<IContacts>;
    isActive: boolean;
    createdAt: Date;
    updatedAt: Date;
    regionsServed: string[];
    serviceTypes: string[];
    shippingCapabilities: C_Shipping_Capabilites[];
    trackingUrl?: string;
    performanceMetrics: C_Performance_Metric;
    rateStructure: C_Rate_Structure;
    contractDetails?: C_Contract_Detail[];
    shipmentHistory: C_Shipment_History[];
    lastShipmentDate?: Date;
    totalShipments: number;
    totalCost: number;
    averageCostPerShipment?: number;
    maxShipmentCapacity?: number;
    serviceGuarantees?: {
        onTimeGuarantee: number;
        refundPolicy: "Full" | "Partial" | "None";
    };
    isDeleted?: boolean;
}

const CarrierSchema = new Schema<ICarrier>({
    name: { type: String, required: true, unique: true, maxlength: 100, trim: true },
    contactInfo: Schema.Types.Mixed,
    isActive: { type: Boolean, default: true },
    regionsServed: { type: [String], required: true },
    serviceTypes: { type: [String], required: true },
    shippingCapabilities: [{
        method: { type: String, required: true },
        maxWeight: { type: Number, required: true, min: 0.1 },
        maxVolume: { type: Number, required: true, min: 0.01 },
        avgTransitTime: { type: Number, required: true, min: 0 },
        specialRequirements: [{ type: String }],
    }],
    trackingUrl: { type: String, trim: true },
    performanceMetrics: {
        onTimeDeliveryRate: { type: Number, min: 0, max: 100, default: 100 },
        avgTransitTime: { type: Number, min: 0, default: 0 },
        damageRate: { type: Number, min: 0, max: 100, default: 0 },
        lastUpdated: { type: Date, default: Date.now },
    },
    rateStructure: {
        baseRate: { type: Number, required: true, min: 0 },
        weightRate: { type: Number, required: true, min: 0 },
        volumeRate: { type: Number, required: true, min: 0 },
        currency: { type: String, required: true, default: "USD" },
        regionalSurcharges: [{
            region: { type: String, required: true },
            surcharge: { type: Number, required: true, min: 0 },
            currency: { type: String },
        }],
        minimumCharge: { type: Number, min: 0 },
        fuelSurchargeRate: { type: Number, min: 0 },
    },
    contractDetails: [
        {
            startDate: { type: Date, required: true },
            endDate: { type: Date },
            terms: { type: String, required: true },
            negotiatedRates: { type: Boolean, required: true },
            documentUrl: [{ type: String }],
            renewalTerms: { type: String },
            contractStatus: { type: String, enum: ["Active", "Expired", "Terminated"] },
        }
    ],
    shipmentHistory: [{
        procedurementId: { type: Schema.Types.ObjectId, ref: 'Procedurement', required: true },
        status: { type: String, required: true },
        deliveryDate: { type: Date },
        shipmentTrackingNumber: { type: String, required: true },
        actualTransitDays: { type: Number, min: 0 },
    }],
    totalShipments: { type: Number, default: 0, min: 0 },
    totalCost: { type: Number, default: 0, min: 0 },
    averageCostPerShipment: { type: Number, min: 0 },
    maxShipmentCapacity: { type: Number, min: 0 },
    isDeleted: { type: Boolean, default: false, select: false },
}, { timestamps: true });

CarrierSchema.index({ carrierCode: 1 });
CarrierSchema.index({ regionsServed: 1 });
CarrierSchema.index({ "shippingCapabilities.method": 1 });
CarrierSchema.index({ "shipmentHistory.status": 1 });

const Carrier =mongoose.models.Carrier || mongoose.model<ICarrier>("Carrier", CarrierSchema);
export default Carrier;
