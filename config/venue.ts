// Single source of truth for venue identity, static content, and form options.
// Edit this file to re-brand the site for a different venue.

export const venue = {
  name: "Manoprabha Mangal Karyalay",
  tagline: "Where your celebration finds its perfect stage",
  address: "Plot 14, Ring Road, Near City Circle, Nagpur, Maharashtra 440010",
  phone: "+91 98765 43210",
  whatsapp: "919876543210", // digits only, for wa.me links
  email: "info@manoprabhamangalkaryalay.example",
  mapsEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3722.248!2d79.0882!3d21.1458!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDA4JzQ0LjkiTiA3OcKwMDUnMTcuNSJF!5e0!3m2!1sen!2sin!4v1700000000000",
  openingHours: "Open daily, 8:00 AM – 11:00 PM",
  heroImage: "https://picsum.photos/seed/venue-hero/1920/1080",
  socials: {
    instagram: "https://instagram.com/",
    facebook: "https://facebook.com/",
  },
} as const;

export const highlights = [
  {
    title: "Grand Capacity",
    description: "Seats up to 1200 guests across our indoor hall and open lawn.",
    icon: "users",
  },
  {
    title: "Ample Parking",
    description: "Secure on-site parking for 150+ cars and valet on request.",
    icon: "car",
  },
  {
    title: "In-house Catering",
    description: "Multi-cuisine vegetarian & non-vegetarian catering with tasting sessions.",
    icon: "utensils",
  },
  {
    title: "Décor & Staging",
    description: "In-house décor team for mandap, stage, lighting, and floral setups.",
    icon: "sparkles",
  },
] as const;

export const amenities = [
  "Air-conditioned banquet hall",
  "Open-air lawn with stage",
  "In-house catering (veg & non-veg)",
  "Bridal / green room",
  "Generator backup",
  "Dedicated parking area",
  "Sound & lighting system",
  "Decoration & floral services",
  "Guest accommodation assistance",
  "Wheelchair accessible",
] as const;

export const eventTypes = [
  { value: "WEDDING", label: "Wedding" },
  { value: "RECEPTION", label: "Reception" },
  { value: "ENGAGEMENT", label: "Engagement" },
  { value: "BIRTHDAY", label: "Birthday" },
  { value: "CORPORATE", label: "Corporate Event" },
  { value: "OTHER", label: "Other" },
] as const;

export const timeSlots = [
  { value: "MORNING", label: "Morning (8am – 3pm)" },
  { value: "EVENING", label: "Evening (5pm – 11pm)" },
  { value: "FULL_DAY", label: "Full Day" },
] as const;

export const bookingStatuses = [
  { value: "PENDING", label: "Pending" },
  { value: "CONFIRMED", label: "Confirmed" },
  { value: "REJECTED", label: "Rejected" },
  { value: "CANCELLED", label: "Cancelled" },
] as const;

export const galleryImages = [
  { src: "https://picsum.photos/seed/venue-gallery-1/1000/750", alt: "Decorated stage with floral backdrop" },
  { src: "https://picsum.photos/seed/venue-gallery-2/1000/750", alt: "Grand Hall set up for a wedding reception" },
  { src: "https://picsum.photos/seed/venue-gallery-3/1000/750", alt: "Garden Lawn in the evening with string lights" },
  { src: "https://picsum.photos/seed/venue-gallery-4/1000/750", alt: "Dining area with banquet seating" },
  { src: "https://picsum.photos/seed/venue-gallery-5/1000/750", alt: "Mandap decor on the open lawn" },
  { src: "https://picsum.photos/seed/venue-gallery-6/1000/750", alt: "Close-up of floral centerpiece" },
  { src: "https://picsum.photos/seed/venue-gallery-7/1000/750", alt: "Guests celebrating on the dance floor" },
  { src: "https://picsum.photos/seed/venue-gallery-8/1000/750", alt: "Entrance decor with lighting" },
  { src: "https://picsum.photos/seed/venue-gallery-9/1000/750", alt: "Evening view of the Garden Lawn stage" },
  { src: "https://picsum.photos/seed/venue-gallery-10/1000/750", alt: "Grand Hall chandeliers and seating" },
  { src: "https://picsum.photos/seed/venue-gallery-11/1000/750", alt: "Catering spread and dessert table" },
  { src: "https://picsum.photos/seed/venue-gallery-12/1000/750", alt: "Bridal room interior" },
] as const;

export const faqs = [
  {
    question: "How do I confirm a booking?",
    answer:
      "Submit a booking request through our form or call us directly. Our team will get in touch to confirm availability and collect a booking advance to lock in your date.",
  },
  {
    question: "Can I book both spaces together?",
    answer:
      "Yes — the Grand Hall and Garden Lawn can be booked together for larger events, such as an indoor reception with an outdoor welcome lawn.",
  },
  {
    question: "Do you provide catering?",
    answer:
      "Yes, we offer in-house multi-cuisine catering (vegetarian and non-vegetarian) with tasting sessions available before you finalize your menu. Outside catering may be permitted with prior approval.",
  },
  {
    question: "Is parking available?",
    answer:
      "Yes, we have on-site parking for over 150 vehicles, with valet service available on request for larger events.",
  },
  {
    question: "What is the cancellation policy?",
    answer:
      "Cancellations made 30+ days before the event date receive a partial refund of the advance. Please contact us directly for specific terms.",
  },
  {
    question: "Can I visit the venue before booking?",
    answer:
      "Absolutely — we encourage a site visit. Call or WhatsApp us to schedule a convenient time for a walkthrough.",
  },
] as const;
