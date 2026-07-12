import { z } from "zod";
import { TOUR_CATEGORIES } from "@/lib/constants";

export const registerSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.string().trim().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});
export type RegisterInput = z.infer<typeof registerSchema>;

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});
export type LoginInput = z.infer<typeof loginSchema>;

export const itineraryDaySchema = z.object({
  day: z.number().min(1),
  title: z.string().trim().min(2),
  description: z.string().trim().min(2),
});

export const tourSchema = z.object({
  title: z.string().trim().min(4, "Title must be at least 4 characters"),
  shortDescription: z.string().trim().min(10, "Short description must be at least 10 characters").max(180),
  fullDescription: z.string().trim().min(40, "Full description must be at least 40 characters"),
  images: z.array(z.string().trim().url("Provide valid image URLs")).default([]),
  price: z.number().positive("Price must be greater than 0"),
  durationDays: z.number().min(1),
  durationNights: z.number().min(0),
  location: z.string().trim().min(2),
  category: z.enum(TOUR_CATEGORIES as [string, ...string[]]),
  startDate: z.string().min(1, "Start date is required"),
  maxGroupSize: z.number().min(1),
  highlights: z.array(z.string().trim().min(1)).default([]),
  itinerary: z.array(itineraryDaySchema).default([]),
  included: z.array(z.string().trim().min(1)).default([]),
  excluded: z.array(z.string().trim().min(1)).default([]),
});
export type TourInput = z.infer<typeof tourSchema>;

export const reviewSchema = z.object({
  rating: z.number().min(1).max(5),
  comment: z.string().trim().min(4, "Comment must be at least 4 characters").max(500),
});
export type ReviewInput = z.infer<typeof reviewSchema>;

export const bookingSchema = z.object({
  tourId: z.string().min(1),
  travelers: z.number().min(1).max(20),
  travelDate: z.string().min(1, "Travel date is required"),
});
export type BookingInput = z.infer<typeof bookingSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  email: z.string().trim().email("Enter a valid email address"),
  subject: z.string().trim().min(3, "Subject must be at least 3 characters"),
  message: z.string().trim().min(10, "Message must be at least 10 characters"),
});
export type ContactInput = z.infer<typeof contactSchema>;

export const newsletterSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
});
export type NewsletterInput = z.infer<typeof newsletterSchema>;
