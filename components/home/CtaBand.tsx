import { venue } from "@/config/venue";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";

export function CtaBand() {
  return (
    <section className="bg-maroon-700 py-16 text-center text-ivory sm:py-20">
      <Container className="max-w-2xl">
        <h2 className="font-serif-display text-3xl font-semibold sm:text-4xl">
          Ready to plan your celebration?
        </h2>
        <p className="mt-4 text-ivory/85">
          Share your event details and our team will get back to you to confirm availability and
          walk you through pricing — or call us directly at{" "}
          <a href={`tel:${venue.phone.replace(/\s+/g, "")}`} className="font-semibold text-gold-300">
            {venue.phone}
          </a>
          .
        </p>
        <div className="mt-8">
          <LinkButton href="/booking" variant="gold">
            Request a Booking
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
