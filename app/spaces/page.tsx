import type { Metadata } from "next";
import { getSpaces } from "@/lib/spaces";
import { Container } from "@/components/ui/Container";
import { SpaceCard } from "@/components/spaces/SpaceCard";

export const metadata: Metadata = {
  title: "Our Spaces",
  description: "Explore the Grand Hall and Garden Lawn — indoor and outdoor venues for your event.",
};

export default async function SpacesPage() {
  const spaces = await getSpaces();

  return (
    <div className="py-14 sm:py-20">
      <Container className="max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-600">Our Spaces</p>
        <h1 className="mt-3 font-serif-display text-4xl font-semibold text-maroon-700">
          Indoor elegance, outdoor charm
        </h1>
        <p className="mt-4 text-charcoal/70">
          Book one space, or combine both for a larger celebration — our team can help you plan
          the perfect layout for your guest count.
        </p>
      </Container>

      <Container className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2">
        {spaces.map((space) => (
          <div key={space.id} id={space.slug}>
            <SpaceCard space={space} />
          </div>
        ))}
      </Container>
    </div>
  );
}
