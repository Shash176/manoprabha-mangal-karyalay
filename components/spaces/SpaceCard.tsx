import Image from "next/image";
import { Users, CheckCircle2 } from "lucide-react";
import { type ParsedSpace } from "@/lib/spaces";
import { Badge } from "@/components/ui/Badge";
import { LinkButton } from "@/components/ui/Button";

export function SpaceCard({ space, compact = false }: { space: ParsedSpace; compact?: boolean }) {
  return (
    <article className="overflow-hidden rounded-2xl border border-maroon-100 bg-white shadow-sm">
      <div className="relative h-64 w-full">
        <Image
          src={space.images[0]}
          alt={space.name}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
        <Badge className="absolute left-4 top-4">{space.type === "INDOOR" ? "Indoor" : "Outdoor"}</Badge>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between gap-4">
          <h3 className="font-serif-display text-2xl font-semibold text-maroon-700">{space.name}</h3>
          <span className="flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-charcoal/70">
            <Users size={16} className="text-maroon-600" />
            Up to {space.capacity}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-charcoal/70">{space.description}</p>

        {!compact && (
          <ul className="mt-4 grid grid-cols-1 gap-x-4 gap-y-1.5 sm:grid-cols-2">
            {space.amenities.map((a) => (
              <li key={a} className="flex items-start gap-1.5 text-sm text-charcoal/75">
                <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-gold-600" />
                {a}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-5 rounded-xl bg-maroon-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-maroon-600">
            Indicative Pricing
          </p>
          <dl className="mt-2 grid grid-cols-1 gap-1.5 sm:grid-cols-3">
            {Object.entries(space.priceInfo).map(([slot, price]) => (
              <div key={slot}>
                <dt className="text-xs text-charcoal/60">{formatSlot(slot)}</dt>
                <dd className="text-sm font-semibold text-maroon-700">{price}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-6">
          <LinkButton href={`/booking?space=${space.slug}`} variant="primary" className="w-full">
            Request This Space
          </LinkButton>
        </div>
      </div>
    </article>
  );
}

function formatSlot(slot: string) {
  if (slot === "FULL_DAY") return "Full Day";
  return slot.charAt(0) + slot.slice(1).toLowerCase();
}
