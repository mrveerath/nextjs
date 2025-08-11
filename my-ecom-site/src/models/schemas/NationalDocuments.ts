import mongoose, { Types, Schema, model, Document } from "mongoose";

export interface INationalDocuments extends Document {
    _id: Types.ObjectId;
    name: string;
    documentType: string;
    documentNumber: string;
    issuedDate: Date;
    expiryDate?: Date;  // New optional field
    issuedAuthority: string;
    country: string;
    documentFileUrl: string[];
    verificationStatus: string;
    remarks: string;
    isExpired?: boolean;  // Virtual field
}

const NationalDocumentsSchema = new Schema<INationalDocuments>({
    name: {
        type: String,
        required: [true, 'Document name is required'],
        trim: true,
        minlength: [2, 'Name must be at least 2 characters'],
        maxlength: [100, 'Name cannot exceed 100 characters']
    },
    documentType: {
        type: String,
        required: [true, 'Document type is required'],
        enum: {
            values: ["Passport",
                "Driver's License",
                "National ID",
                "Social Security Card",
                "Voter ID",
                "Birth Certificate",],
            message: '{VALUE} is not a valid document type'
        },
        index: true
    },
    documentNumber: {
        type: String,
        required: [true, 'Document number is required'],
        unique: true,
        trim: true,
        minlength: [5, 'Document number must be at least 5 characters'],
        maxlength: [20, 'Document number cannot exceed 20 characters'],
        index: true
    },
    issuedDate: {
        type: Date,
        required: [true, 'Issued date is required'],
        max: [new Date(), 'Issued date cannot be in the future']
    },
    expiryDate: {
        type: Date,
        validate: {
            validator: function (this: INationalDocuments, value: Date) {
                return !this.issuedDate || value > this.issuedDate;
            },
            message: 'Expiry date must be after issued date'
        }
    },
    issuedAuthority: {
        type: String,
        required: [true, 'Issuing authority is required'],
        trim: true,
        minlength: [2, 'Authority name must be at least 2 characters'],
        maxlength: [100, 'Authority name cannot exceed 100 characters']
    },
    country: {
        type: String,
        required: [true, 'Country is required'],
        uppercase: true,
        minlength: 2,
        maxlength: 100,
        index: true
    },
    documentFileUrl: [{
        type: String,
        required: [true, 'At least one document URL is required'],
        validate: {
            validator: function (value: string) {
                try {
                    new URL(value);
                    return true;
                } catch {
                    return false;
                }
            },
            message: 'Invalid URL format'
        }
    }],
    verificationStatus: {
        type: String,
        enum: {
            values: [  "Pending",
                "Verified",
                "Rejected",
                "Under Review",
                "Expired",],
            message: '{VALUE} is not a valid verification status'
        },
        default: 'submitted',
        index: true
    },
    remarks: {
        type: String,
        trim: true,
        maxlength: [500, 'Remarks cannot exceed 500 characters'],
        default: ''
    }
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
});

// Virtual for expired status
NationalDocumentsSchema.virtual('isExpired').get(function (this: INationalDocuments) {
    if (!this.expiryDate) return false;
    return this.expiryDate < new Date();
});

// Compound indexes
NationalDocumentsSchema.index({ documentType: 1, verificationStatus: 1 });
NationalDocumentsSchema.index({ name: 'text', issuedAuthority: 'text', remarks: 'text' });

// Custom validation for documentFileUrl array length
NationalDocumentsSchema.path('documentFileUrl').validate({
    validator: function (array: string[]) {
        return array.length > 0 && array.length <= 5;
    },
    message: 'Document must have between 1 and 5 file URLs'
});

// Pre-save hook to ensure country code is uppercase
NationalDocumentsSchema.pre('save', function (next) {
    if (this.isModified('country')) {
        this.country = this.country.toUpperCase();
    }
    next();
});

const NationalDocuments = mongoose.models.NationalDocuments || mongoose.model<INationalDocuments>('NationalDocuments', NationalDocumentsSchema);

export default NationalDocuments;