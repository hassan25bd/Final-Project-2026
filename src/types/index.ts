export type UserRole = "user" | "admin";

export type TourCategory =
  | "Adventure"
  | "Beach"
  | "Mountain"
  | "Cultural"
  | "Wildlife"
  | "Cruise";

export interface ItineraryDay {
  day: number;
  title: string;
  description: string;
}

export interface TourReview {
  _id?: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Tour {
  _id: string;
  title: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  images: string[];
  price: number;
  durationDays: number;
  durationNights: number;
  location: string;
  category: TourCategory;
  startDate: string;
  maxGroupSize: number;
  highlights: string[];
  itinerary: ItineraryDay[];
  included: string[];
  excluded: string[];
  reviews: TourReview[];
  ratingAvg: number;
  ratingCount: number;
  createdBy: string;
  featured: boolean;
  createdAt: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Booking {
  _id: string;
  tourId: string;
  userId: string;
  travelers: number;
  travelDate: string;
  status: "pending" | "confirmed";
  createdAt: string;
  tour?: Tour;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
