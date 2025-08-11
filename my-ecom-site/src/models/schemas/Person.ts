import { Types, Schema, model, Document } from "mongoose";
import { IAddress, ISocial_Media } from "../Company";
import { INationalDocuments } from "./NationalDocuments";
import mongoose from "mongoose";

export interface IPerson extends Document {
    _id: Types.ObjectId;
    firstName: string;
    lastName: string;
    department: "Customer Support Specialist" |
                "Delivery & Logistics Worker" |
                "Warehouse Operative" |
                "Finance & Admin Generalist" |
                "Marketing & Content Creator" |
                "Product & Inventory Manager" |
                "IT & Data Specialist" |
                "Regional Operations Lead" |
                "Security Personnel" |
                "Executive Leader";
    email: string;
    phone: string;
    address: IAddress;
    nationality: string;
    dateOfBirth: string;
    nationalDocuments: Types.ObjectId[] | INationalDocuments[];
    imageUrl?: string;
    socialMediaAccountsLink: ISocial_Media;
    createdAt?: Date;
    updatedAt?: Date;
}

const personSchema = new Schema<IPerson>(
    {
        firstName: {
            type: String,
            required: [true, 'First name is required'],
            trim: true,
            minlength: [2, 'First name must be at least 2 characters'],
            maxlength: [50, 'First name cannot exceed 50 characters'],
            index: true
        },
        lastName: {
            type: String,
            required: [true, 'Last name is required'],
            trim: true,
            minlength: [2, 'Last name must be at least 2 characters'],
            maxlength: [50, 'Last name cannot exceed 50 characters'],
            index: true
        },
        department: {
            type: String,
            required: [true, 'Department is required'],
            enum: [
                'Customer Support Specialist',
                'Delivery & Logistics Worker',
                'Warehouse Operative',
                'Finance & Admin Generalist',
                'Marketing & Content Creator',
                'Product & Inventory Manager',
                'IT & Data Specialist',
                'Regional Operations Lead',
                'Security Personnel',
                'Executive Leader'
            ],
            index: true
        },
        email: {
            type: String,
            required: [true, 'Email is required'],
            unique: true,
            trim: true,
            lowercase: true,
            match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please fill a valid email address'],
            index: true
        },
        phone: {
            type: String, // Changed from Number to String to handle international numbers
            required: [true, 'Phone number is required'],
            unique: true,
            trim: true,
            match: [/^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,4}[-\s.]?[0-9]{1,6}$/, 'Please fill a valid phone number'],
            index: true
        },
        address: {
            street: {
                type: String,
                required: [true, 'Street address is required'],
                trim: true
            },
            city: {
                type: String,
                required: [true, 'City is required'],
                trim: true
            },
            state: {
                type: String,
                required: [true, 'State is required'],
                trim: true
            },
            country: {
                type: String,
                required: [true, 'Country is required'],
                uppercase: true,
                minlength: 2,
                maxlength: 100,
            },
            postalCode: {
                type: String,
                required: [true, 'Postal code is required'],
                trim: true
            }
        },
        nationality: {
            type: String,
            required: [true, 'Nationality is required'],
            uppercase: true,
            minlength: 2,
            maxlength: 100,
        },
        dateOfBirth: {
            type: String,
            required: [true, 'Date of birth is required'],
            max: [new Date(), 'Date of birth cannot be in the future']
        },
        nationalDocuments: [{
            type: Schema.Types.ObjectId,
            ref: "NationalDocuments",
            required: [true, 'At least one national document is required']
        }],
        imageUrl: {
            type: String,
            trim: true,
            validate: {
                validator: function(value: string) {
                    try {
                        new URL(value);
                        return true;
                    } catch {
                        return false;
                    }
                },
                message: 'Invalid image URL format'
            }
        },
        socialMediaAccountsLink: {
            facebook: {
                type: String,
                trim: true,
                validate: {
                    validator: function(value: string) {
                        if (!value) return true;
                        try {
                            new URL(value);
                            return true;
                        } catch {
                            return false;
                        }
                    },
                    message: 'Invalid Facebook URL'
                }
            },
            instagram: {
                type: String,
                trim: true,
                validate: {
                    validator: function(value: string) {
                        if (!value) return true;
                        try {
                            new URL(value);
                            return true;
                        } catch {
                            return false;
                        }
                    },
                    message: 'Invalid Instagram URL'
                }
            },
            tiktok: {
                type: String,
                trim: true,
                validate: {
                    validator: function(value: string) {
                        if (!value) return true;
                        try {
                            new URL(value);
                            return true;
                        } catch {
                            return false;
                        }
                    },
                    message: 'Invalid TikTok URL'
                }
            },
            linkedin: {
                type: String,
                trim: true,
                validate: {
                    validator: function(value: string) {
                        if (!value) return true;
                        try {
                            new URL(value);
                            return true;
                        } catch {
                            return false;
                        }
                    },
                    message: 'Invalid LinkedIn URL'
                }
            },
            twitter: {
                type: String,
                trim: true,
                validate: {
                    validator: function(value: string) {
                        if (!value) return true;
                        try {
                            new URL(value);
                            return true;
                        } catch {
                            return false;
                        }
                    },
                    message: 'Invalid Twitter URL'
                }
            },
            reddit: {
                type: String,
                trim: true,
                validate: {
                    validator: function(value: string) {
                        if (!value) return true;
                        try {
                            new URL(value);
                            return true;
                        } catch {
                            return false;
                        }
                    },
                    message: 'Invalid Reddit URL'
                }
            }
        }
    }, 
    {
        timestamps: true,
        toJSON: { virtuals: true },
        toObject: { virtuals: true }
    }
);

// Indexes
personSchema.index({ firstName: 'text', lastName: 'text', email: 'text' });
personSchema.index({ 'address.country': 1, nationality: 1 });

// Virtual for full name
personSchema.virtual('fullName').get(function(this: IPerson) {
    return `${this.firstName} ${this.lastName}`;
});

// Pre-save hooks
personSchema.pre('save', function(next) {
    if (this.isModified('nationality')) {
        this.nationality = this.nationality.toUpperCase();
    }
    if (this.isModified('address.country')) {
        this.address.country = this.address.country.toUpperCase();
    }
    next();
});

const Person =mongoose.models.Person || mongoose.model<IPerson>('Person', personSchema);

export default Person;