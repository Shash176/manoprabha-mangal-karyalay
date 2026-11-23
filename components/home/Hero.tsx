import Image from "next/image";
import { venue } from "@/config/venue";
import { LinkButton } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative flex min-h-[85vh] items-center justify-center overflow-hidden">
      <Image
        src={venue.heroImage}
        alt={`${venue.name} venue`}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-maroon-900/85 via-maroon-900/55 to-maroon-900/30" />

      <div className="relative z-10 mx-auto max-w-3xl px-4 text-center text-ivory">
        <p className="font-serif-display text-sm uppercase tracking-[0.3em] text-gold-300">
          Weddings &middot; Receptions &middot; Celebrations
        </p>
        <h1 className="mt-4 font-serif-display text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
          {venue.name}
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base text-ivory/90 sm:text-lg">{venue.tagline}</p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <LinkButton href="/booking" variant="gold" className="w-full sm:w-auto">
            Check Availability / Request Booking
          </LinkButton>
          <LinkButton href="/spaces" variant="outlineLight" className="w-full sm:w-auto">
            Explore Our Spaces
          </LinkButton>
        </div>
      </div>
    </section>
  );
}
