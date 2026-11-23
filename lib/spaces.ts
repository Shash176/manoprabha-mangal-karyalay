import { prisma } from "@/lib/prisma";

export type ParsedSpace = {
  id: string;
  slug: string;
  name: string;
  type: string;
  description: string;
  capacity: number;
  images: string[];
  amenities: string[];
  priceInfo: Record<string, string>;
  order: number;
};

function parseSpace(space: {
  id: string;
  slug: string;
  name: string;
  type: string;
  description: string;
  capacity: number;
  images: string;
  amenities: string;
  priceInfo: string;
  order: number;
}): ParsedSpace {
  return {
    ...space,
    images: JSON.parse(space.images) as string[],
    amenities: JSON.parse(space.amenities) as string[],
    priceInfo: JSON.parse(space.priceInfo) as Record<string, string>,
  };
}

export async function getSpaces(): Promise<ParsedSpace[]> {
  const spaces = await prisma.space.findMany({ orderBy: { order: "asc" } });
  return spaces.map(parseSpace);
}

export async function getSpaceBySlug(slug: string): Promise<ParsedSpace | null> {
  const space = await prisma.space.findUnique({ where: { slug } });
  return space ? parseSpace(space) : null;
}
