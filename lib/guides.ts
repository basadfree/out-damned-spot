export interface GuideSection {
  heading: string;
  paragraphs?: string[];
  list?: string[];
}

export interface Guide {
  slug: string;
  title: string;
  description: string;
  readTime: string;
  updated: string;
  pillar?: boolean;
  sections: GuideSection[];
}

export const guides: Guide[] = [
  {
    slug: "stain-first-aid",
    title: "Stain First Aid: The First Five Minutes",
    description:
      "What you do in the first five minutes decides whether a stain leaves quietly or moves in forever. The universal protocol that works before you even know the stain type.",
    readTime: "6 min",
    updated: "2026-08-21",
    pillar: true,
    sections: [
      {
        heading: "The one rule that outranks all others",
        paragraphs: [
          "Cold water first. Always. Before vinegar, before soap, before anything you read on a bottle. Heat is the only common mistake that converts a removable stain into permanent chemistry — it cooks proteins like blood and egg, darkens tannins like coffee and wine, and drives oils deeper into synthetic fibers.",
          "If you remember nothing else from this site: cold water, from the back of the fabric, pushing the stain out the way it came in. Everything else is refinement.",
        ],
      },
      {
        heading: "Minute by minute",
        list: [
          "0–1 min: Blot with a dry white cloth. Blotting lifts; rubbing grinds. Work from the outside edge inward so the stain doesn't spread.",
          "1–3 min: Flush cool water through the back of the fabric. The stain should be traveling out, not deeper in.",
          "3–5 min: Apply the right treatment for the stain family — dish soap for oil, enzyme detergent for protein, white vinegar for tannin and dye.",
          "5 min+: Rinse, inspect against light, and repeat once if needed. Only then wash — and air-dry until you've confirmed victory.",
        ],
      },
      {
        heading: "The dryer is the point of no return",
        paragraphs: [
          "A stain that survives the wash but goes through the dryer is usually permanent. Heat oxidizes and bonds what water loosened. Air-dry every stained garment until the spot is verifiably gone — hold it against daylight, not just room light.",
          "This single habit separates people who rescue clothes from people who buy new ones.",
        ],
      },
      {
        heading: "Build a five-minute kit",
        list: [
          "A stack of clean white cloths (colored cloths can transfer dye)",
          "Dish soap — the unsung hero of oil-based stains",
          "White vinegar — tannins, dyes, odors, mineral build-up",
          "Enzyme detergent — protein stains: blood, dairy, egg, sweat",
          "Oxygen bleach — dye stains on whites and colorfast fabrics",
          "An old toothbrush — gentle agitation without abrasion",
        ],
      },
    ],
  },
  {
    slug: "water-temperature-guide",
    title: "Cold, Warm, or Hot: Water Temperature for Every Stain",
    description:
      "Which temperature removes which stain — and which temperature permanently sets it. A chemistry-first guide to the dial most people never think about.",
    readTime: "5 min",
    updated: "2026-08-21",
    sections: [
      {
        heading: "Why temperature matters at all",
        paragraphs: [
          "Temperature changes chemistry speed. Cold keeps proteins stable and pigments loose. Warm melts fats so soap can carry them away. Hot denatures proteins and sets dyes — sometimes permanently within seconds.",
          "Choosing wrong doesn't just fail to remove the stain; it actively makes it worse. That's why this decision comes before any product choice.",
        ],
      },
      {
        heading: "Cold water: protein and unknown stains",
        list: [
          "Blood, egg, dairy, baby formula — heat coagulates these into permanence",
          "Any stain you haven't identified yet — cold is always safe",
          "Wool and silk — hot water felts wool and dulls silk",
          "Fresh wine, juice, and berry stains — keep pigment mobile while you blot",
        ],
      },
      {
        heading: "Warm water: everyday washing and light grease",
        list: [
          "General laundry after pre-treatment is done",
          "Cooking oils and salad dressings — warm enough to soften fat, cool enough to be safe on synthetics",
          "Sweat and deodorant build-up after an enzyme soak",
        ],
      },
      {
        heading: "Hot water: sturdy whites and cured grease only",
        list: [
          "White cotton towels, bedsheets, and rags",
          "Set-in cooking grease on cotton after degreaser pre-treatment",
          "Sanitizing loads — but never on protein stains, elastic, or wool",
        ],
      },
      {
        heading: "The quick reference",
        paragraphs: [
          "Protein = cold. Oil = warm. Unknown = cold. Sturdy white cotton with greasy build-up = hot. When two rules conflict, choose the colder option and extend the soak instead.",
        ],
      },
    ],
  },
  {
    slug: "bleach-guide",
    title: "Oxygen Bleach vs Chlorine Bleach: When Each One Helps",
    description:
      "Bleach fixes some stains and ruins others — and using chlorine on rust actually darkens the stain. The honest guide to when bleach is the tool and when it's the mistake.",
    readTime: "5 min",
    updated: "2026-08-21",
    sections: [
      {
        heading: "Two bleaches, opposite personalities",
        paragraphs: [
          "Oxygen bleach (sodium percarbonate) releases hydrogen peroxide in water — it oxidizes stains gently and is safe for most colorfast fabrics and finishes. Chlorine bleach (sodium hypochlorite) is a far more aggressive oxidizer: brilliant on white cotton, destructive on protein fibers, spandex, and many dyes.",
          "For stain removal specifically, oxygen bleach wins almost every matchup. Chlorine's real jobs are disinfecting and whitening durable whites.",
        ],
      },
      {
        heading: "Never mix, never misuse",
        list: [
          "Never use chlorine bleach on silk, wool, leather, or spandex — it dissolves or yellows them",
          "Never use chlorine bleach on rust — iron reacts with it and the stain turns darker",
          "Never mix bleach with vinegar or ammonia — both combinations release toxic gas",
          "Always dissolve oxygen bleach fully in warm water before adding garments",
        ],
      },
      {
        heading: "How to soak with oxygen bleach",
        list: [
          "Dissolve a scoop in warm water (per package directions)",
          "Submerge the garment fully; soak 1–6 hours depending on stubbornness",
          "Check hourly for colorfastness on colored items",
          "Wash normally afterward — the soak is pre-treatment, not a substitute",
        ],
      },
      {
        heading: "When bleach isn't the answer at all",
        paragraphs: [
          "Turmeric, mustard, and saffron shrug off both bleaches — their pigments resist oxidation. Oil-based stains need surfactants, not oxidizers. And scorch marks are burned fiber itself: no chemical reverses carbonized cellulose.",
          "Match the tool to the chemistry, or accept that patience and repetition beat brute force.",
        ],
      },
    ],
  },
  {
    slug: "fabric-care-basics",
    title: "Know Your Fabric: Why the Same Stain Needs Different Rescues",
    description:
      "Cotton forgives, silk remembers, wool shrinks. How fiber type changes every decision in a stain rescue — and how to identify what you're holding.",
    readTime: "7 min",
    updated: "2026-08-21",
    pillar: true,
    sections: [
      {
        heading: "Fibers are either plant, protein, or plastic",
        paragraphs: [
          "Cotton and linen are cellulose — tough, absorbent, forgiving of heat and most chemicals. Silk and wool are protein — chemically similar to your hair, damaged by the same things: alkalis, chlorine, heat, and aggressive enzymes. Polyester and nylon are plastics — they melt under high heat and hold oily stains with remarkable grip.",
          "Every stain protocol on this site assumes you know which family you're treating. The care label tells you; the burn test tells strangers at estate sales.",
        ],
      },
      {
        heading: "Reading the care label hieroglyphs",
        list: [
          "Washtub icon: washing allowed. Bars underneath = gentle cycle. Hand in tub = hand wash only. X = don't wash",
          "Triangle: bleach allowed. Diagonal lines = only oxygen bleach. Solid X = never bleach",
          "Square: drying. Circle inside = tumble dry. Dots = heat level. Horizontal line = dry flat",
          "Iron: dots match temperature — one dot low (synthetics), three dots high (cotton/linen)",
        ],
      },
      {
        heading: "The fabric-specific adjustments that matter",
        list: [
          "Cotton: full protocol allowed; main risk is drying before the stain is gone",
          "Synthetics: moderate heat only; oily stains grip harder — expect longer dwells",
          "Silk: cool water, no bleach, blot only; dry cleaner for anything set-in",
          "Wool: cool water, minimal agitation, dry flat; avoid long enzyme soaks",
          "Carpet/upholstery: no rinsing possible — extraction by blotting is everything",
        ],
      },
      {
        heading: "When to stop and call a professional",
        paragraphs: [
          "Dry cleaners exist for a reason: solvent-based cleaning reaches stains water cannot, and they carry reducing agents for dye disasters. If a garment is expensive, irreplaceable, or made of silk/wool with a set-in stain, the professional fee is cheaper than replacement.",
          "Honest triage: value of garment × difficulty of stain × your confidence. Two out of three pointing at risk means take it in.",
        ],
      },
    ],
  },
  {
    slug: "laundry-mistakes",
    title: "Seven Laundry Mistakes That Turn Stains Permanent",
    description:
      "Most permanent stains aren't caused by the spill — they're caused by the response. The seven mistakes we see again and again, and what to do instead.",
    readTime: "5 min",
    updated: "2026-08-21",
    sections: [
      {
        heading: "1. Rubbing instead of blotting",
        paragraphs: [
          "Rubbing spreads pigment sideways into virgin fabric and abrades the surface weave. Blotting pulls liquid up into your cloth. Every professional protocol starts with blot because physics is on its side.",
        ],
      },
      {
        heading: "2. Hot water on a mystery stain",
        paragraphs: [
          "Heat sets proteins and darkens tannins. Until you know what spilled, cold water is the only defensible choice. Identification takes thirty seconds; heat damage takes zero.",
        ],
      },
      {
        heading: "3. The dryer before verification",
        paragraphs: [
          "The faint ghost that survives the wash becomes permanent in forty minutes of dryer heat. Hold wet fabric against daylight. If anything shows, treat again. Air-dry until certain.",
        ],
      },
      {
        heading: "4. Chlorine bleach as a default weapon",
        paragraphs: [
          "Chlorine yellows synthetics, dissolves protein fibers, eats spandex, and darkens rust. Oxygen bleach handles nearly every legitimate bleaching job with a fraction of the collateral damage.",
        ],
      },
      {
        heading: "5. Scrubbing delicate fabrics",
        paragraphs: [
          "Silk and fine cottons pill and distort under mechanical stress. Agitation should match fiber strength: soft brush for denim, fingertips for silk, nothing at all for velvet.",
        ],
      },
      {
        heading: "6. Letting stains wait",
        paragraphs: [
          "Every hour of drying time deepens bonding between pigment and fiber. A same-day treatment succeeds where a weekend-later version fails, often with identical products. Speed is a cleaning agent.",
        ],
      },
      {
        heading: "7. Trusting internet hacks blindly",
        paragraphs: [
          "Hairspray on ink worked in 1995 when formulas were alcohol-heavy; today's versions add conditioners that worsen the stain. Salt on wine mostly absorbs nothing and adds residue. Test hacks on hidden seams, and prefer chemistry over folklore.",
        ],
      },
    ],
  },
  {
    slug: "carpet-stain-guide",
    title: "Carpet Stains: Rescue Without Ruining the Pile",
    description:
      "No rinsing, no soaking, no scrubbing — carpet demands different physics than clothing. How to extract stains from pile fibers without spreading them into the backing.",
    readTime: "6 min",
    updated: "2026-08-21",
    sections: [
      {
        heading: "Clothing rules don't transfer",
        paragraphs: [
          "On fabric, you flush stains through with water. Carpet has nowhere for that water to go — it drains into backing and padding, carrying the stain with it and inviting mildew. Carpet rescue is extraction: pull liquid up, never push it down.",
        ],
      },
      {
        heading: "The universal carpet protocol",
        list: [
          "Blot solids and liquids immediately with dry white cloths, rotating to clean areas",
          "Work from the stain's edge toward center to contain spread",
          "Apply cleaning solution to the CLOTH, not the carpet — you control the dose",
          "Blot, never scrub; pile fibers fuzz permanently under abrasion",
          "Finish with a water-dampened cloth to rinse residue, then dry weight (paper towels under a heavy book)",
        ],
      },
      {
        heading: "Solution recipes by stain family",
        list: [
          "Tannin (wine, coffee, juice): 1 part white vinegar to 3 parts cool water",
          "Grease (food, oil): a drop of dish soap in warm water, applied via cloth",
          "Protein (blood, egg): cold water plus enzyme cleaner, blotted gently",
          "Odor (pets): enzymatic cleaner per label, then blot-dry thoroughly",
        ],
      },
      {
        heading: "Test colorfastness first",
        paragraphs: [
          "Every carpet solution gets tested in a hidden corner — inside a closet, behind furniture. Wait ten minutes and blot with a white cloth. Any dye transfer means stop and call a professional carpet cleaner.",
        ],
      },
    ],
  },
  {
    slug: "white-clothes-guide",
    title: "Keeping Whites White: Prevention, Rescue, and Honest Limits",
    description:
      "Whites show everything and forgive little. The complete system: separation logic, brightening that works, and why some yellowing is chemistry you can't wash out.",
    readTime: "6 min",
    updated: "2026-08-21",
    sections: [
      {
        heading: "Separation is still the law",
        paragraphs: [
          "One red sock can tint a whole load, and dark fabrics shed dye continuously in warm water. Whites get washed with whites — light colors at most. This single habit prevents the majority of white-clothing tragedies.",
        ],
      },
      {
        heading: "Why whites gray and yellow",
        paragraphs: [
          "Graying comes from soil redeposition: dirt suspended in wash water settles back onto fabric when the detergent is overloaded or the load is too big. Yellowing comes from sebum body oils, residue build-up, and — on stored cotton — oxidation of unfinished fibers.",
          "Both are fixable early and stubborn late. Prevention beats rescue here more than anywhere else in laundry.",
        ],
      },
      {
        heading: "The brightening toolkit",
        list: [
          "Oxygen bleach soaks — the workhorse for overall brightness",
          "Sunlight — genuine UV bleaching, free and fabric-safe for cotton",
          "Bluing agents — optical brighteners that counteract yellow with blue",
          "Hot washes for sturdy white cotton only — never for blends or elastic",
        ],
      },
      {
        heading: "Armpit and collar yellowing",
        paragraphs: [
          "The yellow under arms is oxidized sebum-salt-deodorant complex, not dirt. Enzyme pre-soaks break the protein; oxygen bleach soaks fade the oxidation; weekly treatment prevents build-up. Old, baked-in yellow may lighten but rarely vanishes — treat shirts before storage, not after years.",
        ],
      },
      {
        heading: "Honest limits",
        paragraphs: [
          "Some yellowing is permanent: scorch marks are burned cellulose, old elastane yellows from UV and ozone regardless of care, and vintage cotton may have oxidized beyond recovery. Knowing when something is done saves hours of futile soaking.",
        ],
      },
    ],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}