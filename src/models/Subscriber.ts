import { Schema, model, models, type Document } from "mongoose";

export interface SubscriberDocument extends Document {
  email: string;
  createdAt: Date;
}

const SubscriberSchema = new Schema<SubscriberDocument>({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  createdAt: { type: Date, default: Date.now },
});

export default models.Subscriber || model<SubscriberDocument>("Subscriber", SubscriberSchema);
