import { z } from "zod";

export const EVENT_TYPES = [
  "WEDDING",
  "RECEPTION",
  "ENGAGEMENT",
  "BIRTHDAY",
  "CORPORATE",
  "OTHER",
] as const;

export const TIME_SLOTS = ["MORNING", "EVENING", "FULL_DAY"] as const;

export const bookingFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(120),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number")
    .max(20)
    .regex(/^[0-9+\-\s()]+$/, "Please enter a valid phone number"),
  email: z.string().trim().email("Please enter a valid email address").max(200),
  eventType: z.enum(EVENT_TYPES),
  eventDate: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Please choose a valid date"),
  timeSlot: z.enum(TIME_SLOTS),
  spaceIds: z.array(z.string().min(1)).min(1, "Please select at least one space"),
  guestCount: z.coerce
    .number()
    .int()
    .min(1, "Guest count must be at least 1")
    .max(10000, "Guest count seems too high"),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
  // honeypot — real visitors never fill this in
  company: z.string().max(0, "Spam detected").optional().or(z.literal("")),
});

export type BookingFormInput = z.infer<typeof bookingFormSchema>;

export const availabilityQuerySchema = z.object({
  date: z.string().trim().regex(/^\d{4}-\d{2}-\d{2}$/),
  timeSlot: z.enum(TIME_SLOTS),
  spaceIds: z.array(z.string().min(1)).min(1),
});
