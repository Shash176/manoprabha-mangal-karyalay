import { PrismaClient } from "../app/generated/prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL?.trim() || "file:./dev.db",
});
const prisma = new PrismaClient({ adapter });

const REF_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
function referenceCode() {
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += REF_ALPHABET[Math.floor(Math.random() * REF_ALPHABET.length)];
  }
  return `MPMK-${code}`;
}

const GRAND_HALL = {
  slug: "grand-hall",
  name: "Grand Hall",
  type: "INDOOR",
  description:
    "An air-conditioned banquet hall with a raised stage, ideal for weddings and receptions regardless of the weather outside. Elegant chandeliers and a spacious dance floor set the tone for a grand celebration.",
  capacity: 800,
  images: [
    "https://picsum.photos/seed/grand-hall-1/1200/800",
    "https://picsum.photos/seed/grand-hall-2/1200/800",
    "https://picsum.photos/seed/grand-hall-3/1200/800",
    "https://picsum.photos/seed/grand-hall-4/1200/800",
  ],
  amenities: [
    "Full air conditioning",
    "Raised stage with backdrop",
    "In-house sound & lighting",
    "Round & banquet seating options",
    "Attached bridal room",
  ],
  priceInfo: {
    MORNING: "₹1,20,000 – ₹1,80,000",
    EVENING: "₹1,80,000 – ₹2,80,000",
    FULL_DAY: "₹2,80,000 – ₹3,80,000",
  },
  order: 1,
};

const GARDEN_LAWN = {
  slug: "garden-lawn",
  name: "Garden Lawn",
  type: "OUTDOOR",
  description:
    "A sprawling open-air lawn with a dedicated stage area, lush landscaping, and string lighting — perfect for an outdoor mandap, cocktail evening, or a reception under the stars.",
  capacity: 1200,
  images: [
    "https://picsum.photos/seed/garden-lawn-1/1200/800",
    "https://picsum.photos/seed/garden-lawn-2/1200/800",
    "https://picsum.photos/seed/garden-lawn-3/1200/800",
    "https://picsum.photos/seed/garden-lawn-4/1200/800",
  ],
  amenities: [
    "Open-air stage",
    "Landscaped lawn & walkways",
    "String & decorative lighting",
    "Tent / shamiana on request",
    "Ample space for valet parking",
  ],
  priceInfo: {
    MORNING: "₹1,00,000 – ₹1,60,000",
    EVENING: "₹1,60,000 – ₹2,50,000",
    FULL_DAY: "₹2,50,000 – ₹3,40,000",
  },
  order: 2,
};

const NAMES = [
  "Rahul Sharma",
  "Priya Patel",
  "Amit Kumar",
  "Sneha Reddy",
  "Vikram Singh",
  "Anjali Gupta",
  "Rohan Mehta",
  "Kavita Nair",
  "Arjun Rao",
  "Divya Iyer",
  "Karan Malhotra",
  "Pooja Desai",
  "Sanjay Verma",
  "Neha Joshi",
  "Rajesh Kapoor",
];

const EVENT_TYPES = [
  "WEDDING",
  "RECEPTION",
  "ENGAGEMENT",
  "BIRTHDAY",
  "CORPORATE",
  "OTHER",
] as const;

const TIME_SLOTS = ["MORNING", "EVENING", "FULL_DAY"] as const;

function daysFromNow(days: number) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + days);
  return d;
}

async function main() {
  console.log("Seeding database...");

  await prisma.bookingSpace.deleteMany();
  await prisma.bookingRequest.deleteMany();
  await prisma.blockedSlot.deleteMany();
  await prisma.space.deleteMany();

  const grandHall = await prisma.space.create({
    data: { ...GRAND_HALL, images: JSON.stringify(GRAND_HALL.images), amenities: JSON.stringify(GRAND_HALL.amenities), priceInfo: JSON.stringify(GRAND_HALL.priceInfo) },
  });

  const gardenLawn = await prisma.space.create({
    data: { ...GARDEN_LAWN, images: JSON.stringify(GARDEN_LAWN.images), amenities: JSON.stringify(GARDEN_LAWN.amenities), priceInfo: JSON.stringify(GARDEN_LAWN.priceInfo) },
  });

  // 15 bookings spread across the next ~3 months, mixed statuses/sources.
  const statuses = [
    "PENDING",
    "PENDING",
    "PENDING",
    "PENDING",
    "PENDING",
    "PENDING",
    "CONFIRMED",
    "CONFIRMED",
    "CONFIRMED",
    "CONFIRMED",
    "CONFIRMED",
    "CONFIRMED",
    "REJECTED",
    "REJECTED",
    "CANCELLED",
  ] as const;

  const dayOffsets = [3, 6, 9, 12, 15, 18, 21, 25, 30, 38, 45, 55, 65, 75, 85];

  for (let i = 0; i < 15; i++) {
    const status = statuses[i];
    const eventType = EVENT_TYPES[i % EVENT_TYPES.length];
    const timeSlot = TIME_SLOTS[i % TIME_SLOTS.length];
    const useBothSpaces = i % 5 === 0; // every 5th booking books both spaces
    const space = i % 2 === 0 ? grandHall : gardenLawn;
    const guestCount = 150 + (i % 6) * 100;
    const name = NAMES[i];

    const booking = await prisma.bookingRequest.create({
      data: {
        referenceCode: referenceCode(),
        name,
        phone: `98${(10000000 + i * 137).toString().padStart(8, "0")}`,
        email: `${name.toLowerCase().replace(/\s+/g, ".")}@example.com`,
        eventType,
        eventDate: daysFromNow(dayOffsets[i]),
        timeSlot,
        guestCount,
        message:
          i % 3 === 0
            ? "Would love a site visit before confirming. Please call to discuss decor options."
            : null,
        status,
        adminNotes: status === "CONFIRMED" ? "Advance received. Menu tasting scheduled." : null,
        source: i % 7 === 0 ? "MANUAL" : "WEBSITE",
      },
    });

    const spaceIds = useBothSpaces ? [grandHall.id, gardenLawn.id] : [space.id];
    await prisma.bookingSpace.createMany({
      data: spaceIds.map((spaceId) => ({ bookingId: booking.id, spaceId })),
    });
  }

  // Blocked dates
  await prisma.blockedSlot.create({
    data: {
      date: daysFromNow(21),
      timeSlot: "FULL_DAY",
      spaceId: grandHall.id,
      reason: "Scheduled AC maintenance",
    },
  });

  await prisma.blockedSlot.create({
    data: {
      date: daysFromNow(40),
      timeSlot: "EVENING",
      spaceId: gardenLawn.id,
      reason: "Private family function (not a public booking)",
    },
  });

  console.log(`Seeded 2 spaces, 15 bookings, 2 blocked slots.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
