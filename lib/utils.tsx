import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const SITE_URL = "https://out-damned-spot.vercel.app";
export const SITE_NAME = "Out, Damned Spot!";
export const SITE_TAGLINE = "Stain rescue, minute by minute.";

export const jsonLd = (data: object) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
  />
);