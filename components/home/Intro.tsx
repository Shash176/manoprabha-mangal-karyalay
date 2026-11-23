import { venue } from "@/config/venue";
import { Container } from "@/components/ui/Container";

export function Intro() {
  return (
    <section className="py-16 sm:py-20">
      <Container className="max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-600">
          Welcome to {venue.name}
        </p>
        <h2 className="mt-3 font-serif-display text-3xl font-semibold text-maroon-700 sm:text-4xl">
          A grand setting for life&rsquo;s biggest moments
        </h2>
        <p className="mt-5 text-base leading-relaxed text-charcoal/75 sm:text-lg">
          From an intimate engagement to a grand wedding reception for a thousand guests, our
          indoor hall and open-air lawn adapt to your vision. With in-house catering, décor, and a
          dedicated event team, we take care of the details so you can enjoy the celebration.
        </p>
      </Container>
    </section>
  );
}
