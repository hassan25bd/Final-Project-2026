import type { TourCategory } from "@/types";

export const APP_NAME = "Wanderly";
export const APP_TAGLINE = "Explore the world, one journey at a time.";

export const TOUR_CATEGORIES: TourCategory[] = [
  "Adventure",
  "Beach",
  "Mountain",
  "Cultural",
  "Wildlife",
  "Cruise",
];

export const CATEGORY_DESCRIPTIONS: Record<TourCategory, string> = {
  Adventure: "Trekking, rafting and adrenaline-fuelled escapes",
  Beach: "Sun, sand and turquoise coastlines",
  Mountain: "High-altitude trails and alpine scenery",
  Cultural: "Heritage sites, cuisine and local traditions",
  Wildlife: "Safaris and close encounters with nature",
  Cruise: "Island-hopping and open-water voyages",
};

export const NAV_LINKS_LOGGED_OUT = [
  { href: "/", label: "Home" },
  { href: "/tours", label: "Explore" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const NAV_LINKS_LOGGED_IN = [
  { href: "/", label: "Home" },
  { href: "/tours", label: "Explore" },
  { href: "/tours/add", label: "Add Tour" },
  { href: "/tours/manage", label: "Manage Tours" },
  { href: "/bookings", label: "My Bookings" },
];

export const DEMO_USER = {
  email: "demo@wanderly.com",
  password: "Demo@1234",
};

export const DEMO_ADMIN = {
  email: "admin@wanderly.com",
  password: "Admin@1234",
};

export const CATEGORY_DEFAULT_IMAGE: Record<TourCategory, string> = {
  Adventure: "https://images.unsplash.com/photo-1533240332313-0db49b459ad6?q=80&w=1600&auto=format&fit=crop",
  Beach: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1600&auto=format&fit=crop",
  Mountain: "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1600&auto=format&fit=crop",
  Cultural: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=1600&auto=format&fit=crop",
  Wildlife: "https://images.unsplash.com/photo-1547721064-da6cfb341d50?q=80&w=1600&auto=format&fit=crop",
  Cruise: "https://images.unsplash.com/photo-1548574505-5e239809ee19?q=80&w=1600&auto=format&fit=crop",
};

export const PROTECTED_PATHS = ["/tours/add", "/tours/manage", "/bookings", "/profile"];
