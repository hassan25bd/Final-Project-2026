import { Schema, model, models, type Document, type Types } from "mongoose";

export interface BookingDocument extends Document {
  tourId: Types.ObjectId;
  userId: Types.ObjectId;
  travelers: number;
  travelDate: Date;
  status: "pending" | "confirmed";
  createdAt: Date;
}

const BookingSchema = new Schema<BookingDocument>({
  tourId: { type: Schema.Types.ObjectId, ref: "Tour", required: true },
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  travelers: { type: Number, required: true, min: 1 },
  travelDate: { type: Date, required: true },
  status: { type: String, enum: ["pending", "confirmed"], default: "confirmed" },
  createdAt: { type: Date, default: Date.now },
});

export default models.Booking || model<BookingDocument>("Booking", BookingSchema);
