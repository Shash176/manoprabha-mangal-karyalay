import type { Metadata } from "next";
import { getSpaces } from "@/lib/spaces";
import { Container } from "@/components/ui/Container";
import { BookingForm } from "@/components/booking/BookingForm";

export const metadata: Metadata = {
  title: "Request a Booking",
  description: "Submit a booking request for your wedding, reception, or event.",
};

export default async function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ space?: string }>;
}) {
  const spaces = await getSpaces();
  const { space } = await searchParams;

  return (
    <div className="py-14 sm:py-20">
      <Container className="max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-600">
          Request a Booking
        </p>
        <h1 className="mt-3 font-serif-display text-4xl font-semibold text-maroon-700">
          Tell us about your event
        </h1>
        <p className="mt-4 text-charcoal/70">
          Share a few details and our team will confirm availability and get back to you shortly.
        </p>
      </Container>

      <Container className="mt-10 max-w-2xl">
        <div className="rounded-2xl border border-maroon-100 bg-white p-6 sm:p-8">
          <BookingForm spaces={spaces} preselectedSpaceSlug={space} />
        </div>
      </Container>
    </div>
  );
}
