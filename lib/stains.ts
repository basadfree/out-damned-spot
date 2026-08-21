import { allStains } from "@/lib/stains-data";

export type StainCategory =
  | "Food & Drink"
  | "Oil & Grease"
  | "Ink & Dye"
  | "Body & Household"
  | "Organic & Outdoor"
  | "Cosmetics";

export interface StainStep {
  time: string;
  action: string;
  note?: string;
}

export interface Stain {
  slug: string;
  name: string;
  alsoKnown?: string;
  category: StainCategory;
  difficulty: 1 | 2 | 3;
  temperature: string;
  verdict: string;
  science: string;
  tools: string[];
  fresh: StainStep[];
  setin: StainStep[];
  fallback: string;
  warn: string;
  related: string[];
  oxygen: boolean;
}

export { allStains };

export function getStain(slug: string): Stain | undefined {
  return allStains.find((s) => s.slug === slug);
}

export function searchStains(query: string): Stain[] {
  const q = query.trim().toLowerCase();
  if (!q) return allStains;
  return allStains.filter(
    (s) =>
      s.name.toLowerCase().includes(q) ||
      s.slug.includes(q) ||
      (s.alsoKnown ?? "").toLowerCase().includes(q) ||
      s.category.toLowerCase().includes(q)
  );
}

export const categories: StainCategory[] = [
  "Food & Drink",
  "Oil & Grease",
  "Ink & Dye",
  "Body & Household",
  "Organic & Outdoor",
  "Cosmetics",
];

export function byCategory(cat: StainCategory): Stain[] {
  return allStains.filter((s) => s.category === cat);
}