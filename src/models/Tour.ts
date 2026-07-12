import { Schema, model, models, type Document, type Types } from "mongoose";
import { TOUR_CATEGORIES } from "@/lib/constants";

export interface ItineraryDayDoc {
  day: number;
  title: string;
  description: string;
}

export interface TourReviewDoc {
  userId: Types.ObjectId;
  userName: string;
  rating: number;
  comment: string;
  createdAt: Date;
}

export interface TourDocument extends Document {
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  images: string[];
  price: number;
  durationDays: number;
  durationNights: number;
  location: string;
  category: string;
  startDate: Date;
  maxGroupSize: number;
  highlights: string[];
  itinerary: ItineraryDayDoc[];
  included: string[];
  excluded: string[];
  reviews: TourReviewDoc[];
  ratingAvg: number;
  ratingCount: number;
  createdBy: Types.ObjectId;
  featured: boolean;
  createdAt: Date;
}

const ItinerarySchema = new Schema<ItineraryDayDoc>(
  {
    day: { type: Number, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
  },
  { _id: false }
);

const ReviewSchema = new Schema<TourReviewDoc>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  userName: { type: String, required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const TourSchema = new Schema<TourDocument>({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true },
  shortDescription: { type: String, required: true },
  fullDescription: { type: String, required: true },
  images: { type: [String], required: true, validate: (v: string[]) => v.length > 0 },
  price: { type: Number, required: true, min: 0 },
  durationDays: { type: Number, required: true, min: 1 },
  durationNights: { type: Number, required: true, min: 0 },
  location: { type: String, required: true },
  category: { type: String, enum: TOUR_CATEGORIES, required: true },
  startDate: { type: Date, required: true },
  maxGroupSize: { type: Number, required: true, min: 1 },
  highlights: { type: [String], default: [] },
  itinerary: { type: [ItinerarySchema], default: [] },
  included: { type: [String], default: [] },
  excluded: { type: [String], default: [] },
  reviews: { type: [ReviewSchema], default: [] },
  ratingAvg: { type: Number, default: 0 },
  ratingCount: { type: Number, default: 0 },
  createdBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
  featured: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

TourSchema.index({ title: "text", location: "text" });

export default models.Tour || model<TourDocument>("Tour", TourSchema);
