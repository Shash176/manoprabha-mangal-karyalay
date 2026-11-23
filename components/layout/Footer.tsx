import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import { venue } from "@/config/venue";
import { Container } from "@/components/ui/Container";

function InstagramIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.2 2.23.2v2.45h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.91h-2.34V22c4.78-.79 8.44-4.94 8.44-9.94Z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="mt-24 border-t border-maroon-100 bg-maroon-900 text-ivory">
      <Container className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-serif-display text-lg font-semibold text-gold-300">{venue.name}</p>
          <p className="mt-2 text-sm text-ivory/70">{venue.tagline}</p>
          <div className="mt-4 flex gap-3">
            <a
              href={venue.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="rounded-full bg-ivory/10 p-2 hover:bg-ivory/20"
            >
              <InstagramIcon size={18} />
            </a>
            <a
              href={venue.socials.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="rounded-full bg-ivory/10 p-2 hover:bg-ivory/20"
            >
              <FacebookIcon size={18} />
            </a>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-gold-300">Explore</p>
          <ul className="mt-3 space-y-2 text-sm text-ivory/80">
            <li><Link href="/spaces" className="hover:text-gold-300">Our Spaces</Link></li>
            <li><Link href="/gallery" className="hover:text-gold-300">Gallery</Link></li>
            <li><Link href="/booking" className="hover:text-gold-300">Request a Booking</Link></li>
            <li><Link href="/contact" className="hover:text-gold-300">Contact &amp; FAQs</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-gold-300">Contact</p>
          <ul className="mt-3 space-y-3 text-sm text-ivory/80">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-gold-300" />
              <span>{venue.address}</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="shrink-0 text-gold-300" />
              <a href={`tel:${venue.phone.replace(/\s+/g, "")}`} className="hover:text-gold-300">
                {venue.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="shrink-0 text-gold-300" />
              <a href={`mailto:${venue.email}`} className="hover:text-gold-300">
                {venue.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-gold-300">Hours</p>
          <p className="mt-3 text-sm text-ivory/80">{venue.openingHours}</p>
        </div>
      </Container>

      <div className="border-t border-ivory/10 py-5 text-center text-xs text-ivory/60">
        &copy; {new Date().getFullYear()} {venue.name}. All rights reserved.
      </div>
    </footer>
  );
}
