import { getSpaces } from "@/lib/spaces";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";
import { SpaceCard } from "@/components/spaces/SpaceCard";

export async function SpacesTeaser() {
  const spaces = await getSpaces();

  return (
    <section className="bg-ivory-soft py-16 sm:py-20">
      <Container>
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-600">
            Our Spaces
          </p>
          <h2 className="mt-3 font-serif-display text-3xl font-semibold text-maroon-700 sm:text-4xl">
            Two venues, endless possibilities
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {spaces.map((space) => (
            <SpaceCard key={space.id} space={space} compact />
          ))}
        </div>

        <div className="mt-10 text-center">
          <LinkButton href="/spaces" variant="outline">
            View Full Details
          </LinkButton>
        </div>
      </Container>
    </section>
  );
}
