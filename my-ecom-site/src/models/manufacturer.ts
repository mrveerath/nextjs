import mongoose, { Schema, Document } from "mongoose";
import z from "zod";

export interface IManufacturer extends Document {
  name: string;
  contactEmail?: string;
  contactPhone?: string;
  website?: string;
  country?: string;
}

const manufacturerSchema: Schema<IManufacturer> = new Schema({
  name: { type: String, required: true, trim: true, maxlength: 100, index: true },
  contactEmail: {
    type: String,
    validate: { validator: (v: string) => !v || z.string().email().safeParse(v).success, message: "Invalid email" },
  },
  contactPhone: { type: String, match: [/^\+?[1-9]\d{1,14}$/, "Invalid phone number"] },
  website: { type: String, match: [/^https?:\/\/[^\s/$.?#].[^\s]*$/, "Invalid URL"] },
  country: { type: String, trim: true, maxlength: 50 },
});

export default mongoose.models.Manufacturer || mongoose.model<IManufacturer>("Manufacturer", manufacturerSchema);