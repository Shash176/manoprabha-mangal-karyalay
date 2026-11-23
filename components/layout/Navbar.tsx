"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { venue } from "@/config/venue";
import { Container } from "@/components/ui/Container";
import { LinkButton } from "@/components/ui/Button";

const links = [
  { href: "/", label: "Home" },
  { href: "/spaces", label: "Spaces" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-maroon-100 bg-ivory/95 backdrop-blur">
      <Container className="flex items-center justify-between py-3">
        <Link href="/" className="flex flex-col leading-tight" onClick={() => setOpen(false)}>
          <span className="font-serif-display text-xl font-semibold text-maroon-700">{venue.name}</span>
          <span className="text-xs tracking-wide text-maroon-400">{venue.tagline}</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-maroon-700 ${
                pathname === link.href ? "text-maroon-700" : "text-charcoal/70"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <LinkButton href="/booking" variant="primary" className="px-5 py-2.5">
            Request Booking
          </LinkButton>
        </nav>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="rounded-md p-2 text-maroon-700 md:hidden"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </Container>

      {open && (
        <nav className="border-t border-maroon-100 bg-ivory md:hidden">
          <Container className="flex flex-col gap-1 py-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`rounded-md px-3 py-2.5 text-sm font-medium ${
                  pathname === link.href ? "bg-maroon-50 text-maroon-700" : "text-charcoal/80"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/booking"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-maroon-600 px-5 py-2.5 text-center text-sm font-semibold text-ivory"
            >
              Request Booking
            </Link>
          </Container>
        </nav>
      )}
    </header>
  );
}
