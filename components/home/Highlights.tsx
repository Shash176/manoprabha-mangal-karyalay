import { Users, Car, UtensilsCrossed, Sparkles, type LucideIcon } from "lucide-react";
import { highlights } from "@/config/venue";
import { Container } from "@/components/ui/Container";

const iconMap: Record<string, LucideIcon> = {
  users: Users,
  car: Car,
  utensils: UtensilsCrossed,
  sparkles: Sparkles,
};

export function Highlights() {
  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item) => {
            const Icon = iconMap[item.icon] ?? Sparkles;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-maroon-100 bg-white p-6 text-center shadow-sm"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-maroon-50 text-maroon-600">
                  <Icon size={22} />
                </div>
                <h3 className="mt-4 font-serif-display text-lg font-semibold text-maroon-700">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-charcoal/70">{item.description}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
