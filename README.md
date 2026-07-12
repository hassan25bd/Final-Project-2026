# Wanderly — Tour & Travel Package Platform

Wanderly is a full-stack tour and travel package booking platform built with Next.js (App Router), TypeScript, Tailwind CSS and MongoDB. Travelers can browse curated tours across six categories, book departures, leave reviews and manage their own listings.

## Tech Stack

- **Frontend:** Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Recharts, lucide-react
- **Backend:** Next.js Route Handlers (API routes), Mongoose
- **Database:** MongoDB
- **Auth:** JWT stored in an httpOnly cookie, bcrypt password hashing, route protection via `middleware.ts`
- **Validation:** Zod (server) + react-hook-form (client)

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env.local` (already present for local development) and make sure MongoDB is running locally:

```bash
MONGODB_URI=mongodb://127.0.0.1:27017/wanderly
JWT_SECRET=replace-with-a-long-random-string
```

You'll need a local or hosted MongoDB instance reachable at `MONGODB_URI`:
- **Local install:** [MongoDB Community Server](https://www.mongodb.com/try/download/community) — once installed, `mongod` should be running as a service on `127.0.0.1:27017`.
- **Hosted (no local install):** create a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) cluster and paste its connection string into `MONGODB_URI`.

### 3. Seed the database

Populates 22 real tour packages (across Adventure, Beach, Mountain, Cultural, Wildlife and Cruise categories), seeded reviews, and demo accounts.

```bash
npm run seed
```

### 4. Run the dev server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

## Demo Credentials

| Role  | Email                | Password    |
|-------|-----------------------|-------------|
| User  | demo@wanderly.com     | Demo@1234   |
| Admin | admin@wanderly.com    | Admin@1234  |

Both accounts can be auto-filled from the **Log In** page using the "Try Demo User" / "Try Demo Admin" buttons. Regular users can only manage tours they've personally listed; the admin account can view and delete every tour listed on the platform.

## Project Structure

```
src/
  app/            Pages & API routes (App Router)
  components/     UI, layout, auth, home and tour components
  lib/            db connection, auth helpers, validators, constants
  models/         Mongoose schemas (User, Tour, Booking, Subscriber, ContactMessage)
  types/          Shared TypeScript types
scripts/seed.ts   Database seed script
```

## Key Features

- Public home page with 9 sections (hero, categories, featured tours, why choose us, stats, destinations, testimonials, FAQ, newsletter, CTA)
- Explore page with search, category + price filters, sorting, pagination and skeleton loading states
- Public tour details page with image gallery, itinerary, reviews and related tours
- JWT authentication with protected routes (`/tours/add`, `/tours/manage`, `/bookings`) enforced in `middleware.ts`
- Role-based authorization: users manage only their own listings, admins manage all
- Booking flow and a Recharts bar chart (tours by category) on the Manage Tours page
- Fully responsive, consistent design system (teal + orange + slate palette)

## Scripts

- `npm run dev` — start the development server
- `npm run build` — production build
- `npm run start` — run the production build
- `npm run seed` — seed the database with demo data
- `npm run lint` — run ESLint
