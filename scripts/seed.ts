import dns from "node:dns";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";

// Some local/sandboxed networks don't resolve mongodb+srv DNS SRV records
// against the default resolver. Force a public resolver for this dev-only
// script; not needed (and not applied) in the deployed app itself.
dns.setServers(["1.1.1.1", "8.8.8.8"]);

import { connectDB } from "../src/lib/db";
import User from "../src/models/User";
import Tour from "../src/models/Tour";
import Subscriber from "../src/models/Subscriber";
import ContactMessage from "../src/models/ContactMessage";
import Booking from "../src/models/Booking";
import { slugify } from "../src/lib/slugify";
import { DEMO_USER, DEMO_ADMIN } from "../src/lib/constants";

const REVIEWERS = [
  { name: "Ayesha Rahman", email: "ayesha.reviewer@wanderly.com" },
  { name: "Daniel Osei", email: "daniel.reviewer@wanderly.com" },
  { name: "Marta Kowalski", email: "marta.reviewer@wanderly.com" },
  { name: "Hiroshi Tanaka", email: "hiroshi.reviewer@wanderly.com" },
  { name: "Sofia Marchetti", email: "sofia.reviewer@wanderly.com" },
  { name: "James Whitfield", email: "james.reviewer@wanderly.com" },
  { name: "Liam O'Connor", email: "liam.reviewer@wanderly.com" },
  { name: "Fatima Al-Sayed", email: "fatima.reviewer@wanderly.com" },
];

interface SeedReview {
  reviewer: number;
  rating: number;
  comment: string;
  daysAgo: number;
}

interface SeedTour {
  title: string;
  category: "Adventure" | "Beach" | "Mountain" | "Cultural" | "Wildlife" | "Cruise";
  location: string;
  price: number;
  durationDays: number;
  durationNights: number;
  startDateOffsetDays: number;
  maxGroupSize: number;
  shortDescription: string;
  fullDescription: string;
  images: string[];
  highlights: string[];
  itinerary: { day: number; title: string; description: string }[];
  included: string[];
  excluded: string[];
  featured: boolean;
  reviews: SeedReview[];
}

const img = (id: string) => `https://images.unsplash.com/${id}?q=80&w=1600&auto=format&fit=crop`;

const SEED_TOURS: SeedTour[] = [
  // ---------------- ADVENTURE ----------------
  {
    title: "Bali Adventure Escape",
    category: "Adventure",
    location: "Ubud, Bali, Indonesia",
    price: 899,
    durationDays: 6,
    durationNights: 5,
    startDateOffsetDays: 40,
    maxGroupSize: 14,
    shortDescription: "Jungle treks, waterfall canyoning and rice terrace cycling across Bali.",
    fullDescription:
      "Six days through the wild side of Bali — from sunrise volcano hikes on Mount Batur to canyoning down jungle waterfalls near Sidemen. You'll cycle through emerald rice terraces, whitewater raft the Ayung River, and end each day with home-cooked Balinese meals with a local family. This is Bali beyond the beach clubs, built for travelers who want to move.",
    images: [img("photo-1537996194471-e657df975ab4"), img("photo-1518548419970-58e3b4079ab2")],
    highlights: [
      "Sunrise trek up Mount Batur volcano",
      "Waterfall canyoning near Sidemen",
      "Whitewater rafting on the Ayung River",
      "Home-cooked dinner with a local family",
    ],
    itinerary: [
      { day: 1, title: "Arrival & Ubud Welcome", description: "Airport pickup, check-in near central Ubud, evening welcome dinner with the group." },
      { day: 2, title: "Mount Batur Sunrise Trek", description: "Pre-dawn start for a guided hike to the volcano summit, breakfast overlooking the caldera." },
      { day: 4, title: "Canyoning & Rice Terrace Cycling", description: "Waterfall canyoning near Sidemen followed by an afternoon cycling through Tegalalang's rice terraces." },
      { day: 6, title: "Rafting & Departure", description: "Morning whitewater rafting on the Ayung River, farewell lunch, transfer to the airport." },
    ],
    included: ["5 nights accommodation", "Daily breakfast", "All activity equipment", "English-speaking guide", "Airport transfers"],
    excluded: ["International flights", "Travel insurance", "Alcoholic beverages"],
    featured: true,
    reviews: [
      { reviewer: 0, rating: 5, comment: "Our guide knew every hidden waterfall on the island. Best trip we've taken as a family.", daysAgo: 40 },
      { reviewer: 6, rating: 5, comment: "The volcano sunrise hike alone was worth the trip. Well organized from start to finish.", daysAgo: 15 },
    ],
  },
  {
    title: "Costa Rica Rainforest Zipline Trek",
    category: "Adventure",
    location: "Monteverde, Costa Rica",
    price: 1099,
    durationDays: 7,
    durationNights: 6,
    startDateOffsetDays: 65,
    maxGroupSize: 12,
    shortDescription: "Cloud forest ziplines, volcano hikes and wildlife spotting in Costa Rica.",
    fullDescription:
      "A week in Costa Rica's cloud forests and volcanic highlands. Zipline through the Monteverde canopy, hike the slopes of Arenal Volcano, and spot sloths, toucans and howler monkeys on guided rainforest walks. Evenings are spent at eco-lodges powered by hydroelectricity, keeping the trip as sustainable as the scenery is dramatic.",
    images: [img("photo-1544735716-392fe2489ffa"), img("photo-1502786129293-79981df4e689")],
    highlights: [
      "Monteverde cloud forest zipline circuit",
      "Arenal Volcano guided hike",
      "Night wildlife walk with a naturalist",
      "Natural hot springs soak",
    ],
    itinerary: [
      { day: 1, title: "San José Arrival", description: "Group transfer from San José to Monteverde, orientation and welcome briefing." },
      { day: 2, title: "Cloud Forest Zipline", description: "Full-day zipline and hanging bridges circuit through the Monteverde reserve." },
      { day: 4, title: "Arenal Volcano Hike", description: "Guided hike on Arenal's lava fields followed by a soak in natural hot springs." },
      { day: 7, title: "Farewell & Departure", description: "Morning wildlife walk, group breakfast, transfer back to San José." },
    ],
    included: ["6 nights eco-lodge accommodation", "Daily breakfast and 3 dinners", "Zipline & hot springs entry fees", "Certified naturalist guide"],
    excluded: ["International flights", "Travel insurance", "Lunches"],
    featured: false,
    reviews: [
      { reviewer: 1, rating: 5, comment: "Saw a three-toed sloth on the first night walk — incredible guides who really know the wildlife.", daysAgo: 30 },
      { reviewer: 4, rating: 4, comment: "Physically demanding in the best way. Eco-lodges were simple but comfortable.", daysAgo: 12 },
    ],
  },
  {
    title: "Patagonia Glacier Trekking Expedition",
    category: "Adventure",
    location: "Torres del Paine, Chile",
    price: 1899,
    durationDays: 9,
    durationNights: 8,
    startDateOffsetDays: 90,
    maxGroupSize: 10,
    shortDescription: "Multi-day trekking through Torres del Paine's glaciers and granite peaks.",
    fullDescription:
      "Nine days deep in Chilean Patagonia, trekking sections of the famous 'W' route through Torres del Paine National Park. Camp beneath the granite towers, hike alongside Grey Glacier, and cross suspension bridges over turquoise glacial lakes. Small group sizes keep the pace flexible and the trail quiet.",
    images: [img("photo-1506905925346-21bda4d32df4"), img("photo-1544551763-46a013bb70d5")],
    highlights: [
      "Trek the classic 'W' route",
      "Boat approach to Grey Glacier",
      "Camp beneath the Torres del Paine towers",
      "Guided wildlife spotting (guanacos, condors)",
    ],
    itinerary: [
      { day: 1, title: "Puerto Natales Arrival", description: "Gear check, briefing and transfer to the park entrance the following morning." },
      { day: 3, title: "Grey Glacier Trek", description: "Boat crossing followed by a trek along the edge of Grey Glacier." },
      { day: 6, title: "Towers Base Trek", description: "Full-day trek to the base of the granite towers, the park's signature viewpoint." },
      { day: 9, title: "Departure", description: "Final morning trek out of the park, transfer back to Puerto Natales." },
    ],
    included: ["8 nights (refugios & camping)", "All meals during the trek", "Park entrance fees", "Certified mountain guide", "Camping equipment"],
    excluded: ["International flights", "Sleeping bag rental", "Travel insurance"],
    featured: true,
    reviews: [
      { reviewer: 2, rating: 5, comment: "Booking was simple and the mountain refugios they arranged had incredible views. Already planning our next trip.", daysAgo: 50 },
      { reviewer: 5, rating: 5, comment: "Challenging but the guide paced it perfectly for our group's fitness levels.", daysAgo: 20 },
    ],
  },
  {
    title: "Sahara Desert Dune Bashing & Camping",
    category: "Adventure",
    location: "Merzouga, Morocco",
    price: 649,
    durationDays: 4,
    durationNights: 3,
    startDateOffsetDays: 35,
    maxGroupSize: 16,
    shortDescription: "Camel trekking, dune bashing and a night under the stars in the Sahara.",
    fullDescription:
      "Four days from Marrakech into the heart of the Sahara. Cross the Atlas Mountains, ride 4x4s across the dunes near Merzouga, and spend a night camping in a traditional Berber camp under some of the clearest night skies on Earth. A camel trek at sunset caps off a trip built around wide-open desert landscapes.",
    images: [img("photo-1516483638261-f4dbaf036963"), img("photo-1509316975850-ff9c5deb0cd9")],
    highlights: [
      "4x4 dune bashing near Merzouga",
      "Sunset camel trek into the dunes",
      "Overnight in a traditional Berber camp",
      "Stargazing far from any light pollution",
    ],
    itinerary: [
      { day: 1, title: "Marrakech to Atlas Mountains", description: "Depart Marrakech, cross the Atlas Mountains via Tizi n'Tichka pass, overnight in Ouarzazate." },
      { day: 2, title: "Dades Valley to Merzouga", description: "Drive through the Dades Valley, arrive at the dunes in time for a 4x4 dune-bashing session." },
      { day: 3, title: "Camel Trek & Desert Camp", description: "Sunset camel trek into the dunes, dinner and traditional music at a Berber camp under the stars." },
      { day: 4, title: "Return to Marrakech", description: "Sunrise over the dunes, breakfast, scenic drive back to Marrakech." },
    ],
    included: ["3 nights accommodation (2 hotel, 1 desert camp)", "All meals", "4x4 transport", "Camel trek", "Local guide"],
    excluded: ["International flights", "Travel insurance", "Tips"],
    featured: false,
    reviews: [
      { reviewer: 3, rating: 4, comment: "The night in the desert camp was unforgettable — sky full of stars and a great group dinner.", daysAgo: 25 },
      { reviewer: 7, rating: 5, comment: "Driver and guide were fantastic, made the long drives fly by with local stories.", daysAgo: 8 },
    ],
  },

  // ---------------- BEACH ----------------
  {
    title: "Maldives Beach Retreat",
    category: "Beach",
    location: "South Malé Atoll, Maldives",
    price: 1599,
    durationDays: 5,
    durationNights: 4,
    startDateOffsetDays: 55,
    maxGroupSize: 8,
    shortDescription: "Overwater bungalows, snorkeling reefs and sunset dolphin cruises.",
    fullDescription:
      "Five days of overwater-bungalow living in the South Malé Atoll. Snorkel directly off your deck into coral reefs, join a sunset dolphin cruise, and spend an afternoon on a private sandbank accessible only by boat. This trip is intentionally light on scheduling — most days are yours to fill exactly as much or as little as you like.",
    images: [img("photo-1514282401047-d79a71a590e8"), img("photo-1507525428034-b723cf961d3e")],
    highlights: [
      "Overwater bungalow stay",
      "Private sandbank picnic",
      "Sunset dolphin cruise",
      "Guided reef snorkeling",
    ],
    itinerary: [
      { day: 1, title: "Arrival by Speedboat", description: "Transfer from Malé airport by speedboat, check into your overwater bungalow." },
      { day: 2, title: "Reef Snorkeling", description: "Guided snorkeling trip to a nearby coral reef, free afternoon at the resort." },
      { day: 3, title: "Sandbank Picnic & Dolphin Cruise", description: "Boat out to a private sandbank for lunch, sunset cruise to spot spinner dolphins." },
      { day: 5, title: "Departure", description: "Final breakfast overlooking the lagoon, speedboat transfer to the airport." },
    ],
    included: ["4 nights overwater bungalow", "All meals (full board)", "Airport speedboat transfers", "One snorkeling excursion"],
    excluded: ["International flights", "Spa treatments", "Alcoholic beverages"],
    featured: true,
    reviews: [
      { reviewer: 5, rating: 4, comment: "Customer support rebooked our transfer within minutes when our flight was delayed. Rare responsiveness.", daysAgo: 33 },
      { reviewer: 0, rating: 5, comment: "Waking up over the reef every morning never got old. Worth every cent.", daysAgo: 10 },
    ],
  },
  {
    title: "Phuket Island Hopping Getaway",
    category: "Beach",
    location: "Phuket, Thailand",
    price: 749,
    durationDays: 5,
    durationNights: 4,
    startDateOffsetDays: 30,
    maxGroupSize: 16,
    shortDescription: "Longtail boat island hopping through the Phi Phi archipelago.",
    fullDescription:
      "Base yourself in Phuket for five days of longtail-boat island hopping across the Andaman Sea. Snorkel the coral gardens of Phi Phi Leh, kayak into the hidden lagoons of Koh Hong, and watch the sunset from Big Buddha before ending each night in Phuket's old town markets.",
    images: [img("photo-1519046904884-53103b34b206"), img("photo-1500375592092-40eb2168fd21")],
    highlights: [
      "Phi Phi Leh coral snorkeling",
      "Sea kayaking Koh Hong's hidden lagoons",
      "Big Buddha sunset viewpoint",
      "Old Town night market food tour",
    ],
    itinerary: [
      { day: 1, title: "Arrival in Phuket", description: "Check-in, evening orientation walk through Phuket Old Town." },
      { day: 2, title: "Phi Phi Islands", description: "Full-day longtail boat trip to Phi Phi Leh and Maya Bay for snorkeling." },
      { day: 3, title: "Koh Hong Kayaking", description: "Sea kayak tour into the hidden lagoons and limestone caves of Koh Hong." },
      { day: 5, title: "Big Buddha & Departure", description: "Morning visit to Big Buddha viewpoint, free time before departure." },
    ],
    included: ["4 nights accommodation", "Daily breakfast", "Two boat excursions", "Kayaking equipment", "Local guide"],
    excluded: ["International flights", "Lunches and dinners", "National park fees"],
    featured: false,
    reviews: [
      { reviewer: 6, rating: 5, comment: "Maya Bay at sunrise before the crowds arrive was a genuinely special moment.", daysAgo: 22 },
      { reviewer: 2, rating: 4, comment: "Great value trip, guide was flexible when we wanted extra snorkeling time.", daysAgo: 6 },
    ],
  },
  {
    title: "Zanzibar Coastal Escape",
    category: "Beach",
    location: "Zanzibar, Tanzania",
    price: 999,
    durationDays: 6,
    durationNights: 5,
    startDateOffsetDays: 70,
    maxGroupSize: 12,
    shortDescription: "Spice farm tours, dhow sailing and white-sand beaches on Zanzibar.",
    fullDescription:
      "Six days on Zanzibar combining Stone Town's spice-trade history with the white-sand beaches of the east coast. Tour a working spice farm, sail a traditional dhow at sunset, and snorkel the coral reefs of Mnemba Atoll before winding down in a beachfront bungalow.",
    images: [img("photo-1544644181-1484b3fdfc62"), img("photo-1591604129939-f1efa4d9f7fa")],
    highlights: [
      "Stone Town UNESCO walking tour",
      "Working spice farm visit",
      "Sunset dhow sailing trip",
      "Mnemba Atoll snorkeling",
    ],
    itinerary: [
      { day: 1, title: "Stone Town Arrival", description: "Airport transfer, guided walking tour of Stone Town's old quarter." },
      { day: 2, title: "Spice Farm Tour", description: "Morning visit to a working spice plantation, transfer to the east coast beaches." },
      { day: 4, title: "Mnemba Atoll Snorkeling", description: "Boat trip to Mnemba Atoll for snorkeling among coral gardens." },
      { day: 6, title: "Dhow Sunset & Departure", description: "Final sunset dhow sail, transfer to the airport." },
    ],
    included: ["5 nights accommodation", "Daily breakfast", "Spice farm tour", "Snorkeling excursion", "Airport transfers"],
    excluded: ["International flights", "Travel insurance", "Diving certification course"],
    featured: false,
    reviews: [
      { reviewer: 1, rating: 5, comment: "The spice farm tour was far more interesting than we expected, and the beach bungalow was right on the water.", daysAgo: 18 },
      { reviewer: 3, rating: 4, comment: "Snorkeling at Mnemba was the highlight — clear water and so much coral.", daysAgo: 5 },
    ],
  },
  {
    title: "Gold Coast Surf & Sun Package",
    category: "Beach",
    location: "Gold Coast, Australia",
    price: 1099,
    durationDays: 5,
    durationNights: 4,
    startDateOffsetDays: 60,
    maxGroupSize: 10,
    shortDescription: "Beginner surf lessons, hinterland waterfalls and beachfront stays.",
    fullDescription:
      "Five days based in Surfers Paradise combining daily surf lessons with day trips into the Gold Coast hinterland. Learn to catch your first wave with certified instructors, hike to Natural Bridge waterfall, and finish with a coastal walk along Burleigh Heads at sunrise.",
    images: [img("photo-1520250497591-112f2f40a3f4"), img("photo-1523712999610-f77fbcfc3843")],
    highlights: [
      "Three guided surf lessons",
      "Natural Bridge waterfall hike",
      "Burleigh Heads sunrise coastal walk",
      "Beachfront accommodation",
    ],
    itinerary: [
      { day: 1, title: "Arrival & Beach Orientation", description: "Check-in at Surfers Paradise, sunset walk to get oriented with the main beaches." },
      { day: 2, title: "First Surf Lesson", description: "Beginner surf lesson with a certified instructor at a beginner-friendly break." },
      { day: 3, title: "Hinterland Day Trip", description: "Day trip into the Gold Coast hinterland to hike to Natural Bridge waterfall." },
      { day: 5, title: "Sunrise Walk & Departure", description: "Early coastal walk at Burleigh Heads, free morning before departure." },
    ],
    included: ["4 nights beachfront accommodation", "Daily breakfast", "3 surf lessons with equipment", "Hinterland day trip"],
    excluded: ["International flights", "Lunches and dinners", "Travel insurance"],
    featured: false,
    reviews: [
      { reviewer: 4, rating: 4, comment: "Stood up on my first lesson thanks to a patient instructor. Great beginner-friendly setup.", daysAgo: 14 },
      { reviewer: 7, rating: 5, comment: "Natural Bridge waterfall was a surprise highlight — glow worms at night were incredible.", daysAgo: 4 },
    ],
  },

  // ---------------- MOUNTAIN ----------------
  {
    title: "Swiss Alps Trekking Trail",
    category: "Mountain",
    location: "Zermatt, Switzerland",
    price: 1799,
    durationDays: 8,
    durationNights: 7,
    startDateOffsetDays: 85,
    maxGroupSize: 10,
    shortDescription: "Alpine trails, mountain huts and views of the Matterhorn.",
    fullDescription:
      "Eight days trekking the trails around Zermatt with the Matterhorn as a constant backdrop. Stay in traditional mountain huts along the route, cross alpine passes above 2,800 meters, and ride the Gornergrat railway for a panoramic finish above the glaciers.",
    images: [img("photo-1531366936337-7c912a4589a7"), img("photo-1493246507139-91e8fad9978e")],
    highlights: [
      "Multi-day hut-to-hut trekking",
      "Matterhorn viewpoint hikes",
      "Gornergrat panoramic railway",
      "Traditional Swiss mountain cuisine",
    ],
    itinerary: [
      { day: 1, title: "Zermatt Arrival", description: "Check-in, gear check and a short acclimatization walk above the village." },
      { day: 3, title: "Höhbalmen Trail", description: "Full-day trek along the Höhbalmen ridge with continuous Matterhorn views." },
      { day: 6, title: "Gornergrat Railway", description: "Scenic railway ride to Gornergrat for panoramic views of surrounding glaciers." },
      { day: 8, title: "Departure", description: "Final breakfast in Zermatt, transfer to the train station." },
    ],
    included: ["7 nights (hotel & mountain huts)", "Daily breakfast and 4 dinners", "Gornergrat railway ticket", "Certified mountain guide"],
    excluded: ["International flights", "Travel insurance", "Cable car tickets (optional)"],
    featured: true,
    reviews: [
      { reviewer: 2, rating: 4, comment: "Booking was simple and the price matched what was advertised. Mountain huts had incredible views.", daysAgo: 45 },
      { reviewer: 6, rating: 5, comment: "The Höhbalmen trail day was one of the best hikes I've ever done, full stop.", daysAgo: 16 },
    ],
  },
  {
    title: "Everest Base Camp Trek",
    category: "Mountain",
    location: "Khumbu Valley, Nepal",
    price: 2199,
    durationDays: 12,
    durationNights: 11,
    startDateOffsetDays: 100,
    maxGroupSize: 12,
    shortDescription: "The classic 12-day trek to Everest Base Camp through the Khumbu Valley.",
    fullDescription:
      "Twelve days from Lukla to Everest Base Camp, following the classic Khumbu Valley route through Namche Bazaar, Tengboche Monastery and Dingboche. Acclimatization days are built in throughout, and the trek culminates with a sunrise climb of Kala Patthar for the best views of Everest's summit.",
    images: [img("photo-1519681393784-d120267933ba"), img("photo-1571407970349-bc81e7e96d47")],
    highlights: [
      "Sunrise view from Kala Patthar",
      "Tengboche Monastery visit",
      "Namche Bazaar acclimatization stay",
      "Sherpa guide with Everest summit experience",
    ],
    itinerary: [
      { day: 1, title: "Fly to Lukla, Trek to Phakding", description: "Scenic mountain flight into Lukla, short trek to the first overnight stop." },
      { day: 4, title: "Namche Bazaar Acclimatization", description: "Rest day in Namche with an acclimatization hike to the Everest View Hotel." },
      { day: 8, title: "Arrival at Base Camp", description: "Trek into Everest Base Camp itself, among the Khumbu Icefall." },
      { day: 9, title: "Kala Patthar Sunrise", description: "Pre-dawn climb to Kala Patthar for sunrise views of Everest's summit." },
    ],
    included: ["11 nights teahouse accommodation", "All meals during the trek", "Sherpa guide & porter", "Domestic flights (Kathmandu–Lukla)", "Permits"],
    excluded: ["International flights", "Travel insurance (high-altitude cover required)", "Personal trekking gear"],
    featured: true,
    reviews: [
      { reviewer: 5, rating: 5, comment: "Our Sherpa guide made this the trip of a lifetime, paced the altitude gain perfectly.", daysAgo: 60 },
      { reviewer: 1, rating: 5, comment: "Tough, cold, and completely worth it. Kala Patthar at sunrise is unforgettable.", daysAgo: 20 },
    ],
  },
  {
    title: "Scottish Highlands Hiking Tour",
    category: "Mountain",
    location: "Isle of Skye, Scotland",
    price: 1099,
    durationDays: 6,
    durationNights: 5,
    startDateOffsetDays: 45,
    maxGroupSize: 14,
    shortDescription: "Highland glens, the Quiraing ridge walk and castle-dotted coastlines.",
    fullDescription:
      "Six days through the Scottish Highlands and the Isle of Skye. Walk the dramatic Quiraing ridge, explore Glencoe's misty glens, and visit Eilean Donan Castle on the drive north. Evenings are spent in small Highland inns with local whisky tastings included along the way.",
    images: [img("photo-1580060839134-75a5edca2e99"), img("photo-1580619305218-8423a7ef79b4")],
    highlights: [
      "Quiraing ridge walk on Skye",
      "Glencoe glen hike",
      "Eilean Donan Castle visit",
      "Highland whisky tasting",
    ],
    itinerary: [
      { day: 1, title: "Edinburgh to Glencoe", description: "Depart Edinburgh, scenic drive north with a stop and short hike in Glencoe." },
      { day: 3, title: "Isle of Skye – Quiraing", description: "Full-day ridge walk along the Quiraing with views over the Trotternish peninsula." },
      { day: 5, title: "Eilean Donan Castle", description: "Visit Eilean Donan Castle and a Highland whisky distillery on the return route." },
      { day: 6, title: "Return to Edinburgh", description: "Final scenic drive back to Edinburgh, group farewell." },
    ],
    included: ["5 nights Highland inns", "Daily breakfast and 3 dinners", "Whisky tasting", "Transport throughout", "Local guide"],
    excluded: ["International flights", "Castle entry fees", "Travel insurance"],
    featured: false,
    reviews: [
      { reviewer: 3, rating: 5, comment: "The Quiraing walk was breathtaking, and our guide's local history stories made every stop better.", daysAgo: 28 },
      { reviewer: 0, rating: 4, comment: "Weather was classic Scotland (rainy!) but the inns were cozy and the whisky tasting was a nice touch.", daysAgo: 9 },
    ],
  },
  {
    title: "Rocky Mountain National Park Explorer",
    category: "Mountain",
    location: "Estes Park, Colorado, USA",
    price: 999,
    durationDays: 5,
    durationNights: 4,
    startDateOffsetDays: 50,
    maxGroupSize: 12,
    shortDescription: "Alpine lakes, Trail Ridge Road and wildlife spotting in the Rockies.",
    fullDescription:
      "Five days exploring Rocky Mountain National Park from a base in Estes Park. Hike to alpine lakes above 10,000 feet, drive the highest paved highway in the US along Trail Ridge Road, and join a dawn wildlife walk to spot elk and bighorn sheep in their natural habitat.",
    images: [img("photo-1444084316824-dc26d6657664"), img("photo-1465447142348-e9952c393450")],
    highlights: [
      "Trail Ridge Road scenic drive",
      "Alpine lake day hikes",
      "Dawn wildlife spotting walk",
      "Stargazing at Bear Lake",
    ],
    itinerary: [
      { day: 1, title: "Estes Park Arrival", description: "Check-in, easy orientation walk around Estes Park and Lake Estes." },
      { day: 2, title: "Bear Lake Hike", description: "Guided hike to Bear Lake and Nymph Lake with a naturalist." },
      { day: 3, title: "Trail Ridge Road", description: "Scenic drive along Trail Ridge Road, stopping for wildlife spotting at Alpine Visitor Center." },
      { day: 5, title: "Departure", description: "Final morning wildlife walk before checkout." },
    ],
    included: ["4 nights lodge accommodation", "Daily breakfast", "Park entrance fees", "Naturalist-guided hikes"],
    excluded: ["International flights", "Lunches and dinners", "Travel insurance"],
    featured: false,
    reviews: [
      { reviewer: 6, rating: 4, comment: "Saw a herd of elk right off the trail on day two. Guide was knowledgeable about the local ecology.", daysAgo: 17 },
      { reviewer: 4, rating: 5, comment: "Trail Ridge Road views were unreal, glad we had a guide who knew the best stopping points.", daysAgo: 3 },
    ],
  },

  // ---------------- CULTURAL ----------------
  {
    title: "Kyoto Cultural Immersion",
    category: "Cultural",
    location: "Kyoto, Japan",
    price: 1399,
    durationDays: 7,
    durationNights: 6,
    startDateOffsetDays: 75,
    maxGroupSize: 10,
    shortDescription: "Temples, tea ceremonies and traditional craft workshops in Kyoto.",
    fullDescription:
      "Seven days immersed in Kyoto's traditional culture. Take part in an authentic tea ceremony, walk the torii gates of Fushimi Inari at dawn before the crowds, and learn traditional crafts from local artisans in Gion. A day trip to Nara's deer park rounds out a trip built around slow, meaningful cultural exchange.",
    images: [img("photo-1585938389612-a552a28d6914"), img("photo-1552733407-5d5c46c3bb3b")],
    highlights: [
      "Traditional tea ceremony",
      "Dawn walk through Fushimi Inari's torii gates",
      "Artisan craft workshop in Gion",
      "Day trip to Nara's deer park",
    ],
    itinerary: [
      { day: 1, title: "Kyoto Arrival", description: "Check-in near Gion, evening walking tour of the historic geisha district." },
      { day: 2, title: "Fushimi Inari at Dawn", description: "Early morning walk through the thousands of torii gates before the crowds arrive." },
      { day: 4, title: "Tea Ceremony & Craft Workshop", description: "Traditional tea ceremony followed by a hands-on pottery or textile workshop." },
      { day: 6, title: "Nara Day Trip", description: "Day trip to Nara Park to see the free-roaming deer and Todai-ji Temple." },
    ],
    included: ["6 nights accommodation", "Daily breakfast", "Tea ceremony", "Craft workshop", "Nara day trip transport"],
    excluded: ["International flights", "Lunches and dinners", "Travel insurance"],
    featured: true,
    reviews: [
      { reviewer: 3, rating: 5, comment: "The tea ceremony and temple walks felt authentic, not touristy. Our guide clearly loved sharing local history.", daysAgo: 38 },
      { reviewer: 7, rating: 5, comment: "Fushimi Inari at sunrise with almost no one else there was worth setting the alarm for.", daysAgo: 11 },
    ],
  },
  {
    title: "Marrakech Medina & Heritage Tour",
    category: "Cultural",
    location: "Marrakech, Morocco",
    price: 799,
    durationDays: 5,
    durationNights: 4,
    startDateOffsetDays: 42,
    maxGroupSize: 14,
    shortDescription: "Souks, palaces and traditional hammams in the Red City.",
    fullDescription:
      "Five days exploring Marrakech's medina, from the maze-like souks to the tiled courtyards of the Bahia Palace. Take a cooking class in a riad kitchen, unwind at a traditional hammam, and watch the sunset over Jemaa el-Fnaa square as it transforms into a nightly food market.",
    images: [img("photo-1548013146-72479768bada"), img("photo-1552832230-c0197dd311b5")],
    highlights: [
      "Guided souk and medina walking tour",
      "Bahia Palace and Saadian Tombs visit",
      "Traditional Moroccan cooking class",
      "Hammam spa experience",
    ],
    itinerary: [
      { day: 1, title: "Riad Arrival", description: "Check-in to a traditional riad, evening at Jemaa el-Fnaa square." },
      { day: 2, title: "Medina & Souks", description: "Guided walking tour through the souks, Bahia Palace and Saadian Tombs." },
      { day: 3, title: "Cooking Class & Hammam", description: "Morning Moroccan cooking class, afternoon at a traditional hammam." },
      { day: 5, title: "Departure", description: "Final breakfast in the riad courtyard, transfer to the airport." },
    ],
    included: ["4 nights riad accommodation", "Daily breakfast", "Cooking class", "Hammam session", "Guided walking tour"],
    excluded: ["International flights", "Lunches and dinners", "Travel insurance"],
    featured: false,
    reviews: [
      { reviewer: 2, rating: 5, comment: "The riad was gorgeous and the cooking class turned into the highlight of the whole trip.", daysAgo: 24 },
      { reviewer: 5, rating: 4, comment: "Guide navigated the souks like a local, we would have gotten hopelessly lost otherwise.", daysAgo: 7 },
    ],
  },
  {
    title: "Rome Historic Wonders Tour",
    category: "Cultural",
    location: "Rome, Italy",
    price: 1199,
    durationDays: 6,
    durationNights: 5,
    startDateOffsetDays: 48,
    maxGroupSize: 16,
    shortDescription: "Colosseum access, Vatican Museums and a Roman cooking class.",
    fullDescription:
      "Six days through 2,000 years of Roman history. Skip the lines with early access to the Colosseum and Roman Forum, spend a morning in the Vatican Museums and Sistine Chapel, and finish with a hands-on pasta-making class in Trastevere's backstreets.",
    images: [img("photo-1531572753322-ad063cecc140"), img("photo-1512100356356-de1b84283e18")],
    highlights: [
      "Early-access Colosseum & Roman Forum tour",
      "Vatican Museums and Sistine Chapel",
      "Trastevere pasta-making class",
      "Trevi Fountain evening walk",
    ],
    itinerary: [
      { day: 1, title: "Rome Arrival", description: "Check-in near the historic center, evening orientation walk to Trevi Fountain." },
      { day: 2, title: "Colosseum & Roman Forum", description: "Early-access guided tour of the Colosseum, Roman Forum and Palatine Hill." },
      { day: 4, title: "Vatican Museums", description: "Guided tour of the Vatican Museums, Sistine Chapel and St. Peter's Basilica." },
      { day: 5, title: "Trastevere Cooking Class", description: "Hands-on pasta-making class followed by a group dinner in Trastevere." },
    ],
    included: ["5 nights accommodation", "Daily breakfast", "Colosseum & Vatican entry fees", "Cooking class", "Licensed guide"],
    excluded: ["International flights", "Lunches", "Travel insurance"],
    featured: false,
    reviews: [
      { reviewer: 4, rating: 5, comment: "Early access to the Colosseum before the crowds was the single best travel decision we've made.", daysAgo: 19 },
      { reviewer: 1, rating: 4, comment: "Pasta-making class was a blast, and the guide's stories brought the Forum to life.", daysAgo: 2 },
    ],
  },
  {
    title: "Jaipur Royal Heritage Trail",
    category: "Cultural",
    location: "Jaipur, Rajasthan, India",
    price: 699,
    durationDays: 5,
    durationNights: 4,
    startDateOffsetDays: 38,
    maxGroupSize: 14,
    shortDescription: "Forts, palaces and bazaars across India's Pink City.",
    fullDescription:
      "Five days through Rajasthan's Pink City. Ride an elephant-friendly jeep up to Amber Fort, explore the mirrored halls of the City Palace, and shop the bangle-lined lanes of Johari Bazaar. Evenings include a rooftop dinner overlooking the illuminated Hawa Mahal.",
    images: [img("photo-1524492412937-b28074a5d7da"), img("photo-1546268060-2592ff93ee24")],
    highlights: [
      "Amber Fort jeep tour",
      "City Palace and Hawa Mahal visit",
      "Johari Bazaar shopping walk",
      "Rooftop dinner with Pink City views",
    ],
    itinerary: [
      { day: 1, title: "Jaipur Arrival", description: "Check-in, evening rooftop dinner overlooking Hawa Mahal." },
      { day: 2, title: "Amber Fort", description: "Morning jeep tour up to Amber Fort, afternoon at the City Palace." },
      { day: 3, title: "Bazaars of Jaipur", description: "Guided walk through Johari Bazaar and Bapu Bazaar for textiles and jewelry." },
      { day: 5, title: "Departure", description: "Final morning visit to Jantar Mantar observatory before transfer to the airport." },
    ],
    included: ["4 nights heritage hotel", "Daily breakfast", "Amber Fort entry & jeep tour", "Local guide", "Airport transfers"],
    excluded: ["International flights", "Lunches and dinners", "Travel insurance"],
    featured: false,
    reviews: [
      { reviewer: 0, rating: 4, comment: "Amber Fort at sunrise was stunning, and our guide's knowledge of Rajput history added a lot.", daysAgo: 21 },
      { reviewer: 6, rating: 5, comment: "The heritage hotel felt like staying in a real palace. Bazaars were chaotic in the best way.", daysAgo: 1 },
    ],
  },

  // ---------------- WILDLIFE ----------------
  {
    title: "Serengeti Wildlife Safari",
    category: "Wildlife",
    location: "Serengeti National Park, Tanzania",
    price: 2499,
    durationDays: 7,
    durationNights: 6,
    startDateOffsetDays: 95,
    maxGroupSize: 8,
    shortDescription: "Big Five game drives and Great Migration viewing on the Serengeti plains.",
    fullDescription:
      "Seven days of open-vehicle game drives across the Serengeti and Ngorongoro Crater. Track lion prides, watch for the Great Migration crossing the Mara River (seasonal), and camp under canvas within earshot of the plains at night. Expert local guides mean more time in the right place at the right time.",
    images: [img("photo-1516426122078-c23e76319801"), img("photo-1478827387698-1527781a4887")],
    highlights: [
      "Big Five game drives",
      "Ngorongoro Crater descent",
      "Seasonal Great Migration viewing",
      "Overnight tented safari camp",
    ],
    itinerary: [
      { day: 1, title: "Arusha to Ngorongoro", description: "Drive from Arusha to the rim of Ngorongoro Crater, evening game viewing briefing." },
      { day: 2, title: "Ngorongoro Crater Descent", description: "Full-day game drive into the crater floor, among the densest wildlife concentrations in Africa." },
      { day: 4, title: "Serengeti Plains", description: "Game drives across the central Serengeti tracking lion and cheetah." },
      { day: 6, title: "Mara River Region", description: "Drive north toward the Mara River for seasonal Great Migration crossings." },
    ],
    included: ["6 nights (lodge & tented camp)", "All meals during safari", "4x4 safari vehicle & driver-guide", "Park & conservation fees"],
    excluded: ["International flights", "Travel insurance", "Balloon safari (optional add-on)"],
    featured: true,
    reviews: [
      { reviewer: 1, rating: 5, comment: "Waking up to a lion pride fifty meters from camp is something I'll never forget. Flawless logistics.", daysAgo: 55 },
      { reviewer: 5, rating: 5, comment: "Our guide could spot a leopard in a tree from 200 meters away. Genuinely expert-level tracking.", daysAgo: 26 },
    ],
  },
  {
    title: "Borneo Orangutan Rainforest Safari",
    category: "Wildlife",
    location: "Sabah, Borneo, Malaysia",
    price: 1499,
    durationDays: 6,
    durationNights: 5,
    startDateOffsetDays: 58,
    maxGroupSize: 10,
    shortDescription: "River cruises and rainforest treks to spot wild orangutans in Borneo.",
    fullDescription:
      "Six days in the rainforests of Sabah tracking wild orangutans, pygmy elephants and proboscis monkeys. Cruise the Kinabatangan River at dawn and dusk when wildlife is most active, visit a rehabilitation center for rescued orangutans, and night-walk the jungle floor for a completely different set of species.",
    images: [img("photo-1466721591366-2d5fba72006d"), img("photo-1587922546307-776227941871")],
    highlights: [
      "Kinabatangan River wildlife cruises",
      "Orangutan rehabilitation center visit",
      "Guided night jungle walk",
      "Proboscis monkey spotting",
    ],
    itinerary: [
      { day: 1, title: "Sandakan Arrival", description: "Transfer to a rainforest lodge, evening briefing on the week's wildlife circuit." },
      { day: 2, title: "Rehabilitation Center", description: "Morning visit to the Sepilok Orangutan Rehabilitation Centre." },
      { day: 3, title: "Kinabatangan River Cruises", description: "Dawn and dusk river cruises for peak wildlife activity along the Kinabatangan." },
      { day: 5, title: "Night Jungle Walk", description: "Guided night walk through the rainforest to spot nocturnal species." },
    ],
    included: ["5 nights rainforest lodge", "All meals", "River cruise excursions", "Rehabilitation center entry", "Naturalist guide"],
    excluded: ["International flights", "Travel insurance", "Optional diving add-ons"],
    featured: false,
    reviews: [
      { reviewer: 7, rating: 5, comment: "Spotted a wild orangutan with her baby on the second river cruise — genuinely emotional moment.", daysAgo: 27 },
      { reviewer: 3, rating: 4, comment: "Lodge was basic but the wildlife access more than made up for it.", daysAgo: 9 },
    ],
  },
  {
    title: "Galápagos Islands Wildlife Expedition",
    category: "Wildlife",
    location: "Galápagos Islands, Ecuador",
    price: 2899,
    durationDays: 8,
    durationNights: 7,
    startDateOffsetDays: 110,
    maxGroupSize: 12,
    shortDescription: "Island-hopping by small expedition boat among giant tortoises and marine iguanas.",
    fullDescription:
      "Eight days island-hopping through the Galápagos by small expedition vessel. Snorkel alongside sea lions and marine iguanas, hike among giant tortoises in the highlands, and visit the Charles Darwin Research Station. Naturalist guides accompany every landing, as required across the archipelago.",
    images: [img("photo-1552074284-5e88ef1aef18"), img("photo-1500835556837-99ac94a94552")],
    highlights: [
      "Snorkeling with sea lions and marine iguanas",
      "Giant tortoise highland trek",
      "Charles Darwin Research Station visit",
      "Small-boat multi-island itinerary",
    ],
    itinerary: [
      { day: 1, title: "Santa Cruz Arrival", description: "Fly into Baltra, transfer by boat to Santa Cruz Island and board the expedition vessel." },
      { day: 3, title: "Isabela Island", description: "Snorkeling and coastal hikes on Isabela, the archipelago's largest island." },
      { day: 5, title: "Highland Tortoise Trek", description: "Trek through the Santa Cruz highlands among wild giant tortoises." },
      { day: 8, title: "Departure", description: "Final morning at the Darwin Research Station before flying out from Baltra." },
    ],
    included: ["7 nights aboard expedition vessel", "All meals", "Naturalist guide (required by park authority)", "Park entrance fees", "Snorkeling equipment"],
    excluded: ["International flights", "Galápagos transit card", "Travel insurance"],
    featured: true,
    reviews: [
      { reviewer: 2, rating: 5, comment: "Snorkeling with sea lions that swim right up to you is unlike any wildlife experience we've had.", daysAgo: 70 },
      { reviewer: 4, rating: 5, comment: "Small boat meant small groups at every landing site — never felt crowded.", daysAgo: 31 },
    ],
  },

  // ---------------- CRUISE ----------------
  {
    title: "Santorini Cruise & Coast",
    category: "Cruise",
    location: "Santorini, Greece",
    price: 1699,
    durationDays: 6,
    durationNights: 5,
    startDateOffsetDays: 52,
    maxGroupSize: 10,
    shortDescription: "Caldera sailing, volcanic hot springs and whitewashed clifftop villages.",
    fullDescription:
      "Six days sailing the Santorini caldera aboard a small catamaran, with nights spent in clifftop villages overlooking the Aegean. Swim in volcanic hot springs, watch the sunset from Oia's blue-domed churches, and visit a family-run vineyard grown in volcanic soil.",
    images: [img("photo-1570077188670-e3a8d69ac5ff"), img("photo-1589308078059-be1415eab4c3")],
    highlights: [
      "Catamaran caldera sailing trip",
      "Volcanic hot springs swim",
      "Oia sunset viewpoint",
      "Volcanic-soil vineyard tasting",
    ],
    itinerary: [
      { day: 1, title: "Santorini Arrival", description: "Check-in to a clifftop suite in Imerovigli, evening welcome dinner." },
      { day: 2, title: "Caldera Catamaran Sail", description: "Full-day catamaran trip around the caldera with a stop at the volcanic hot springs." },
      { day: 4, title: "Vineyard & Oia Sunset", description: "Afternoon vineyard tour and tasting, evening sunset viewing in Oia." },
      { day: 6, title: "Departure", description: "Final breakfast with caldera views, transfer to the ferry port or airport." },
    ],
    included: ["5 nights clifftop accommodation", "Daily breakfast", "Catamaran sailing trip", "Vineyard tasting", "Airport/port transfers"],
    excluded: ["International flights", "Lunches and dinners", "Travel insurance"],
    featured: true,
    reviews: [
      { reviewer: 4, rating: 5, comment: "Sunset sail around the caldera was worth the whole trip on its own. Small group felt personal.", daysAgo: 41 },
      { reviewer: 0, rating: 5, comment: "The volcanic hot springs swim from the catamaran was an unexpected highlight.", daysAgo: 13 },
    ],
  },
  {
    title: "Norwegian Fjords Cruise Adventure",
    category: "Cruise",
    location: "Bergen, Norway",
    price: 2199,
    durationDays: 7,
    durationNights: 6,
    startDateOffsetDays: 80,
    maxGroupSize: 14,
    shortDescription: "Sail past waterfalls and glaciers through Norway's most dramatic fjords.",
    fullDescription:
      "Seven days sailing from Bergen through the Geirangerfjord and Nærøyfjord, both UNESCO World Heritage sites. Kayak beneath towering waterfalls, ride the Flåm Railway through steep mountain switchbacks, and spot sea eagles from the ship's deck along the way.",
    images: [img("photo-1601581875309-fafbf2d3ed3a"), img("photo-1601582589907-f92af5ed9db8")],
    highlights: [
      "Geirangerfjord & Nærøyfjord sailing",
      "Fjord kayaking beneath waterfalls",
      "Flåm Railway mountain ride",
      "Sea eagle spotting from deck",
    ],
    itinerary: [
      { day: 1, title: "Bergen Embarkation", description: "Board the ship in Bergen, evening departure through the outer fjords." },
      { day: 3, title: "Geirangerfjord", description: "Sail through Geirangerfjord past the Seven Sisters waterfall, optional kayaking excursion." },
      { day: 5, title: "Flåm Railway", description: "Dock at Flåm, ride the mountain railway before continuing through Nærøyfjord." },
      { day: 7, title: "Return to Bergen", description: "Final morning on deck, disembarkation in Bergen." },
    ],
    included: ["6 nights cabin accommodation", "Full board", "Flåm Railway excursion", "Onboard naturalist talks"],
    excluded: ["International flights", "Kayaking excursion (optional add-on)", "Travel insurance"],
    featured: false,
    reviews: [
      { reviewer: 6, rating: 5, comment: "Waking up to a new waterfall outside the cabin window every morning was surreal.", daysAgo: 34 },
      { reviewer: 1, rating: 4, comment: "Flåm Railway was the highlight — steep, scenic, and well worth the detour off the ship.", daysAgo: 15 },
    ],
  },
  {
    title: "Caribbean Island Hopper Cruise",
    category: "Cruise",
    location: "Caribbean Sea",
    price: 1899,
    durationDays: 8,
    durationNights: 7,
    startDateOffsetDays: 65,
    maxGroupSize: 18,
    shortDescription: "Reef snorkeling and beach stops across four Caribbean islands.",
    fullDescription:
      "Eight days island-hopping through the Caribbean by cruise ship, with stops in Barbados, St. Lucia, Antigua and Grenada. Snorkel coral reefs and shipwrecks, hike to St. Lucia's Pitons, and spend an afternoon on a near-empty beach in Grenada before the final stretch back to port.",
    images: [img("photo-1548574505-5e239809ee19"), img("photo-1580541631950-7282082b53ce")],
    highlights: [
      "Four-island itinerary",
      "St. Lucia Pitons hike",
      "Shipwreck snorkeling in Barbados",
      "Private beach afternoon in Grenada",
    ],
    itinerary: [
      { day: 1, title: "Embarkation in Barbados", description: "Board the ship, evening departure and welcome dinner." },
      { day: 3, title: "St. Lucia – The Pitons", description: "Guided hike partway up the Pitons, afternoon at a volcanic mud spa." },
      { day: 5, title: "Antigua Beach Day", description: "Free day at anchor off Antigua with beach access and optional snorkeling." },
      { day: 7, title: "Grenada", description: "Final port stop in Grenada with a private beach afternoon before returning to Barbados." },
    ],
    included: ["7 nights cabin accommodation", "Full board", "St. Lucia excursion", "Port taxes and fees"],
    excluded: ["International flights", "Optional excursions in Antigua", "Travel insurance"],
    featured: false,
    reviews: [
      { reviewer: 5, rating: 4, comment: "The Pitons hike was more strenuous than expected but the volcanic mud spa after made up for it.", daysAgo: 29 },
      { reviewer: 7, rating: 5, comment: "Four islands in one trip without repacking a single time — exactly what we wanted.", daysAgo: 6 },
    ],
  },
];

async function main() {
  await connectDB();
  console.log("Connected to MongoDB. Clearing existing collections...");

  await Promise.all([
    User.deleteMany({}),
    Tour.deleteMany({}),
    Booking.deleteMany({}),
    Subscriber.deleteMany({}),
    ContactMessage.deleteMany({}),
  ]);

  const demoPasswordHash = await bcrypt.hash(DEMO_USER.password, 10);
  const adminPasswordHash = await bcrypt.hash(DEMO_ADMIN.password, 10);
  const reviewerPasswordHash = await bcrypt.hash("Reviewer@123", 10);

  const demoUser = await User.create({
    name: "Demo Traveler",
    email: DEMO_USER.email,
    passwordHash: demoPasswordHash,
    role: "user",
  });

  const adminUser = await User.create({
    name: "Wanderly Admin",
    email: DEMO_ADMIN.email,
    passwordHash: adminPasswordHash,
    role: "admin",
  });

  const reviewerDocs = await User.insertMany(
    REVIEWERS.map((r) => ({ name: r.name, email: r.email, passwordHash: reviewerPasswordHash, role: "user" }))
  );

  console.log(`Created users: demo, admin, ${reviewerDocs.length} reviewers.`);

  const owners = [demoUser, adminUser];

  const tourDocs = SEED_TOURS.map((seed, i) => {
    const reviews = seed.reviews.map((r) => {
      const reviewer = reviewerDocs[r.reviewer];
      return {
        userId: reviewer._id,
        userName: reviewer.name,
        rating: r.rating,
        comment: r.comment,
        createdAt: new Date(Date.now() - r.daysAgo * 24 * 60 * 60 * 1000),
      };
    });
    const ratingAvg = reviews.length
      ? Math.round((reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length) * 10) / 10
      : 0;

    return {
      title: seed.title,
      slug: slugify(seed.title),
      shortDescription: seed.shortDescription,
      fullDescription: seed.fullDescription,
      images: seed.images,
      price: seed.price,
      durationDays: seed.durationDays,
      durationNights: seed.durationNights,
      location: seed.location,
      category: seed.category,
      startDate: new Date(Date.now() + seed.startDateOffsetDays * 24 * 60 * 60 * 1000),
      maxGroupSize: seed.maxGroupSize,
      highlights: seed.highlights,
      itinerary: seed.itinerary,
      included: seed.included,
      excluded: seed.excluded,
      reviews,
      ratingAvg,
      ratingCount: reviews.length,
      createdBy: owners[i % owners.length]._id,
      featured: seed.featured,
    };
  });

  await Tour.insertMany(tourDocs);
  console.log(`Created ${tourDocs.length} tours across ${new Set(SEED_TOURS.map((t) => t.category)).size} categories.`);

  console.log("\nSeed complete.");
  console.log(`Demo user:  ${DEMO_USER.email} / ${DEMO_USER.password}`);
  console.log(`Demo admin: ${DEMO_ADMIN.email} / ${DEMO_ADMIN.password}`);

  await mongoose.connection.close();
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
