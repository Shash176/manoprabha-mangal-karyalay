import type { Metadata } from "next";
import { galleryImages } from "@/config/venue";
import { Container } from "@/components/ui/Container";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description: "A look at past celebrations, decor, and our spaces.",
};

export default function GalleryPage() {
  return (
    <div className="py-14 sm:py-20">
      <Container className="max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-600">Gallery</p>
        <h1 className="mt-3 font-serif-display text-4xl font-semibold text-maroon-700">
          Moments worth celebrating
        </h1>
        <p className="mt-4 text-charcoal/70">
          A glimpse of our halls, décor, and the celebrations we&rsquo;ve helped bring to life.
        </p>
      </Container>

      <Container className="mt-10">
        <GalleryGrid images={galleryImages} />
      </Container>
    </div>
  );
}
