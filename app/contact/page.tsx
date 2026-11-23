import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { venue, faqs } from "@/config/venue";
import { Container } from "@/components/ui/Container";
import { FaqAccordion } from "@/components/contact/FaqAccordion";

export const metadata: Metadata = {
  title: "Contact & FAQs",
  description: `Get in touch with ${venue.name} — address, phone, and answers to common questions.`,
};

export default function ContactPage() {
  return (
    <div className="py-14 sm:py-20">
      <Container className="max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-600">Contact Us</p>
        <h1 className="mt-3 font-serif-display text-4xl font-semibold text-maroon-700">
          We&rsquo;d love to host your celebration
        </h1>
        <p className="mt-4 text-charcoal/70">
          Reach out with any questions, or stop by for a site visit — we&rsquo;re happy to show
          you around.
        </p>
      </Container>

      <Container className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="rounded-2xl border border-maroon-100 bg-white p-6">
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-maroon-600" />
                <span className="text-charcoal/80">{venue.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="shrink-0 text-maroon-600" />
                <a href={`tel:${venue.phone.replace(/\s+/g, "")}`} className="text-charcoal/80 hover:text-maroon-700">
                  {venue.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="shrink-0 text-maroon-600" />
                <a href={`mailto:${venue.email}`} className="text-charcoal/80 hover:text-maroon-700">
                  {venue.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={18} className="shrink-0 text-maroon-600" />
                <span className="text-charcoal/80">{venue.openingHours}</span>
              </li>
            </ul>

            <a
              href={`https://wa.me/${venue.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90"
            >
              Chat on WhatsApp
            </a>
          </div>

          <div className="overflow-hidden rounded-2xl border border-maroon-100">
            <iframe
              src={venue.mapsEmbedUrl}
              title={`Map showing the location of ${venue.name}`}
              className="h-80 w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        <div>
          <h2 className="font-serif-display text-2xl font-semibold text-maroon-700">
            Frequently Asked Questions
          </h2>
          <div className="mt-5">
            <FaqAccordion faqs={faqs} />
          </div>
        </div>
      </Container>
    </div>
  );
}
