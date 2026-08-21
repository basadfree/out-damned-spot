import type { Stain, StainCategory } from "@/lib/stains";
import { extraStains } from "@/lib/stains-extra";
import { moreStains } from "@/lib/stains-more";

export type Seed = Omit<Stain, "tools" | "fresh" | "setin" | "related"> & {
  tools?: string[];
  fresh?: Stain["fresh"];
  setin?: Stain["setin"];
  related?: string[];
};

let idCounter = 0;

function finalize(
  s: Seed,
  defaults: {
    tools: string[];
    fresh: Stain["fresh"];
    setin: Stain["setin"];
  }
): Stain {
  idCounter += 1;
  return {
    slug: s.slug,
    name: s.name,
    alsoKnown: s.alsoKnown,
    category: s.category,
    difficulty: s.difficulty,
    temperature: s.temperature,
    verdict: s.verdict,
    science: s.science,
    warn: s.warn,
    fallback: s.fallback,
    oxygen: s.oxygen,
    tools: s.tools ?? defaults.tools,
    fresh: s.fresh ?? defaults.fresh,
    setin: s.setin ?? defaults.setin,
    related: s.related ?? [],
  };
}

const F = {
  wineFresh: [
    { time: "0–1 min", action: "Blot with a dry white cloth — no rubbing, pressing only." },
    { time: "1–2 min", action: "Pour cool water through the back of the fabric to flush pigment out." },
    { time: "2–5 min", action: "Dab with a 1:3 white vinegar–water mix, then blot." },
  ] as Stain["fresh"],
  wineSetin: [
    { time: "15 min", action: "Soak in cool water with a few drops of dish soap." },
    { time: "15 min", action: "Work a paste of baking soda and water into the mark with a soft toothbrush." },
    { time: "10 min", action: "Rinse, then treat with oxygen bleach if fabric allows." },
  ] as Stain["setin"],
  oilFresh: [
    { time: "0–2 min", action: "Lift excess with the edge of a spoon — never rub." },
    { time: "2–5 min", action: "Sprinkle cornstarch or baby powder thickly; leave 10 minutes." },
    { time: "5 min", action: "Brush off powder, then rub a drop of dish soap into the spot." },
  ] as Stain["fresh"],
  oilSetin: [
    { time: "30 min", action: "Lay face down on paper towel; pour dish soap over the spot, press." },
    { time: "10 min", action: "Scrub gently with an old toothbrush." },
    { time: "10 min", action: "Wash hot with a degreasing detergent; air-dry to check." },
  ] as Stain["setin"],
  proteinFresh: [
    { time: "0–2 min", action: "Scrape off any solid with a dull knife." },
    { time: "2–5 min", action: "Soak in cool water — hot water will set the protein." },
    { time: "5 min", action: "Pre-treat with enzyme-based detergent or diluted ammonia." },
  ] as Stain["fresh"],
  proteinSetin: [
    { time: "30 min", action: "Soak in cool water with enzyme detergent." },
    { time: "10 min", action: "Work a paste of enzyme detergent and water into the mark." },
    { time: "10 min", action: "Wash warm (never hot) and air-dry to verify." },
  ] as Stain["setin"],
  tanninFresh: [
    { time: "0–1 min", action: "Blot the liquid with a dry cloth." },
    { time: "1–3 min", action: "Flush cool water through from the back." },
    { time: "3–5 min", action: "Dab with white vinegar solution; rinse." },
  ] as Stain["fresh"],
  tanninSetin: [
    { time: "15 min", action: "Soak in cool water with oxygen bleach." },
    { time: "15 min", action: "Treat with 1:1 glycerin–water; let sit, then rinse." },
    { time: "10 min", action: "Wash warm with detergent; check before drying." },
  ] as Stain["setin"],
  dyeFresh: [
    { time: "0–1 min", action: "Blot immediately — dye spreads fast on dry fiber." },
    { time: "1–5 min", action: "Hold under cold running water from the back." },
    { time: "5 min", action: "Pre-treat with a stain stick or oxygen bleach gel." },
  ] as Stain["fresh"],
  dyeSetin: [
    { time: "15 min", action: "Soak in warm oxygen-bleach solution (fabric permitting)." },
    { time: "10 min", action: "Work alcohol or hairspray into the spot with a cotton ball." },
    { time: "10 min", action: "Wash with a color-safe bleach; air-dry to verify." },
  ] as Stain["setin"],
  baseTools: ["Clean white cloth", "Cool water", "Dish soap", "White vinegar"],
  washTools: ["Clean cloth", "Enzyme detergent", "Cool water", "Soft brush"],
};

const S: Seed[] = [
  // ───────────────────────── FOOD & DRINK ─────────────────────────
  {
    slug: "red-wine",
    name: "Red Wine",
    alsoKnown: "wine, merlot, cabernet, sangria",
    category: "Food & Drink",
    difficulty: 2,
    temperature: "Cool → warm (never hot)",
    verdict:
      "Yes, red wine comes out. Within five minutes, blot dry, then flush the back of the fabric with cool water and dab with white vinegar. Once set, soak with oxygen bleach and work a baking-soda paste in. Skip hot water and heat until the stain is gone.",
    science:
      "Red wine stains because anthocyanin pigments bind to cotton and wool fibers like a dye. Heat cooks those bonds into place, which is why hot water or a hot dryer is the one move that guarantees a permanent souvenir.",
    warn: "Never pour salt on wine the way old advice claims — the myth works worse than plain blotting and leaves salt residue.",
    fallback:
      "Persistent mark: make a 1:1 oxygen-bleach gel and water paste, leave 30 minutes in indirect light, then wash. On carpet, same gel with a spoon, blot only.",
    tools: ["White cloths", "Cool water", "White vinegar", "Baking soda", "Oxygen bleach"],
    fresh: F.wineFresh,
    setin: F.wineSetin,
    related: ["cranberry-juice", "grape-juice", "pomegranate"],
    oxygen: true,
  },
  {
    slug: "white-wine",
    name: "White Wine",
    alsoKnown: "chardonnay, sauvignon blanc",
    category: "Food & Drink",
    difficulty: 1,
    temperature: "Cool",
    verdict:
      "White wine barely stains on its own — the danger is what you mixed with it. Blot, rinse with cool water, and treat the mixer (soda, juice) separately. If the spot darkened after drying, it was never wine.",
    science:
      "White wine has almost no pigment. When a spot shows up, you are almost always seeing sugar residue plus whatever you were drinking — juice, syrup, or the tannins from the bar.",
    warn: "Don't soak a white-wine spot in hot water expecting action. The residue is sugar, not dye; warm water plus detergent is enough.",
    fallback:
      "If the ring persists, dab with 1:2 vinegar–water and wash as usual. Rings come from dried sugar — moisture alone dissolves them.",
    tools: ["White cloth", "Cool water", "Dish soap"],
    fresh: [
      { time: "0–1 min", action: "Blot with a dry cloth." },
      { time: "1–2 min", action: "Rinse the spot with cool water from the back." },
      { time: "2–3 min", action: "Dab with a little dish soap; rinse well." },
    ],
    setin: [
      { time: "10 min", action: "Soak in cool water with detergent." },
      { time: "5 min", action: "Rinse, check for the mixer's color, treat that instead." },
    ],
    related: ["red-wine", "orange-juice"],
    oxygen: false,
  },
  {
    slug: "coffee",
    name: "Coffee",
    alsoKnown: "espresso, latte, cappuccino, americano",
    category: "Food & Drink",
    difficulty: 2,
    temperature: "Cool → warm",
    verdict:
      "Black coffee is a tannin-and-roast-oil stain. Blot, then run cool water through the back. Treat the oil with dish soap and the tannin with vinegar. Once dried, oxygen bleach or glycerin lifts it. Hot water darkens it, so start cool.",
    science:
      "Coffee carries two offenders: roasted oils that grip fabric, and tannins that oxidize darker as they age. That is why a fresh spill looks lighter than the brown ring you find a day later.",
    warn: "Coffee with milk added is a protein-plus-tannin combo — treat the milk part with enzyme detergent, not just vinegar.",
    fallback:
      "Dried ring: soak in cool water with glycerin for 30 minutes, then wash. The tannin ring dissolves where heat never touched it.",
    tools: ["White cloth", "Cool water", "Dish soap", "White vinegar", "Glycerin"],
    fresh: F.tanninFresh,
    setin: F.tanninSetin,
    related: ["espresso", "tea", "coffee-with-milk"],
    oxygen: true,
  },
  {
    slug: "tea",
    name: "Tea",
    alsoKnown: "black tea, green tea, chai",
    category: "Food & Drink",
    difficulty: 2,
    temperature: "Cool → warm",
    verdict:
      "Tea is pure tannin. Blot, rinse from the back with cool water, dab with white vinegar, and wash. Set-in tea responds to oxygen bleach and, on stubborn rings, glycerin. The tannin fades only if heat stays away until the mark lifts.",
    science:
      "Black tea's tannins are among the fastest-binding pigments on cotton. Green tea stains lighter but oxidizes into the same brown when exposed to heat or sunlight before washing.",
    warn: "Brewed-tea rings on mugs come off with salt and a damp cloth — but on fabric, salt is the wrong tool; use oxygen bleach.",
    fallback:
      "Soak the mark in 1:1 glycerin and water overnight, then launder. Tannin eventually releases into the glycerin.",
    tools: ["White cloth", "Cool water", "White vinegar", "Glycerin", "Oxygen bleach"],
    fresh: F.tanninFresh,
    setin: F.tanninSetin,
    related: ["coffee", "red-wine"],
    oxygen: true,
  },
  {
    slug: "grape-juice",
    name: "Grape Juice",
    alsoKnown: "concord, grape drink",
    category: "Food & Drink",
    difficulty: 2,
    temperature: "Cool → warm",
    verdict:
      "Concord grape juice is a purple dye factory. Act in seconds: blot, flush cool water through the back, dab vinegar, rinse. Set-in grape responds to oxygen bleach. The purple is a natural dye, so it behaves more like ink than juice.",
    science:
      "Grape skin holds anthocyanins that stain like commercial dye. The purple deepens as it dries, which tricks people into thinking it spread — it only concentrated.",
    warn: "Don't rub. Rubbing grinds the dye into the weave where no rinse will reach.",
    fallback:
      "Dried purple: soak in warm oxygen-bleach water for an hour, then treat with rubbing alcohol for any dye trace left in seams.",
    tools: ["White cloth", "Cool water", "White vinegar", "Oxygen bleach", "Rubbing alcohol"],
    fresh: F.dyeFresh,
    setin: F.dyeSetin,
    related: ["red-wine", "cranberry-juice", "blueberry"],
    oxygen: true,
  },
  {
    slug: "cranberry-juice",
    name: "Cranberry Juice",
    alsoKnown: "cranberry cocktail",
    category: "Food & Drink",
    difficulty: 2,
    temperature: "Cool → warm",
    verdict:
      "Cranberry juice stains bright red-pink from betalain pigments. Blot, flush with cool water, dab with vinegar, and rinse fast. Once dry, oxygen bleach lifts it. The red fades quickly — unlike wine, cranberry loses to a cool soak.",
    science:
      "Cranberry's red comes from pigments that are water-soluble and light-sensitive. That sensitivity is your ally: a good rinse removes most of it before it bonds.",
    warn: "Sugared 'cocktail' versions add a sticky residue — after the color is gone, wash normally so the sugar doesn't attract soil.",
    fallback:
      "A pink trace after washing: re-soak in cool oxygen-bleach water and leave in daylight, not the dryer.",
    tools: ["White cloth", "Cool water", "White vinegar", "Oxygen bleach"],
    fresh: F.dyeFresh,
    setin: F.dyeSetin,
    related: ["red-wine", "pomegranate", "beet"],
    oxygen: true,
  },
  {
    slug: "tomato-sauce",
    name: "Tomato Sauce",
    alsoKnown: "pasta sauce, marinara, pizza sauce",
    category: "Food & Drink",
    difficulty: 2,
    temperature: "Cool → warm",
    verdict:
      "Tomato sauce is oil plus a red pigment. Scrape off the excess, then hit it two ways: dish soap for the oil, then cool-water rinse and a vinegar dab for the red. Dried sauce needs an enzyme soak. Heat sets the orange-red, so keep it cool.",
    science:
      "The red in tomato is lycopene, an oil-soluble pigment. Oil carries it deep into the fiber — which is why water alone fails and dish soap works.",
    warn: "Dried tomato looks like a lost cause but is usually just oil-bonded. Enzyme detergent rehydrates and lifts both parts.",
    fallback:
      "Orange ghost after washing: treat with oxygen bleach gel, leave 20 minutes, wash warm. Repeat once before giving up.",
    tools: ["Dull knife", "Dish soap", "Cool water", "White vinegar", "Oxygen bleach"],
    fresh: [
      { time: "0–1 min", action: "Scrape excess sauce with the back of a spoon." },
      { time: "1–3 min", action: "Rub a drop of dish soap into the spot." },
      { time: "3–5 min", action: "Rinse cool from the back; dab vinegar if red remains." },
    ],
    setin: [
      { time: "20 min", action: "Soak in cool water with enzyme detergent." },
      { time: "10 min", action: "Work oxygen-bleach gel into the mark." },
      { time: "10 min", action: "Wash warm; air-dry to check the red is gone." },
    ],
    related: ["ketchup", "bbq-sauce", "pasta-sauce"],
    oxygen: true,
  },
  {
    slug: "ketchup",
    name: "Ketchup",
    alsoKnown: "catsup",
    category: "Food & Drink",
    difficulty: 2,
    temperature: "Cool → warm",
    verdict:
      "Ketchup is tomato concentrate, vinegar, and sugar. Scrape, rinse cool, and treat with dish soap for the oil and vinegar for the red. The sugar dries sticky, so a normal wash after treatment is non-negotiable.",
    science:
      "Same lycopene as tomato, but sugar acts like glue, trapping pigment in the weave. Water alone lifts the color; detergent handles the sticky.",
    warn: "If the stain has a darker edge, that's dried sugar syrup — soak it, don't scrub it.",
    fallback:
      "Stubborn red: oxygen-bleach gel, 15 minutes, wash warm. Works on ketchup ghosts.",
    tools: ["Spoon", "Dish soap", "Cool water", "White vinegar", "Oxygen bleach"],
    fresh: [
      { time: "0–1 min", action: "Scrape off the excess with a spoon." },
      { time: "1–2 min", action: "Run cool water through the back of the spot." },
      { time: "2–4 min", action: "Rub in dish soap, then a vinegar dab; rinse." },
    ],
    setin: [
      { time: "15 min", action: "Soak in cool water with detergent." },
      { time: "10 min", action: "Work in oxygen-bleach gel." },
      { time: "10 min", action: "Wash warm and check before drying." },
    ],
    related: ["tomato-sauce", "bbq-sauce"],
    oxygen: true,
  },
  {
    slug: "bbq-sauce",
    name: "BBQ Sauce",
    alsoKnown: "barbecue sauce, rib sauce",
    category: "Food & Drink",
    difficulty: 2,
    temperature: "Cool → warm",
    verdict:
      "BBQ sauce is the triple threat: tomato red, sugar, and smoke oil. Scrape, soak in cool water with dish soap, then treat the red with oxygen bleach. The sugar needs a real wash; the oil needs degreaser.",
    science:
      "Smoke-flavored sauce carries caramelized sugars and smoke oils that grab fabric simultaneously. That's why it leaves a brown halo even when the red lifts.",
    warn: "The brown ring around a BBQ stain is caramelized sugar — soak it in warm water plus detergent, not alcohol.",
    fallback:
      "After washing, treat the halo with glycerin for 30 minutes, then re-wash.",
    tools: ["Spoon", "Dish soap", "Cool water", "Oxygen bleach", "Glycerin"],
    fresh: [
      { time: "0–1 min", action: "Scrape excess off with a spoon." },
      { time: "1–3 min", action: "Soak the spot in cool water with dish soap." },
      { time: "3–5 min", action: "Rinse; treat any red trace with oxygen-bleach gel." },
    ],
    setin: [
      { time: "20 min", action: "Soak in warm water with detergent." },
      { time: "10 min", action: "Work glycerin into the halo, let sit." },
      { time: "10 min", action: "Wash warm; air-dry to verify." },
    ],
    related: ["ketchup", "tomato-sauce"],
    oxygen: true,
  },
  {
    slug: "soy-sauce",
    name: "Soy Sauce",
    alsoKnown: "teriyaki, tamari",
    category: "Food & Drink",
    difficulty: 2,
    temperature: "Cool → warm",
    verdict:
      "Soy sauce is a fermented protein-and-tannin stain. Blot, flush cool water through, and use enzyme detergent — never hot water, which cooks the protein into the fiber. Dried soy responds to a long cool enzyme soak.",
    science:
      "Soy sauce's dark color comes from Maillard-reaction compounds bound to proteins. Heat accelerates that reaction on your shirt, converting a washable spill into a cooked-in one.",
    warn: "Teriyaki adds sugar and mirin — same protein treatment, plus a rinse for the sticky.",
    fallback:
      "Persistent tan mark: soak in enzyme detergent overnight in cool water, then wash warm. Patience, not scrubbing, removes protein.",
    tools: ["White cloth", "Cool water", "Enzyme detergent"],
    fresh: F.proteinFresh,
    setin: F.proteinSetin,
    related: ["coffee-with-milk", "curry"],
    oxygen: false,
  },
  {
    slug: "mustard",
    name: "Mustard",
    alsoKnown: "yellow mustard, dijon",
    category: "Food & Drink",
    difficulty: 3,
    temperature: "Cool → warm",
    verdict:
      "Mustard is one of the few stains that can defeat bleach: turmeric gives it a stubborn yellow that often survives laundering. Act fast — scrape, cool rinse, and treat with glycerin. Wash in the warmest water the fabric allows.",
    science:
      "Yellow mustard's color is turmeric's curcumin, an oil-soluble pigment that binds tightly and even resists chlorine bleach. Glycerin and warm washes are the realistic weapon.",
    warn: "If you bleach a white shirt with mustard and the yellow remains, that's curcumin, not dirt — stop bleaching; try glycerin and sunlight.",
    fallback:
      "Dried yellow: soak in glycerin overnight, wash warm with a degreaser. Sunlight on a damp, soapy stain also fades curcumin.",
    tools: ["Spoon", "Cool water", "Glycerin", "Degreasing detergent"],
    fresh: [
      { time: "0–1 min", action: "Scrape excess mustard off." },
      { time: "1–3 min", action: "Rinse cool from the back." },
      { time: "3–5 min", action: "Work glycerin into the mark; let sit before washing." },
    ],
    setin: [
      { time: "30 min", action: "Soak in warm water with glycerin." },
      { time: "10 min", action: "Scrub gently with a soft brush." },
      { time: "10 min", action: "Wash warm with degreaser; air-dry in sun if possible." },
    ],
    related: ["curry", "turmeric"],
    oxygen: false,
  },
  {
    slug: "chocolate",
    name: "Chocolate",
    alsoKnown: "cocoa, brownie, hot chocolate",
    category: "Food & Drink",
    difficulty: 2,
    temperature: "Cool → warm",
    verdict:
      "Chocolate is cocoa butter (oil) plus tannin. Scrape, then treat the oil with dish soap before anything else. The brown that remains is tannin — vinegar or oxygen bleach. Wash warm, never hot.",
    science:
      "Cocoa butter melts below body temperature, which is why chocolate glides deep into fibers. Cold water hardens it and traps it; warm dish-soap water is the right temperature to release it.",
    warn: "Melted chocolate on wool or silk needs cold water only — warm water sets the oil in delicate fibers.",
    fallback:
      "A faint brown after washing: oxygen-bleach gel, 15 minutes, rewash. The tannin is the last layer to go.",
    tools: ["Dull knife", "Dish soap", "Cool water", "White vinegar", "Oxygen bleach"],
    fresh: [
      { time: "0–1 min", action: "Scrape off melted chocolate." },
      { time: "1–3 min", action: "Rub dish soap into the spot; let sit a minute." },
      { time: "3–5 min", action: "Rinse warm, then dab vinegar on any brown trace." },
    ],
    setin: [
      { time: "15 min", action: "Soak in warm water with dish soap." },
      { time: "10 min", action: "Work oxygen-bleach gel into the mark." },
      { time: "10 min", action: "Wash warm; check before drying." },
    ],
    related: ["hot-chocolate", "coffee"],
    oxygen: true,
  },
  {
    slug: "hot-chocolate",
    name: "Hot Chocolate",
    alsoKnown: "cocoa, drinking chocolate",
    category: "Food & Drink",
    difficulty: 2,
    temperature: "Cool → warm",
    verdict:
      "Hot chocolate is cocoa plus milk — oil, tannin, and protein in one spill. Scrape, then cool-soak with enzyme detergent to handle the milk before the cocoa. Follow with dish soap for the butter and vinegar for the brown.",
    science:
      "The milk proteins denature in heat and lock the cocoa tannin into the fiber together. A cool enzyme soak before any warm water keeps them separate and removable.",
    warn: "A marshmallow topping adds sugar; rinse well after treating so the sticky residue doesn't attract fresh dirt.",
    fallback:
      "After the milk is gone, treat remaining brown as plain chocolate with oxygen-bleach gel.",
    tools: ["Dull knife", "Enzyme detergent", "Dish soap", "White vinegar", "Oxygen bleach"],
    fresh: [
      { time: "0–1 min", action: "Scrape off excess." },
      { time: "1–3 min", action: "Soak in cool water with enzyme detergent." },
      { time: "3–5 min", action: "Rub in dish soap, then dab vinegar; rinse." },
    ],
    setin: [
      { time: "30 min", action: "Soak in cool water with enzyme detergent." },
      { time: "10 min", action: "Treat with oxygen-bleach gel." },
      { time: "10 min", action: "Wash warm; air-dry to verify." },
    ],
    related: ["chocolate", "coffee-with-milk"],
    oxygen: true,
  },
  {
    slug: "berry",
    name: "Berry (Blueberry)",
    alsoKnown: "blueberries, mixed berry",
    category: "Food & Drink",
    difficulty: 2,
    temperature: "Cool → warm",
    verdict:
      "Blueberry is a natural dye that sets in minutes. Blot, then hold the fabric under cold running water from the back. Dab with white vinegar, then wash with oxygen bleach. Never touch heat until the blue is fully gone.",
    science:
      "Blueberry pigment is anthocyanin that turns from blue to purple-red as it dries — the 'different stain' people report the next morning is the same one, oxidized.",
    warn: "Some berries leave a blue that looks gone in the wash and reappears when dry — check before drying, or the dryer will bake it back in.",
    fallback:
      "Reborn blue after drying: soak in oxygen bleach and lemon juice water, one hour, rewash. Don't dry until two washes show nothing.",
    tools: ["White cloth", "Cold water", "White vinegar", "Oxygen bleach"],
    fresh: F.dyeFresh,
    setin: F.dyeSetin,
    related: ["grape-juice", "strawberry", "raspberry"],
    oxygen: true,
  },
  {
    slug: "strawberry",
    name: "Strawberry",
    alsoKnown: "berries, fruit preserves",
    category: "Food & Drink",
    difficulty: 1,
    temperature: "Cool → warm",
    verdict:
      "Strawberry stains bright red but water-soluble. Blot, rinse cool, and treat with white vinegar or oxygen bleach. It usually lifts in one wash — the red berry pigments are fragile.",
    science:
      "Strawberries carry anthocyanins that are less stable than berry cousins, which is good news: they dissolve in cool water before bonding to fiber.",
    warn: "Jam or syrup versions add sugar — always wash after treating so the residue doesn't set other stains into the same spot.",
    fallback:
      "Pink trace after wash: oxygen-bleach gel, 10 minutes, rewash. Rarely needs more than two passes.",
    tools: ["White cloth", "Cool water", "White vinegar", "Oxygen bleach"],
    fresh: F.dyeFresh,
    setin: F.dyeSetin,
    related: ["berry", "raspberry", "jam"],
    oxygen: true,
  },
  {
    slug: "pomegranate",
    name: "Pomegranate",
    alsoKnown: "pomegranate juice",
    category: "Food & Drink",
    difficulty: 2,
    temperature: "Cool → warm",
    verdict:
      "Pomegranate is one of the most tenacious fruit stains — its deep red resists cool rinses. Blot, flush, then go straight to oxygen bleach. Set-in pomegranate needs repeated soaks; heat is strictly forbidden.",
    science:
      "Pomegranate's red anthocyanins bond with exceptional strength, closer to a mordant dye than a juice. That's why 'rinse well' advice fails and oxygen bleach is the real answer.",
    warn: "The arils bounce when you cut the fruit — if one lands on light fabric, treat the fleck as a dye, not a juice.",
    fallback:
      "Persistent red: alternate oxygen-bleach soaks and rubbing-alcohol dabs, washing between. Three cycles usually wins.",
    tools: ["White cloth", "Cool water", "Oxygen bleach", "Rubbing alcohol"],
    fresh: F.dyeFresh,
    setin: F.dyeSetin,
    related: ["cranberry-juice", "red-wine", "beet"],
    oxygen: true,
  },
  {
    slug: "beet",
    name: "Beet",
    alsoKnown: "beetroot, borscht",
    category: "Food & Drink",
    difficulty: 2,
    temperature: "Cool → warm",
    verdict:
      "Beetroot bleeds a brilliant magenta from betalain pigments that are water-soluble but quick to dry in. Blot, flush cold water, and treat with vinegar or oxygen bleach. Borscht adds a grease layer — dish soap first.",
    science:
      "Beets use betalains, a pigment family unrelated to most berry color. They're vivid but water-soluble when fresh; drying turns them into a stubborn dye-like film.",
    warn: "Beet juice on white cotton can look permanently pink after one wash — it usually isn't; oxygen bleach and patience recover it.",
    fallback:
      "Magenta ghost: soak in oxygen bleach with a splash of white vinegar, an hour, rewash. Repeat; heat is the only true enemy.",
    tools: ["White cloth", "Cold water", "White vinegar", "Oxygen bleach", "Dish soap"],
    fresh: [
      { time: "0–1 min", action: "Blot the magenta juice." },
      { time: "1–3 min", action: "Flush cold water through the back." },
      { time: "3–5 min", action: "Dab with white vinegar; rinse; wash." },
    ],
    setin: [
      { time: "30 min", action: "Soak in cold oxygen-bleach water." },
      { time: "15 min", action: "Dab vinegar on any residue; let sit." },
      { time: "10 min", action: "Wash cool; air-dry to verify." },
    ],
    related: ["cranberry-juice", "pomegranate", "raspberry"],
    oxygen: true,
  },
  {
    slug: "orange-juice",
    name: "Orange Juice",
    alsoKnown: "citrus, OJ, orange soda",
    category: "Food & Drink",
    difficulty: 1,
    temperature: "Cool",
    verdict:
      "Orange juice stains mostly through sugar and pulp, not pigment. Blot, rinse cool, and wash normally. The pale orange is easily lifted; the risk is heat caramelizing the sugar into a brown spot.",
    science:
      "Citrus juice holds carotenoid color that's delicate and water-soluble. The brown people blame on OJ is usually caramelized sugar from the dryer, not the juice itself.",
    warn: "Orange soda leaves the same brown — treat the sugar with a warm detergent soak, not bleach.",
    fallback:
      "Brown sugar-spot after drying: soak in warm water with detergent, then wash. It dissolves; it just needs moisture.",
    tools: ["White cloth", "Cool water", "Dish soap"],
    fresh: [
      { time: "0–1 min", action: "Blot the juice." },
      { time: "1–2 min", action: "Rinse cool from the back." },
      { time: "2–3 min", action: "Wash normally with detergent." },
    ],
    setin: [
      { time: "10 min", action: "Soak in warm water with detergent." },
      { time: "5 min", action: "Rinse and check — sugar residue dissolves." },
    ],
    related: ["lemon-juice", "carrot-juice"],
    oxygen: false,
  },
  {
    slug: "lemon-juice",
    name: "Lemon Juice",
    alsoKnown: "citrus, lime juice",
    category: "Food & Drink",
    difficulty: 1,
    temperature: "Cool",
    verdict:
      "Lemon juice rarely stains on its own — but it can bleach color out of fabric under sunlight. Rinse the spot with cool water and wash; if the fabric lightened, that's sun-bleaching, not a stain, and it's irreversible.",
    science:
      "Citric acid photosensitizes fabric dyes. Wet fabric plus lemon plus sun strips dye molecules — the classic 'I sat on a lemon' light spot.",
    warn: "Lemon juice on colored fabric: rinse immediately and keep it out of sunlight until washed.",
    fallback:
      "A light spot from sun-bleaching can't be re-dyed at home. Matching fabric markers are the honest repair.",
    tools: ["Cool water", "White cloth"],
    fresh: [
      { time: "0–1 min", action: "Rinse the spot with cool water." },
      { time: "1–2 min", action: "Wash normally; keep away from sun until dry." },
    ],
    setin: [
      { time: "5 min", action: "Wash normally with detergent." },
    ],
    related: ["orange-juice"],
    oxygen: false,
  },
  {
    slug: "coffee-with-milk",
    name: "Coffee with Milk",
    alsoKnown: "latte, cappuccino, milky coffee",
    category: "Food & Drink",
    difficulty: 2,
    temperature: "Cool",
    verdict:
      "Milky coffee is the two-part problem: tannin from the coffee, protein from the milk. Enzyme detergent in cool water first, then vinegar or oxygen bleach for the coffee part. Hot water sets the milk protein, so everything stays cool.",
    science:
      "Heat-denatured milk protein entangles with coffee tannin, forming a compound stain that resists any single treatment. Separate them: enzyme for protein, bleach for tannin.",
    warn: "If you already dried the shirt, the protein is set — but a long cool enzyme soak can still win within a few hours.",
    fallback:
      "Soak overnight in cool water with enzyme detergent, then treat any brown trace with oxygen-bleach gel.",
    tools: ["Enzyme detergent", "Cool water", "White vinegar", "Oxygen bleach"],
    fresh: F.proteinFresh,
    setin: [
      { time: "30 min", action: "Soak in cool water with enzyme detergent." },
      { time: "10 min", action: "Treat remaining brown with vinegar or oxygen bleach." },
      { time: "10 min", action: "Wash warm; air-dry to check." },
    ],
    related: ["coffee", "hot-chocolate", "soy-sauce"],
    oxygen: true,
  },
  {
    slug: "chocolate-ice-cream",
    name: "Chocolate Ice Cream",
    alsoKnown: "gelato, chocolate milkshake",
    category: "Food & Drink",
    difficulty: 2,
    temperature: "Cool → warm",
    verdict:
      "Chocolate ice cream is cocoa butter, milk protein, and sugar in one cold bomb. Let it warm, scrape, then cool-soak with enzyme detergent for the dairy before tackling the cocoa with dish soap and vinegar.",
    science:
      "The cold fat coats the fiber first; as it warms it carries protein and cocoa deep. Order of attack matters: fat first, protein second, tannin last.",
    warn: "Melting chocolate into fabric at room temperature — don't scrape with anything sharp; use the dull side of a knife.",
    fallback:
      "Persistent cocoa: oxygen-bleach gel after the dairy is gone, 15 minutes, rewash.",
    tools: ["Dull knife", "Enzyme detergent", "Dish soap", "White vinegar", "Oxygen bleach"],
    fresh: [
      { time: "0–1 min", action: "Scrape off melted ice cream." },
      { time: "1–3 min", action: "Rub dish soap into the cocoa butter." },
      { time: "3–5 min", action: "Soak cool with enzyme detergent; wash." },
    ],
    setin: [
      { time: "30 min", action: "Soak in cool water with enzyme detergent." },
      { time: "10 min", action: "Treat cocoa trace with oxygen-bleach gel." },
      { time: "10 min", action: "Wash warm; air-dry to verify." },
    ],
    related: ["chocolate", "coffee-with-milk"],
    oxygen: true,
  },
  {
    slug: "honey",
    name: "Honey",
    alsoKnown: "agave, maple, syrup",
    category: "Food & Drink",
    difficulty: 1,
    temperature: "Warm",
    verdict:
      "Honey is pure sugar — it dissolves completely in warm water. Rinse the spot under warm running water, then wash normally. If it dried, soak. The only way honey becomes permanent is heat caramelizing it brown.",
    science:
      "Sugars are fully water-soluble. A honey stain is nothing but a sticky residue trapping dust — once rinsed, the visible mark is usually gone.",
    warn: "Maple syrup and agave behave identically, but darker grades carry more pigment — same warm-soak treatment.",
    fallback:
      "Caramelized brown from the dryer: soak in warm water with detergent overnight; sugar rehydrates and releases.",
    tools: ["Warm water", "Dish soap"],
    fresh: [
      { time: "0–1 min", action: "Run warm water through the spot." },
      { time: "1–2 min", action: "Rub in a drop of dish soap; rinse." },
      { time: "2–3 min", action: "Wash normally." },
    ],
    setin: [
      { time: "30 min", action: "Soak in warm water with detergent." },
      { time: "10 min", action: "Wash warm; the residue dissolves." },
    ],
    related: ["jam", "orange-juice"],
    oxygen: false,
  },
  {
    slug: "jam",
    name: "Jam / Jelly",
    alsoKnown: "preserves, marmalade, fruit spread",
    category: "Food & Drink",
    difficulty: 2,
    temperature: "Cool → warm",
    verdict:
      "Jam is fruit dye plus a sugar glue. Scrape, rinse cool to remove the sugar glue, then treat the fruit color with vinegar or oxygen bleach. The sugar must go first, or the dye re-bonds as it dries.",
    science:
      "Pectin and sugar form a film that seals fruit pigment onto fiber. Cool rinse breaks the film; only then does the color treatment reach the dye.",
    warn: "Marmalade's citrus oil adds a grease layer — a drop of dish soap handles it before the dye treatment.",
    fallback:
      "Color left after washing: oxygen-bleach gel, 15 minutes, rewash. Sugar-free jams stain less but still need the color step.",
    tools: ["Dull knife", "Cool water", "White vinegar", "Oxygen bleach", "Dish soap"],
    fresh: F.dyeFresh,
    setin: F.dyeSetin,
    related: ["strawberry", "berry", "honey"],
    oxygen: true,
  },
  {
    slug: "curry",
    name: "Curry",
    alsoKnown: "curry sauce, tikka masala, yellow curry",
    category: "Food & Drink",
    difficulty: 3,
    temperature: "Warm (fabric permitting)",
    verdict:
      "Curry is the hardest kitchen stain: turmeric's yellow, oil, and spices in one. Scrape, rinse cool, then soak in warm water with degreasing detergent. Glycerin lifts the turmeric; heat is required but must be controlled.",
    science:
      "Curcumin from turmeric is oil-soluble and heat-resistant, like mustard's yellow cousin. It survives bleach, so the realistic battle is glycerin, warm washes, and sunlight fading.",
    warn: "Do not bleach a curry stain expecting white — curcumin resists chlorine and bleach can lock it in on some fibers.",
    fallback:
      "After the oil is out, soak in glycerin overnight, wash warm, and dry in sunlight — UV fades curcumin effectively.",
    tools: ["Spoon", "Cool water", "Degreasing detergent", "Glycerin"],
    fresh: [
      { time: "0–1 min", action: "Scrape off excess curry." },
      { time: "1–3 min", action: "Rinse cool from the back." },
      { time: "3–5 min", action: "Rub in degreasing detergent; let sit before washing warm." },
    ],
    setin: [
      { time: "30 min", action: "Soak in warm water with degreaser." },
      { time: "10 min", action: "Work glycerin into remaining yellow." },
      { time: "10 min", action: "Wash warm; sun-dry to fade residue." },
    ],
    related: ["mustard", "turmeric", "bbq-sauce"],
    oxygen: false,
  },
  {
    slug: "turmeric",
    name: "Turmeric",
    alsoKnown: "curcumin, yellow spice",
    category: "Food & Drink",
    difficulty: 3,
    temperature: "Warm",
    verdict:
      "Turmeric's yellow is notoriously permanent — even bleach often fails. Act with glycerin and a warm wash; soak overnight if needed. Sunlight on a damp, soapy spot fades what chemicals can't.",
    science:
      "Curcumin binds to protein fibers and resists oxidation. It's the same pigment that makes Indian cooking stains legendary — and why laundry services charge extra for it.",
    warn: "Never rub turmeric dry — it grinds into the weave. Always work it wet.",
    fallback:
      "Stubborn yellow after two washes: glycerin soak overnight, wash, then hang in direct sun while damp. Repeat the sun step; it genuinely works.",
    tools: ["Glycerin", "Warm water", "Degreasing detergent"],
    fresh: [
      { time: "0–1 min", action: "Blot up the paste, don't rub." },
      { time: "1–3 min", action: "Rinse warm from the back." },
      { time: "3–5 min", action: "Work in glycerin; wash warm." },
    ],
    setin: [
      { time: "60 min", action: "Soak in warm glycerin-water." },
      { time: "10 min", action: "Wash warm with degreaser." },
      { time: "0 min", action: "Sun-dry damp; repeat if needed." },
    ],
    related: ["mustard", "curry"],
    oxygen: false,
  },
  {
    slug: "avocado",
    name: "Avocado",
    alsoKnown: "guacamole, avocado toast",
    category: "Food & Drink",
    difficulty: 2,
    temperature: "Cool → warm",
    verdict:
      "Avocado stains green-black through natural oil that oxidizes darker with time. Scrape, treat the oil with dish soap, then wash warm. The darkening green is oxidation, not a second stain — act before it dries.",
    science:
      "Avocado oil oxidizes on fabric just like in the bowl — the green darkens as polyphenols react with air. A quick dish-soap treatment stops the reaction in its tracks.",
    warn: "Guacamole adds lime and onion — the acidic part can lighten colored fabric; rinse promptly.",
    fallback:
      "Set-in dark spot: dish-soap paste, leave 20 minutes, wash warm. Oxidation marks rarely need bleach.",
    tools: ["Dull knife", "Dish soap", "Cool water", "Warm water"],
    fresh: [
      { time: "0–1 min", action: "Scrape off the mashed avocado." },
      { time: "1–3 min", action: "Rub dish soap into the oil spot." },
      { time: "3–5 min", action: "Wash warm; check before drying." },
    ],
    setin: [
      { time: "20 min", action: "Work dish-soap paste into the mark." },
      { time: "10 min", action: "Scrub gently with a soft brush." },
      { time: "10 min", action: "Wash warm; air-dry to verify." },
    ],
    related: ["olive-oil", "vegetable-oil"],
    oxygen: false,
  },
  {
    slug: "pasta-sauce",
    name: "Pasta Sauce",
    alsoKnown: "marinara, arrabbiata, bolognese",
    category: "Food & Drink",
    difficulty: 2,
    temperature: "Cool → warm",
    verdict:
      "Marinara is tomato plus olive oil plus garlic — scrape, then dish soap for the oil before treating the red. Rinse cool, dab vinegar, wash. The bolognese version adds meat protein: enzyme soak first.",
    science:
      "Meat sauces layer protein under the lycopene red. Treating only the tomato leaves a cooked-in protein ghost that reappears after drying.",
    warn: "Arrabbiata's chili adds capsaicin oil — dish soap handles it, but don't touch your eyes while treating.",
    fallback:
      "Orange-red ghost: oxygen-bleach gel 15 minutes, rewash. Meat residue: cool enzyme soak before the gel.",
    tools: ["Dull knife", "Dish soap", "Cool water", "White vinegar", "Enzyme detergent", "Oxygen bleach"],
    fresh: [
      { time: "0–1 min", action: "Scrape excess sauce." },
      { time: "1–3 min", action: "Rub dish soap into the spot." },
      { time: "3–5 min", action: "Rinse cool; dab vinegar on red; wash." },
    ],
    setin: [
      { time: "20 min", action: "Soak cool with enzyme detergent (if meat)." },
      { time: "10 min", action: "Work oxygen-bleach gel into the red." },
      { time: "10 min", action: "Wash warm; air-dry to verify." },
    ],
    related: ["tomato-sauce", "ketchup"],
    oxygen: true,
  },
  {
    slug: "gravy",
    name: "Gravy",
    alsoKnown: "brown gravy, jus",
    category: "Food & Drink",
    difficulty: 2,
    temperature: "Cool → warm",
    verdict:
      "Gravy is meat fat, browned proteins, and starch. Scrape, then cool-soak with enzyme detergent before anything warm. Dish soap lifts the fat; a warm wash finishes it. Hot water sets the protein, so patience wins.",
    science:
      "Brown gravy's color is caramelized meat juice — protein-rich and fat-bound. Enzymes digest the protein; dish soap handles the fat. Two different tools for one stain.",
    warn: "Jus stains lighter but same treatment. If the gravy had flour, the starch needs a warm rinse after the enzyme soak.",
    fallback:
      "Residual tan: enzyme soak overnight, then oxygen-bleach gel on any remaining mark.",
    tools: ["Dull knife", "Enzyme detergent", "Dish soap", "Cool water"],
    fresh: [
      { time: "0–1 min", action: "Scrape off excess gravy." },
      { time: "1–3 min", action: "Rub dish soap into the fat." },
      { time: "3–5 min", action: "Soak cool with enzyme detergent; wash." },
    ],
    setin: [
      { time: "30 min", action: "Soak in cool enzyme-water." },
      { time: "10 min", action: "Scrub gently; work in dish soap." },
      { time: "10 min", action: "Wash warm; air-dry to verify." },
    ],
    related: ["tomato-sauce", "coffee-with-milk"],
    oxygen: false,
  },
  {
    slug: "egg-yolk",
    name: "Egg Yolk",
    alsoKnown: "egg, breakfast egg",
    category: "Food & Drink",
    difficulty: 2,
    temperature: "Cool only",
    verdict:
      "Egg is pure protein — hot water cooks it into the fiber permanently. Scrape, then soak in cool water with enzyme detergent. Never warm, never hot, until the mark is completely gone.",
    science:
      "Egg proteins denature and coagulate above about 65°C, turning a washable stain into a baked-on one. The yolk's fat needs dish soap too, but cold first.",
    warn: "The hardest egg stain is on silk or wool — cool enzyme soak only, and test on a hidden seam.",
    fallback:
      "Cooked-in egg: soak in cool enzyme water overnight, then a gentle cool wash. The protein rehydrates slowly.",
    tools: ["Dull knife", "Enzyme detergent", "Cool water", "Dish soap"],
    fresh: [
      { time: "0–1 min", action: "Scrape off the egg with a dull knife." },
      { time: "1–3 min", action: "Soak in cool water with enzyme detergent." },
      { time: "3–5 min", action: "Rub dish soap into any yolk fat; rinse cool." },
    ],
    setin: [
      { time: "60 min", action: "Soak in cool enzyme-water." },
      { time: "10 min", action: "Wash cool with enzyme detergent." },
    ],
    related: ["coffee-with-milk", "gravy"],
    oxygen: false,
  },
  {
    slug: "baby-food",
    name: "Baby Food",
    alsoKnown: "formula, baby puree, strained carrots",
    category: "Food & Drink",
    difficulty: 2,
    temperature: "Cool → warm",
    verdict:
      "Baby food is a multi-ingredient mess: carrots (pigment), banana (starch), formula (protein). Scrape, then cool-soak with enzyme detergent. Follow with dish soap for fats, then a warm wash.",
    science:
      "Purees combine proteins, starches, and carotenoid pigments that each need a different solvent. The cool enzyme soak handles protein while pigment stays loose.",
    warn: "Sweet potato and carrot purees are the staining champs — treat immediately or the carotenoids set like dye.",
    fallback:
      "Pigment trace after washing: oxygen-bleach gel, 15 minutes, rewash.",
    tools: ["Dull knife", "Enzyme detergent", "Dish soap", "Cool water", "Oxygen bleach"],
    fresh: [
      { time: "0–1 min", action: "Scrape off the puree." },
      { time: "1–3 min", action: "Soak cool with enzyme detergent." },
      { time: "3–5 min", action: "Rub dish soap in; rinse; wash warm." },
    ],
    setin: [
      { time: "30 min", action: "Soak in cool enzyme-water." },
      { time: "10 min", action: "Treat pigment with oxygen-bleach gel." },
      { time: "10 min", action: "Wash warm; air-dry to verify." },
    ],
    related: ["carrot-juice", "banana", "egg-yolk"],
    oxygen: true,
  },
  {
    slug: "carrot-juice",
    name: "Carrot Juice",
    alsoKnown: "carrot, pumpkin",
    category: "Food & Drink",
    difficulty: 2,
    temperature: "Cool → warm",
    verdict:
      "Carrot's orange comes from carotenoids that love oil. Rinse cool, then treat with dish soap and a warm wash. Dried carrot juice responds to oxygen bleach — the orange is fat-bound, so degreaser is the real weapon.",
    science:
      "Carotenoids are fat-soluble pigments — they ride oil into the fiber, which is why water rinses fail and dish soap works.",
    warn: "Pumpkin puree stains the same way but adds starch — a warm rinse after the soap helps release it.",
    fallback:
      "Orange trace: oxygen-bleach gel with a drop of dish soap, 20 minutes, rewash.",
    tools: ["Cool water", "Dish soap", "Oxygen bleach"],
    fresh: [
      { time: "0–1 min", action: "Rinse cool from the back." },
      { time: "1–3 min", action: "Rub dish soap into the spot." },
      { time: "3–5 min", action: "Wash warm; check before drying." },
    ],
    setin: [
      { time: "15 min", action: "Work dish soap into the dry mark." },
      { time: "15 min", action: "Treat with oxygen-bleach gel." },
      { time: "10 min", action: "Wash warm; air-dry to verify." },
    ],
    related: ["baby-food", "curry"],
    oxygen: true,
  },
  {
    slug: "soup",
    name: "Soup / Stock",
    alsoKnown: "broth, chicken soup",
    category: "Food & Drink",
    difficulty: 2,
    temperature: "Cool → warm",
    verdict:
      "Soup is the everything stain: fat, protein, starch, vegetables. Scrape solids, cool-soak with enzyme detergent, then dish soap for the oily sheen. A warm wash finishes it. Hot water sets the protein layer.",
    science:
      "Stock is collagen-rich — the protein sets into fiber with heat. The visible stain is often the oil slick; the hidden problem is protein underneath.",
    warn: "A soup stain that 'disappears' when wet and returns when dry is protein re-bonding — it needs the enzyme soak, not more bleach.",
    fallback:
      "Recurring mark: overnight cool enzyme soak, then one warm wash. Don't dry between attempts.",
    tools: ["Dull knife", "Enzyme detergent", "Dish soap", "Cool water"],
    fresh: [
      { time: "0–1 min", action: "Scrape out solids." },
      { time: "1–3 min", action: "Soak cool with enzyme detergent." },
      { time: "3–5 min", action: "Rub dish soap into the oily sheen; wash." },
    ],
    setin: [
      { time: "45 min", action: "Soak in cool enzyme-water." },
      { time: "10 min", action: "Work dish soap into the spot." },
      { time: "10 min", action: "Wash warm; air-dry to verify." },
    ],
    related: ["gravy", "coffee-with-milk"],
    oxygen: false,
  },
  {
    slug: "salsa",
    name: "Salsa",
    alsoKnown: "pico de gallo, hot sauce",
    category: "Food & Drink",
    difficulty: 2,
    temperature: "Cool → warm",
    verdict:
      "Salsa is tomato, chili, lime, and onion — oil, pigment, and acid in one. Scrape, rinse cool, treat the red with vinegar, and wash. The acid from lime can lighten colored fabric, so rinse promptly.",
    science:
      "The chili's capsaicin is oil-soluble; the tomato's lycopene is the pigment; lime's acid opens dye bonds. Three mechanisms, one cool rinse first.",
    warn: "Hot sauce with vinegar (most brands) behaves like salsa — treat fast; the acid is working against your dye too.",
    fallback:
      "Red trace: oxygen-bleach gel, 15 minutes, rewash. Lightened fabric from acid can't be restored.",
    tools: ["Dull knife", "Cool water", "White vinegar", "Dish soap"],
    fresh: [
      { time: "0–1 min", action: "Scrape off chunky salsa." },
      { time: "1–3 min", action: "Rinse cool from the back." },
      { time: "3–5 min", action: "Dab vinegar on red; wash." },
    ],
    setin: [
      { time: "20 min", action: "Soak in cool water with detergent." },
      { time: "10 min", action: "Treat red with oxygen-bleach gel." },
      { time: "10 min", action: "Wash warm; air-dry to verify." },
    ],
    related: ["tomato-sauce", "ketchup"],
    oxygen: true,
  },
  {
    slug: "banana",
    name: "Banana",
    alsoKnown: "banana baby food, plantain",
    category: "Food & Drink",
    difficulty: 2,
    temperature: "Cool → warm",
    verdict:
      "Banana stains through starch and tannin, and the spot darkens as it oxidizes. Scrape, then soak in cool water with enzyme detergent — hot water sets the starch into a permanent brown smear.",
    science:
      "Banana starch granules swell in heat, driving them deeper into the weave. The dark brown is oxidation of tannins, which progresses even after the fruit is gone.",
    warn: "The brown line around a banana smear is oxidized starch — cool enzyme soak, never hot water.",
    fallback:
      "Stubborn brown: oxygen-bleach gel, 15 minutes, rewash. Second pass usually clears it.",
    tools: ["Dull knife", "Enzyme detergent", "Cool water", "Oxygen bleach"],
    fresh: [
      { time: "0–1 min", action: "Scrape off the mashed banana." },
      { time: "1–3 min", action: "Soak in cool water with enzyme detergent." },
      { time: "3–5 min", action: "Wash warm; check before drying." },
    ],
    setin: [
      { time: "30 min", action: "Soak in cool enzyme-water." },
      { time: "10 min", action: "Treat brown trace with oxygen-bleach gel." },
      { time: "10 min", action: "Wash warm; air-dry to verify." },
    ],
    related: ["baby-food", "honey"],
    oxygen: true,
  },
  {
    slug: "milk",
    name: "Milk",
    alsoKnown: "dairy, cream, milk formula",
    category: "Food & Drink",
    difficulty: 1,
    temperature: "Cool",
    verdict:
      "Plain milk stains only when heat cooks the protein. Rinse cool, then wash — warm is fine once rinsed. The classic milk stain is invisible when wet and yellow when dry: that's protein, treat with enzyme detergent.",
    science:
      "Milk protein, once denatured by heat, turns yellow and adheres to fiber. The golden rule: rinse cool before any warm wash.",
    warn: "The yellow ring from dried milk needs enzyme detergent, not bleach — bleach can darken set protein.",
    fallback:
      "Set yellow: cool enzyme soak overnight, then wash. It reverses slowly.",
    tools: ["Cool water", "Enzyme detergent"],
    fresh: [
      { time: "0–1 min", action: "Rinse the spot with cool water." },
      { time: "1–2 min", action: "Wash warm with enzyme detergent." },
    ],
    setin: [
      { time: "60 min", action: "Soak in cool enzyme-water." },
      { time: "10 min", action: "Wash warm; check before drying." },
    ],
    related: ["coffee-with-milk", "egg-yolk"],
    oxygen: false,
  },
  {
    slug: "oil",
    name: "Oil (Cooking)",
    alsoKnown: "olive oil, vegetable oil, canola, sesame",
    category: "Oil & Grease",
    difficulty: 2,
    temperature: "Warm (careful)",
    verdict:
      "Oil is the sneaky stain — pale at first, yellow and permanent after the dryer. Lift excess, dust with cornstarch, brush off, rub in dish soap, and wash warm. Never dry the garment until the oil mark is completely gone.",
    science:
      "Oil bonds to fiber by adhesion and oxidizes yellow with heat. The dryer is the enemy: heat locks oil in permanently. Air-dry to test.",
    warn: "The 'gone when wet, back when dry' oil spot means it's still in the fabric — re-treat before any heat.",
    fallback:
      "Set oil: lay face-down on paper towels, pour dish soap through, press, scrub gently, wash hot (fabric permitting).",
    tools: ["Spoon", "Cornstarch", "Dish soap", "Paper towels", "Soft brush"],
    fresh: F.oilFresh,
    setin: F.oilSetin,
    related: ["olive-oil", "butter", "salad-dressing"],
    oxygen: false,
  },
  {
    slug: "olive-oil",
    name: "Olive Oil",
    alsoKnown: "extra virgin, EVOO",
    category: "Oil & Grease",
    difficulty: 2,
    temperature: "Warm (careful)",
    verdict:
      "Olive oil stains pale and dries into a yellow spot that survives a wash. Lift excess, dust with cornstarch, brush off, then rub dish soap through and wash warm. Air-dry before trusting it's gone.",
    science:
      "Olive oil has the same oxidation path as cooking oil, but its golden color makes the dry stain more visible. Same physics: heat cures it, soap removes it.",
    warn: "Extra-virgin olive oil on silk or wool needs cold care — test dish soap on a hidden seam first.",
    fallback:
      "Set yellow: cover in dish soap, press through paper towels, soak warm, wash with degreaser.",
    tools: ["Spoon", "Cornstarch", "Dish soap", "Paper towels"],
    fresh: F.oilFresh,
    setin: F.oilSetin,
    related: ["oil", "salad-dressing"],
    oxygen: false,
  },
  {
    slug: "butter",
    name: "Butter / Margarine",
    alsoKnown: "dairy butter, butter smear",
    category: "Oil & Grease",
    difficulty: 2,
    temperature: "Warm (careful)",
    verdict:
      "Butter is pure saturated fat — it slides deep into fabric and oxidizes yellow in the dryer. Lift excess, dust with cornstarch, brush off, rub dish soap in, and wash warm. Always air-dry first to confirm.",
    science:
      "Butter's fat melts at body temperature, carrying it into the weave. Margarine adds water and emulsifiers, which oddly makes it easier to wash out.",
    warn: "Salt crystals in butter can abrade fibers when rubbed — blot, don't grind.",
    fallback:
      "Set yellow: degreaser soak in warm water, then a hot wash if the fabric allows.",
    tools: ["Spoon", "Cornstarch", "Dish soap", "Warm water"],
    fresh: F.oilFresh,
    setin: F.oilSetin,
    related: ["oil", "chocolate"],
    oxygen: false,
  },
  {
    slug: "salad-dressing",
    name: "Salad Dressing",
    alsoKnown: "vinaigrette, ranch, italian dressing",
    category: "Oil & Grease",
    difficulty: 2,
    temperature: "Warm (careful)",
    verdict:
      "Dressing is oil plus vinegar plus herbs — the oil does the damage, the vinegar the smell. Lift excess, cornstarch, brush, dish soap, warm wash. Vinaigrette's acid needs a cool rinse first so it stops lightening the dye.",
    science:
      "The oil fraction behaves exactly like pure oil; the acid fraction can strip dye from colored fabric. Rinse cool first to dilute the acid, then fight the oil.",
    warn: "Ranch's dairy adds protein — enzyme detergent after the oil step.",
    fallback:
      "Persistent oil: dish-soap paste, 20 minutes, hot wash (if fabric allows).",
    tools: ["Spoon", "Cornstarch", "Dish soap", "Cool water"],
    fresh: [
      { time: "0–1 min", action: "Lift excess dressing with a spoon." },
      { time: "1–3 min", action: "Rinse cool to dilute vinegar." },
      { time: "3–5 min", action: "Cornstarch, brush, dish soap; wash warm." },
    ],
    setin: F.oilSetin,
    related: ["oil", "olive-oil"],
    oxygen: false,
  },
  {
    slug: "mayonnaise",
    name: "Mayonnaise",
    alsoKnown: "mayo, aioli",
    category: "Oil & Grease",
    difficulty: 2,
    temperature: "Warm (careful)",
    verdict:
      "Mayo is oil emulsified with egg yolk — two stains in one. Scrape, then cool enzyme soak for the egg before the oil fight. Then cornstarch, dish soap, warm wash. Air-dry to check the oil is really gone.",
    science:
      "The emulsion means oil and protein travel together; heat sets the egg while the oil oxidizes. Treat protein cold first, oil second.",
    warn: "Aioli adds garlic oil — same treatment, but the smell needs an extra warm rinse.",
    fallback:
      "Set combo: cool enzyme soak, then degreaser hot wash. Two tools, in that order.",
    tools: ["Dull knife", "Enzyme detergent", "Cornstarch", "Dish soap"],
    fresh: [
      { time: "0–1 min", action: "Scrape off excess mayo." },
      { time: "1–3 min", action: "Soak cool with enzyme detergent." },
      { time: "3–5 min", action: "Cornstarch, brush, dish soap; wash." },
    ],
    setin: [
      { time: "30 min", action: "Soak in cool enzyme-water." },
      { time: "10 min", action: "Degreaser paste into the oil." },
      { time: "10 min", action: "Wash warm; air-dry to verify." },
    ],
    related: ["oil", "egg-yolk"],
    oxygen: false,
  },
  {
    slug: "grease",
    name: "Grease / Motor Oil",
    alsoKnown: "engine oil, gear grease, WD-40",
    category: "Oil & Grease",
    difficulty: 2,
    temperature: "Hot (fabric permitting)",
    verdict:
      "Motor oil is heavy petroleum grease that needs real degreaser, not dish soap alone. Lift excess, dust with cornstarch, then wash hot with a degreaser and extra detergent. On colored cotton, use a commercial degreaser and test first.",
    science:
      "Petroleum oils are heavier than cooking oil and resistant to mild surfactants. They need a degreaser or the hot wash that cooking-oil advice warns against.",
    warn: "WD-40 as a 'stain remover' works by displacing the oil but leaves its own oily film — wash immediately after.",
    fallback:
      "Recalcitrant spot: apply degreaser, leave 30 minutes, hot wash with extra detergent. Repeat once.",
    tools: ["Spoon", "Cornstarch", "Degreaser", "Hot water"],
    fresh: [
      { time: "0–1 min", action: "Lift excess grease with a spoon or paper edge." },
      { time: "1–5 min", action: "Dust with cornstarch; leave 10 minutes; brush off." },
      { time: "5 min", action: "Apply degreaser; wash hot with extra detergent." },
    ],
    setin: [
      { time: "30 min", action: "Cover with degreaser; press through paper towels." },
      { time: "10 min", action: "Scrub gently with a soft brush." },
      { time: "10 min", action: "Wash hot; air-dry to verify." },
    ],
    related: ["oil", "grease-stain-on-concrete"],
    oxygen: false,
  },
  {
    slug: "candle-wax",
    name: "Candle Wax",
    alsoKnown: "paraffin, wax drips",
    category: "Oil & Grease",
    difficulty: 2,
    temperature: "Cold → hot (iron)",
    verdict:
      "Wax is solid fat — remove it with paper towel and a warm iron. Lay the towel over the wax, press with a warm (not hot) iron, and the wax melts into the paper. Repeat with clean paper until none transfers.",
    science:
      "Paraffin melts around 55°C and re-solidifies on fiber. The iron method melts it just enough to wick into the paper towel, leaving no residue.",
    warn: "If the candle was colored (red, green), the dye may remain after the wax — treat it as an ink stain.",
    fallback:
      "Leftover dye: rubbing alcohol or oxygen bleach after the wax is fully removed.",
    tools: ["Paper towels", "Warm iron", "Dull knife"],
    fresh: [
      { time: "0–1 min", action: "Let the wax harden fully — do not wipe." },
      { time: "1–2 min", action: "Scrape off thick wax with a dull knife." },
      { time: "2–5 min", action: "Iron through paper towels until no wax transfers." },
    ],
    setin: [
      { time: "5 min", action: "Harden with an ice cube if soft." },
      { time: "10 min", action: "Iron through paper towels repeatedly." },
      { time: "5 min", action: "Treat any candle dye as an ink stain." },
    ],
    related: ["grease", "lipstick"],
    oxygen: false,
  },
  {
    slug: "pizza-grease",
    name: "Pizza Grease",
    alsoKnown: "pepperoni oil, cheese oil",
    category: "Oil & Grease",
    difficulty: 1,
    temperature: "Warm (careful)",
    verdict:
      "Pizza grease is the world's most common oil stain — and one of the easiest if you catch it. Dust with cornstarch, brush off, rub dish soap through, wash warm. The cheese oil oxidizes yellow only in the dryer.",
    science:
      "Pepperoni and cheese release rendered fat that spreads as a pale halo. It's a thin oil layer — one dish-soap pass usually clears it.",
    warn: "The pizza box transfer stain on the counter is the same oil — degreaser, not water.",
    fallback:
      "Yellow halo after drying: dish-soap paste, 20 minutes, hot wash (cotton only).",
    tools: ["Cornstarch", "Dish soap", "Warm water"],
    fresh: F.oilFresh,
    setin: F.oilSetin,
    related: ["oil", "chocolate"],
    oxygen: false,
  },
  {
    slug: "ink",
    name: "Ink (Ballpoint)",
    alsoKnown: "pen ink, blue ink, black ink",
    category: "Ink & Dye",
    difficulty: 3,
    temperature: "Cool",
    verdict:
      "Ballpoint ink is oil-based and needs alcohol. Place the stain face-down on a paper towel, dab rubbing alcohol through the back, and swap the towel as ink transfers. Then wash. Never rub — it spreads.",
    science:
      "Ballpoint ink is a dye dissolved in a fatty solvent. Alcohol dissolves both, letting you pull the ink out by capillary action instead of grinding it deeper.",
    warn: "Use 90% isopropyl if possible; the water in 70% makes gel inks smear.",
    fallback:
      "Residual tint: oxygen-bleach gel (whites) or a commercial ink remover; wash after.",
    tools: ["Rubbing alcohol", "Paper towels", "Cotton balls", "Oxygen bleach"],
    fresh: [
      { time: "0–1 min", action: "Lay face-down on paper towel." },
      { time: "1–5 min", action: "Dab alcohol through the back; swap towel." },
      { time: "5 min", action: "Rinse; wash with detergent." },
    ],
    setin: [
      { time: "15 min", action: "Soak the spot in alcohol on paper towel." },
      { time: "10 min", action: "Press and repeat until transfer stops." },
      { time: "10 min", action: "Wash; treat any trace with oxygen bleach." },
    ],
    related: ["gel-ink", "marker", "ballpoint-on-leather"],
    oxygen: true,
  },
  {
    slug: "gel-ink",
    name: "Gel Pen Ink",
    alsoKnown: "gel ink, rollerball",
    category: "Ink & Dye",
    difficulty: 3,
    temperature: "Cool",
    verdict:
      "Gel ink is water-based pigment and behaves like dye. Rinse cold, then dab with rubbing alcohol, then rinse again — cold water first, alcohol second. Hairspray works in a pinch, but alcohol is cleaner.",
    science:
      "Gel pigments are suspended solids, not dissolved dyes. The cold rinse removes the carrier; alcohol lifts the pigment particles off the fiber.",
    warn: "Never heat a gel-ink stain — pigment bakes into fiber permanently.",
    fallback:
      "Pigment trace: oxygen-bleach gel, 15 minutes, rewash (whites).",
    tools: ["Cold water", "Rubbing alcohol", "Paper towels", "Oxygen bleach"],
    fresh: [
      { time: "0–1 min", action: "Flush with cold water from the back." },
      { time: "1–3 min", action: "Dab alcohol through the stain." },
      { time: "3–5 min", action: "Rinse cold; wash." },
    ],
    setin: [
      { time: "15 min", action: "Soak in cold water." },
      { time: "10 min", action: "Work alcohol through; press, repeat." },
      { time: "10 min", action: "Wash; treat trace with oxygen bleach." },
    ],
    related: ["ink", "marker"],
    oxygen: true,
  },
  {
    slug: "marker",
    name: "Permanent Marker",
    alsoKnown: "sharpie, marker ink",
    category: "Ink & Dye",
    difficulty: 3,
    temperature: "Cool",
    verdict:
      "Permanent marker is a strong solvent dye — alcohol and a blotting paper towel are the only reliable route. Dab, don't rub, and expect several passes. On synthetics, a dry-erase marker can actually help dissolve it.",
    science:
      "Permanent marker uses resins that dry onto fiber. Alcohol re-dissolves the resin; a dry-erase marker adds the same solvent while you drag the color onto paper.",
    warn: "Test on a hidden seam first — alcohol can lift some commercial dyes.",
    fallback:
      "Ghost line: repeat alcohol passes after a wash; oxygen bleach on whites as a last resort.",
    tools: ["Rubbing alcohol", "Paper towels", "Dry-erase marker"],
    fresh: [
      { time: "0–1 min", action: "Lay face-down on paper towel." },
      { time: "1–5 min", action: "Dab alcohol through; swap towel." },
      { time: "5 min", action: "Rinse; wash with detergent." },
    ],
    setin: [
      { time: "10 min", action: "Draw over with dry-erase marker (synthetics)." },
      { time: "10 min", action: "Press with alcohol-soaked towel." },
      { time: "10 min", action: "Wash; repeat alcohol passes as needed." },
    ],
    related: ["ink", "gel-ink"],
    oxygen: false,
  },
  {
    slug: "highlighter",
    name: "Highlighter",
    alsoKnown: "fluorescent marker",
    category: "Ink & Dye",
    difficulty: 2,
    temperature: "Cool",
    verdict:
      "Highlighter inks are water-soluble fluorescents. Rinse cold, dab with a little rubbing alcohol for the stubborn base, and wash. They lift fast — before the dye dries into the paper-fiber lock.",
    science:
      "Highlighter dyes dissolve in water but set quickly on fiber. The fluorescent part is the pigment; the marker base is a light solvent. Cold water handles most.",
    warn: "On paper it's permanent; on fabric it's usually a quick win if you act before drying.",
    fallback:
      "Remaining tint: oxygen-bleach gel, 10 minutes, rewash.",
    tools: ["Cold water", "Rubbing alcohol", "Paper towels"],
    fresh: [
      { time: "0–1 min", action: "Rinse cold from the back." },
      { time: "1–2 min", action: "Dab alcohol on any residue." },
      { time: "2–3 min", action: "Wash normally." },
    ],
    setin: [
      { time: "10 min", action: "Soak in cold water." },
      { time: "5 min", action: "Dab alcohol; rinse." },
      { time: "5 min", action: "Wash; air-dry to check." },
    ],
    related: ["gel-ink", "marker"],
    oxygen: true,
  },
  {
    slug: "dye-transfer",
    name: "Dye Transfer",
    alsoKnown: "color bleed, blue jeans bleed",
    category: "Ink & Dye",
    difficulty: 3,
    temperature: "Cool",
    verdict:
      "Dye transfer happens when a darker garment bleeds onto a lighter one in the wash. It's a surface dye — rewash alone won't fix it. Use a color-removal product, rewash cool, and check. Act within a few days.",
    science:
      "Bleeding dye settles onto fibers like a new dye bath. Fixing it requires a reducing agent that strips the dye, then a proper rinse to neutralize.",
    warn: "Never dry the transferred garment first — heat locks the dye. And never bleach: it can set the transfer darker.",
    fallback:
      "If the color-removal pass fades your base garment too, stop and separate colors next time; the fabric itself is unharmed.",
    tools: ["Color-removal product", "Cool water", "Oxygen bleach (whites)"],
    fresh: [
      { time: "0 min", action: "Check — do NOT dry the garment." },
      { time: "15 min", action: "Soak with a color-removal product per label." },
      { time: "10 min", action: "Rinse thoroughly; wash cool." },
    ],
    setin: [
      { time: "30 min", action: "Repeat the color-removal soak if the first pass faded." },
      { time: "10 min", action: "Wash cool with a color catcher." },
    ],
    related: ["grass", "coffee"],
    oxygen: false,
  },
  {
    slug: "blood",
    name: "Blood",
    alsoKnown: "blood stain, nosebleed",
    category: "Body & Household",
    difficulty: 2,
    temperature: "Cool only",
    verdict:
      "Blood is protein — cold water only, always. Flush with cold water, then soak with enzyme detergent (or a cool saltwater rinse if it's fresh). Dried blood needs a longer cool soak; hot water sets it forever.",
    science:
      "Blood's hemoglobin is a protein that coagulates with heat, exactly like egg. Cold water dissolves the soluble parts; enzymes digest the rest.",
    warn: "Never use hot water or a hot dryer on blood — the protein sets into a brown stain that bleach can't fully remove.",
    fallback:
      "Set brown blood: overnight cool enzyme soak, then oxygen-bleach gel on any trace (whites).",
    tools: ["Cool water", "Enzyme detergent", "Salt (fresh blood)"],
    fresh: [
      { time: "0–1 min", action: "Flush with cold running water." },
      { time: "1–3 min", action: "Soak in cool water with enzyme detergent." },
      { time: "3–5 min", action: "Rinse; repeat until water runs clear." },
    ],
    setin: [
      { time: "60 min", action: "Soak in cool enzyme-water." },
      { time: "15 min", action: "Work enzyme paste into the mark." },
      { time: "10 min", action: "Wash cool; check before drying." },
    ],
    related: ["egg-yolk", "sweat"],
    oxygen: false,
  },
  {
    slug: "sweat",
    name: "Sweat",
    alsoKnown: "perspiration, armpit stain",
    category: "Body & Household",
    difficulty: 2,
    temperature: "Warm (fabric permitting)",
    verdict:
      "Sweat is protein plus salt plus body oil, and it oxidizes yellow in the dryer. Soak in cool enzyme water, then warm wash with a degreaser. White shirts: oxygen bleach and sun help the yellow. Deodorant is a separate mineral build-up.",
    science:
      "Sweat salts react with some deodorants to yellow fabric under heat. The protein part needs enzymes; the mineral part needs a good rinse and often oxygen bleach.",
    warn: "The yellow comes out worse if you dry the shirt before treating — wash the armpits before any heat.",
    fallback:
      "Set yellow: oxygen bleach soak, then sun-dry damp. Deodorant build-up: vinegar pre-soak, then wash.",
    tools: ["Enzyme detergent", "Oxygen bleach", "Warm water", "White vinegar"],
    fresh: [
      { time: "0–2 min", action: "Rinse the area with cool water." },
      { time: "2–5 min", action: "Soak in enzyme detergent; rub the armpit seam." },
      { time: "5 min", action: "Wash warm; check before drying." },
    ],
    setin: [
      { time: "30 min", action: "Soak in warm oxygen-bleach water (whites)." },
      { time: "10 min", action: "Rub the seam with degreaser." },
      { time: "10 min", action: "Wash warm; sun-dry damp to fade." },
    ],
    related: ["blood", "deodorant"],
    oxygen: true,
  },
  {
    slug: "deodorant",
    name: "Deodorant",
    alsoKnown: "antiperspirant, armpit stain",
    category: "Body & Household",
    difficulty: 2,
    temperature: "Warm",
    verdict:
      "Deodorant stains are aluminum salt build-up, not oil. Rub white vinegar into the mark, let it sit, then wash warm. On dark shirts, the white crust needs the same vinegar treatment and a longer soak.",
    science:
      "Antiperspirant aluminum compounds react with sweat and harden onto fiber like scale. The vinegar dissolves the mineral salts; agitation lifts them out.",
    warn: "Bleach makes deodorant yellowing worse on some fabrics — vinegar first, always.",
    fallback:
      "Stubborn crust: soak in 1:2 vinegar–water for an hour, then wash with extra detergent.",
    tools: ["White vinegar", "Warm water", "Soft brush"],
    fresh: [
      { time: "0–2 min", action: "Rub vinegar into the stained area." },
      { time: "2–5 min", action: "Let sit, then rinse." },
      { time: "5 min", action: "Wash warm; check before drying." },
    ],
    setin: [
      { time: "60 min", action: "Soak in 1:2 vinegar–water." },
      { time: "10 min", action: "Brush the crust gently." },
      { time: "10 min", action: "Wash warm with extra detergent." },
    ],
    related: ["sweat"],
    oxygen: false,
  },
  {
    slug: "mud",
    name: "Mud",
    alsoKnown: "dirt, soil, clay",
    category: "Organic & Outdoor",
    difficulty: 1,
    temperature: "Cool → warm",
    verdict:
      "Mud is mineral dirt — let it dry completely, then brush off as much as possible. Soak the rest in cool water with detergent, then wash. The stain people blame on mud is usually the grass or clay dye left behind.",
    science:
      "Dry dirt flakes off; wet mud grinds into the weave. Clay leaves a reddish pigment that needs a second detergent pass after the mineral part is gone.",
    warn: "Never rub mud when it's wet — you're doing the grinding yourself.",
    fallback:
      "Red clay trace: soak in warm detergent water, then oxygen-bleach gel (whites).",
    tools: ["Soft brush", "Cool water", "Detergent"],
    fresh: [
      { time: "0–1 min", action: "Let the mud dry fully." },
      { time: "1–3 min", action: "Brush off the dry crust." },
      { time: "3–5 min", action: "Soak in cool detergent water; wash." },
    ],
    setin: [
      { time: "10 min", action: "Soak in warm water with detergent." },
      { time: "10 min", action: "Rub the pigment trace gently." },
      { time: "10 min", action: "Wash warm; check before drying." },
    ],
    related: ["grass", "rust"],
    oxygen: false,
  },
  {
    slug: "grass",
    name: "Grass",
    alsoKnown: "grass stain, lawn",
    category: "Organic & Outdoor",
    difficulty: 2,
    temperature: "Cool → warm",
    verdict:
      "Grass is a green dye plus plant wax, and it sets fast. Pre-treat with enzyme detergent or a stain stick, rub it in, let it sit, then wash warm. Dried grass needs the same pre-treat plus a longer soak.",
    science:
      "Chlorophyll rides on a waxy plant cuticle that repels water. Enzymes and detergent break the wax so the green pigment can release.",
    warn: "Alcohol or hairspray on grass can set it on some fabrics — enzyme pre-treat is the reliable route.",
    fallback:
      "Green ghost: oxygen-bleach gel, 15 minutes, rewash (whites). Repeat once.",
    tools: ["Enzyme detergent", "Stain stick", "Warm water", "Oxygen bleach"],
    fresh: [
      { time: "0–1 min", action: "Rub enzyme pre-treat into the green." },
      { time: "1–5 min", action: "Let sit, then rinse cool." },
      { time: "5 min", action: "Wash warm; check before drying." },
    ],
    setin: [
      { time: "30 min", action: "Soak in warm enzyme-water." },
      { time: "10 min", action: "Work stain stick into the mark." },
      { time: "10 min", action: "Wash warm; treat trace with oxygen bleach." },
    ],
    related: ["mud", "leaf"],
    oxygen: true,
  },
  {
    slug: "rust",
    name: "Rust",
    alsoKnown: "iron stain, metal rust",
    category: "Organic & Outdoor",
    difficulty: 3,
    temperature: "Cool",
    verdict:
      "Rust is the one stain where you must NOT use bleach — it makes iron stains worse and darker. Use lemon juice and salt, sun-dry, then wash. A commercial rust remover is the reliable upgrade for set-in rust.",
    science:
      "Iron oxide reacts with oxygen in bleach, darkening the stain. Acid dissolves the iron; sunlight accelerates the reaction on the salt-lemon paste.",
    warn: "Never bleach a rust stain. Ever. It's the one rule that matters.",
    fallback:
      "Set rust on fabric: commercial rust remover (oxalic acid) per label, rinse thoroughly, wash.",
    tools: ["Lemon juice", "Salt", "Commercial rust remover"],
    fresh: [
      { time: "0–2 min", action: "Dab lemon juice on the rust." },
      { time: "2–5 min", action: "Cover with salt; leave in sun." },
      { time: "5 min", action: "Rinse, then wash." },
    ],
    setin: [
      { time: "30 min", action: "Apply commercial rust remover per label." },
      { time: "10 min", action: "Rinse thoroughly." },
      { time: "10 min", action: "Wash; check before drying." },
    ],
    related: ["mud"],
    oxygen: false,
  },
  {
    slug: "chewing-gum",
    name: "Chewing Gum",
    alsoKnown: "gum, bubblegum",
    category: "Body & Household",
    difficulty: 1,
    temperature: "Cold (freeze)",
    verdict:
      "Gum is a rubber polymer — freeze it, then peel. Put the garment in a freezer bag for an hour (or press an ice cube on the spot), then scrape the frozen gum off with a dull knife. Any residue lifts with cold alcohol.",
    science:
      "Gum becomes brittle below freezing, breaking cleanly off fibers instead of smearing. The polymer residue dissolves in a little cold rubbing alcohol.",
    warn: "Never use warm water — heat melts gum into the weave permanently.",
    fallback:
      "Residual smear: cold alcohol, press through paper towel, then wash.",
    tools: ["Ice or freezer", "Dull knife", "Rubbing alcohol"],
    fresh: [
      { time: "0–2 min", action: "Freeze the spot (bag or ice cube)." },
      { time: "2–5 min", action: "Scrape off the frozen gum." },
      { time: "5 min", action: "Dab cold alcohol on residue; wash." },
    ],
    setin: [
      { time: "60 min", action: "Freeze fully in a bag." },
      { time: "10 min", action: "Scrape; repeat freeze if needed." },
      { time: "5 min", action: "Alcohol residue; wash." },
    ],
    related: ["candle-wax", "glue"],
    oxygen: false,
  },
  {
    slug: "glue",
    name: "Glue",
    alsoKnown: "super glue, craft glue, school glue",
    category: "Body & Household",
    difficulty: 2,
    temperature: "Cool",
    verdict:
      "Super glue needs acetone, school glue needs warm water, and craft glue is somewhere between. Check the label type: acetone (nail polish remover) dissolves cyanoacrylate; warm soapy water removes PVA. Test hidden seams first.",
    science:
      "Cyanoacrylate polymerizes on contact — acetone breaks the bonds. PVA glue is water-based and simply rehydrates in warm water.",
    warn: "Acetone can dissolve some synthetic fibers (acetate!). Test on a hidden seam before using.",
    fallback:
      "Gone wrong with acetone on acetate? Stop, rinse, and take it to a dry cleaner rather than scrubbing.",
    tools: ["Acetone", "Warm water", "Dull knife"],
    fresh: [
      { time: "0–1 min", action: "Identify the glue type." },
      { time: "1–3 min", action: "Super glue: dab acetone. School glue: warm soak." },
      { time: "3–5 min", action: "Peel loosened glue; wash." },
    ],
    setin: [
      { time: "15 min", action: "Soak in the matching solvent." },
      { time: "10 min", action: "Peel or scrape the softened glue." },
      { time: "5 min", action: "Wash; check for fiber damage." },
    ],
    related: ["chewing-gum", "tape"],
    oxygen: false,
  },
  {
    slug: "tape",
    name: "Tape / Sticker Residue",
    alsoKnown: "duct tape, sticker glue, adhesive",
    category: "Body & Household",
    difficulty: 1,
    temperature: "Cool",
    verdict:
      "Adhesive residue lifts with oil. Rub cooking oil, peanut butter, or a dab of dish soap into the sticky, let it sit, then wash. For duct-tape residue on fabric, oil first, then a warm wash.",
    science:
      "Adhesives are tacky polymers that dissolve in oils and solvents. The oil saturates the residue and lifts it off fiber; the wash removes the oil.",
    warn: "Peanut butter is the classic hack but adds its own oil stain — follow with dish soap.",
    fallback:
      "Stubborn residue: rubbing alcohol on a cotton ball, press and lift, then wash.",
    tools: ["Cooking oil", "Dish soap", "Warm water", "Rubbing alcohol"],
    fresh: [
      { time: "0–2 min", action: "Rub oil into the sticky residue." },
      { time: "2–5 min", action: "Let sit; gently roll residue off." },
      { time: "5 min", action: "Wash warm with dish soap." },
    ],
    setin: [
      { time: "10 min", action: "Apply alcohol to a cotton ball; press." },
      { time: "10 min", action: "Lift residue; repeat." },
      { time: "5 min", action: "Wash warm." },
    ],
    related: ["glue", "chewing-gum"],
    oxygen: false,
  },
  {
    slug: "candle-dye",
    name: "Candle Dye",
    alsoKnown: "colored candle, red candle",
    category: "Ink & Dye",
    difficulty: 3,
    temperature: "Cool → warm",
    verdict:
      "After the wax is gone, candle dye can remain — it's an oil-soluble pigment. Treat it like ink: rubbing alcohol through the back, then wash. Red and green candle dyes are the most persistent.",
    science:
      "Candle dyes dissolve in the wax's fat; once wax is ironed away, the pigment rides into fiber like an oil dye. Alcohol breaks it free.",
    warn: "The worst candle-dye cases are on synthetic fibers — heat from ironing can fuse the dye in. Keep the iron warm, not hot.",
    fallback:
      "Persistent dye: oxygen-bleach gel (whites), then repeat the alcohol pass.",
    tools: ["Rubbing alcohol", "Paper towels", "Oxygen bleach"],
    fresh: [
      { time: "0–1 min", action: "Remove all wax first (iron method)." },
      { time: "1–5 min", action: "Dab alcohol through the dye." },
      { time: "5 min", action: "Wash; check before drying." },
    ],
    setin: [
      { time: "15 min", action: "Soak in alcohol on paper towels." },
      { time: "10 min", action: "Press; repeat passes." },
      { time: "10 min", action: "Wash; treat trace with oxygen bleach." },
    ],
    related: ["candle-wax", "lipstick"],
    oxygen: true,
  },
  {
    slug: "lipstick",
    name: "Lipstick",
    alsoKnown: "lip stain, makeup smudge",
    category: "Cosmetics",
    difficulty: 2,
    temperature: "Cool → warm",
    verdict:
      "Lipstick is wax, oil, and pigment. Scrape off the excess, then work dish soap into the spot before it dries. Rinse, then use rubbing alcohol for any pigment trace. Wash warm after.",
    science:
      "Lipstick's wax binds pigment to fiber like candle dye. Dish soap dissolves the wax; alcohol pulls the pigment; the wash finishes.",
    warn: "Liquid lipsticks dry into a film — alcohol works better than soap on those.",
    fallback:
      "Pigment trace: oxygen-bleach gel on whites, or a repeated alcohol pass on colors.",
    tools: ["Dull knife", "Dish soap", "Rubbing alcohol", "Warm water"],
    fresh: [
      { time: "0–1 min", action: "Scrape off excess lipstick." },
      { time: "1–3 min", action: "Work dish soap into the mark." },
      { time: "3–5 min", action: "Rinse; dab alcohol on pigment; wash." },
    ],
    setin: [
      { time: "10 min", action: "Apply alcohol; press through paper towel." },
      { time: "10 min", action: "Scrub gently with soap; repeat." },
      { time: "10 min", action: "Wash warm; air-dry to verify." },
    ],
    related: ["candle-dye", "foundation"],
    oxygen: false,
  },
  {
    slug: "foundation",
    name: "Foundation / Makeup",
    alsoKnown: "concealer, bb cream, makeup",
    category: "Cosmetics",
    difficulty: 2,
    temperature: "Cool → warm",
    verdict:
      "Foundation is oil, pigment, and silicone — the silicone is the tricky part. Scrape, work dish soap in, then use a drop of alcohol for pigment. Wash warm. Mineral powders need a cool rinse first.",
    science:
      "Silicone polymers in modern foundation repel water, sealing pigment on fiber. A surfactant (dish soap) breaks the film; alcohol finishes the pigment.",
    warn: "Test the fabric first: alcohol on silk or rayon can damage the fiber.",
    fallback:
      "Persistent trace: oxygen-bleach gel (whites) or a commercial makeup-stain remover.",
    tools: ["Dull knife", "Dish soap", "Rubbing alcohol", "Warm water"],
    fresh: [
      { time: "0–1 min", action: "Scrape off excess foundation." },
      { time: "1–3 min", action: "Rub dish soap into the spot." },
      { time: "3–5 min", action: "Rinse; dab alcohol on pigment; wash." },
    ],
    setin: [
      { time: "10 min", action: "Work dish soap into the dry mark." },
      { time: "10 min", action: "Alcohol pass through paper towel." },
      { time: "10 min", action: "Wash warm; air-dry to verify." },
    ],
    related: ["lipstick", "sunscreen"],
    oxygen: false,
  },
  {
    slug: "sunscreen",
    name: "Sunscreen",
    alsoKnown: "sunblock, spf, zinc",
    category: "Cosmetics",
    difficulty: 2,
    temperature: "Cool → warm",
    verdict:
      "Sunscreen stains yellow because of avobenzone and mineral oxides reacting with fabric. Pre-treat with dish soap (it's oil-based), rinse, then wash warm. The yellow reappears with heat, so air-dry and repeat if needed.",
    science:
      "Chemical filters like avobenzone oxidize into yellow compounds, especially with chlorine or heat. Zinc and titanium are minerals that leave white films needing agitation.",
    warn: "Never dry a sunscreen-stained shirt in the dryer on the first pass — heat drives the yellow in.",
    fallback:
      "Set yellow: oxygen bleach soak (whites), then sun-dry damp. Repeat.",
    tools: ["Dish soap", "Cool water", "Oxygen bleach"],
    fresh: [
      { time: "0–2 min", action: "Rub dish soap into the area." },
      { time: "2–5 min", action: "Rinse cool; wash warm." },
      { time: "5 min", action: "Air-dry; check for yellow." },
    ],
    setin: [
      { time: "30 min", action: "Soak in warm oxygen-bleach water (whites)." },
      { time: "10 min", action: "Wash warm with extra detergent." },
      { time: "10 min", action: "Sun-dry damp; repeat once." },
    ],
    related: ["sweat", "deodorant"],
    oxygen: true,
  },
  {
    slug: "nail-polish",
    name: "Nail Polish",
    alsoKnown: "nail varnish, polish",
    category: "Cosmetics",
    difficulty: 3,
    temperature: "Cool",
    verdict:
      "Nail polish requires acetone — plain water and soap can't touch it. Dab nail polish remover (acetone) through the back of the fabric on paper towels, then wash. Test on a hidden seam first; acetone harms acetate and some synthetics.",
    science:
      "Nitrocellulose polish dissolves in acetone solvent. The remover re-liquefies the dried film so it transfers to the towel instead of staying in the weave.",
    warn: "Non-acetone removers work on skin but not fabric — use the real thing, and test the fiber first.",
    fallback:
      "If acetone damaged the fiber, stop; a dry cleaner can assess. Don't scrub a damaged weave.",
    tools: ["Acetone remover", "Paper towels", "Cotton balls"],
    fresh: [
      { time: "0–1 min", action: "Blot up excess polish carefully." },
      { time: "1–5 min", action: "Dab acetone through the back; swap towels." },
      { time: "5 min", action: "Wash; check for fiber damage." },
    ],
    setin: [
      { time: "10 min", action: "Saturate with acetone on towel; press." },
      { time: "10 min", action: "Repeat until transfer stops." },
      { time: "5 min", action: "Wash; assess fiber condition." },
    ],
    related: ["glue", "marker"],
    oxygen: false,
  },
  {
    slug: "pet-stains",
    name: "Pet Urine",
    alsoKnown: "dog pee, cat pee, pet accident",
    category: "Organic & Outdoor",
    difficulty: 2,
    temperature: "Cool",
    verdict:
      "Pet urine is urea plus bacteria — the odor is the real enemy. Blot, rinse with cool water, then treat with an enzymatic cleaner that targets pet proteins. Vinegar can neutralize fresh ammonia, but enzymes are the only true odor fix.",
    science:
      "Urea breaks down into ammonia and bacterial waste that crystals into fabric. Enzymatic cleaners digest the biological residue so the smell doesn't return when damp.",
    warn: "Steam cleaning a dried pet stain can 'bake' the odor in — use enzymes before any heat.",
    fallback:
      "Dried, smelly: enzyme soak overnight, then wash cool. For carpets, enzyme + blot, never steam first.",
    tools: ["Paper towels", "Cool water", "Enzymatic cleaner", "White vinegar"],
    fresh: [
      { time: "0–1 min", action: "Blot up urine with paper towels." },
      { time: "1–3 min", action: "Rinse with cool water; blot again." },
      { time: "3–5 min", action: "Apply enzymatic cleaner; let sit per label." },
    ],
    setin: [
      { time: "30 min", action: "Soak in cool enzyme-water." },
      { time: "10 min", action: "Wash cool with enzyme detergent." },
      { time: "10 min", action: "Air-dry — check the smell before heat." },
    ],
    related: ["blood", "mud"],
    oxygen: false,
  },
  {
    slug: "vomit",
    name: "Vomit",
    alsoKnown: "sick stain, bile",
    category: "Organic & Outdoor",
    difficulty: 2,
    temperature: "Cool",
    verdict:
      "Vomit is protein, acid, and bile pigment. Scrape solids, then cool-soak with enzyme detergent — hot water cooks the protein in. Neutralize the acid with a vinegar rinse, then wash cool.",
    science:
      "Stomach acid and enzymes break down food into protein-heavy residue that sets with heat. Cool enzyme treatment plus a mild acid neutralizer is the sequence.",
    warn: "If the fabric smells after washing, the protein is still there — re-soak in enzymes, don't add more detergent.",
    fallback:
      "Odor or trace left: overnight cool enzyme soak, then a vinegar rinse before the final wash.",
    tools: ["Dull knife", "Enzyme detergent", "Cool water", "White vinegar"],
    fresh: [
      { time: "0–1 min", action: "Scrape off solids." },
      { time: "1–3 min", action: "Soak cool with enzyme detergent." },
      { time: "3–5 min", action: "Rinse with diluted vinegar; wash cool." },
    ],
    setin: [
      { time: "45 min", action: "Soak in cool enzyme-water." },
      { time: "10 min", action: "Vinegar rinse; re-soak if odor remains." },
      { time: "10 min", action: "Wash cool; air-dry to check." },
    ],
    related: ["pet-stains", "blood"],
    oxygen: false,
  },
];

// Apply category defaults then assemble
const map: Record<StainCategory, { tools: string[]; fresh: Stain["fresh"]; setin: Stain["setin"] }> = {
  "Food & Drink": { tools: F.baseTools, fresh: F.tanninFresh, setin: F.tanninSetin },
  "Oil & Grease": { tools: F.baseTools, fresh: F.oilFresh, setin: F.oilSetin },
  "Ink & Dye": { tools: ["Rubbing alcohol", "Paper towels"], fresh: F.dyeFresh, setin: F.dyeSetin },
  "Body & Household": { tools: F.baseTools, fresh: F.proteinFresh, setin: F.proteinSetin },
  "Organic & Outdoor": { tools: F.baseTools, fresh: F.proteinFresh, setin: F.proteinSetin },
  "Cosmetics": { tools: F.baseTools, fresh: F.oilFresh, setin: F.oilSetin },
};

export const allStains: Stain[] = [...S, ...extraStains, ...moreStains].map((s) =>
  finalize(s, map[s.category])
);