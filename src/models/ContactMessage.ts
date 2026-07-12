import { Schema, model, models, type Document } from "mongoose";

export interface ContactMessageDocument extends Document {
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: Date;
}

const ContactMessageSchema = new Schema<ContactMessageDocument>({
  name: { type: String, required: true },
  email: { type: String, required: true },
  subject: { type: String, required: true },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

export default models.ContactMessage ||
  model<ContactMessageDocument>("ContactMessage", ContactMessageSchema);
