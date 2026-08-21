export interface Fabric {
  slug: string;
  name: string;
  blurb: string;
  heat: "hot" | "warm" | "cool";
  bleach: boolean;
  note: string;
}

export const fabrics: Fabric[] = [
  {
    slug: "cotton",
    name: "Cotton / Linen",
    blurb: "T-shirts, jeans, bedsheets, towels",
    heat: "hot",
    bleach: true,
    note:
      "Cotton is the forgiving one: it takes hot water and oxygen bleach without complaint. Your main risk is drying before the stain is fully gone.",
  },
  {
    slug: "synthetics",
    name: "Synthetics",
    blurb: "Polyester, nylon, activewear, blends",
    heat: "warm",
    bleach: true,
    note:
      "Synthetics repel water-based stains but grip oily ones hard. Keep heat moderate — high dryer heat can permanently set oil and melt elastic fibers.",
  },
  {
    slug: "silk",
    name: "Silk & Delicates",
    blurb: "Silk blouses, lace, satin, chiffon",
    heat: "cool",
    bleach: false,
    note:
      "Silk is protein fiber: cool water only, no bleach ever, blot don't rub. When in doubt after first aid, a dry cleaner beats a ruined blouse.",
  },
  {
    slug: "wool",
    name: "Wool & Knits",
    blurb: "Sweaters, merino, cashmere, suits",
    heat: "cool",
    bleach: false,
    note:
      "Wool shrinks and felts with heat and agitation. Cool water, minimal rubbing, dry flat. Skip enzyme soaks for long dwells — proteases slowly digest wool too.",
  },
  {
    slug: "carpet",
    name: "Carpet & Upholstery",
    blurb: "Rugs, sofas, car seats, mattresses",
    heat: "cool",
    bleach: true,
    note:
      "No rinsing possible — extraction by blotting is everything. Work from the stain's edge inward, never soak the backing, and test colorfastness in a hidden corner first.",
  },
];

export function getFabric(slug: string): Fabric | undefined {
  return fabrics.find((f) => f.slug === slug);
}