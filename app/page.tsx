import Link from "next/link";
import type { Metadata } from "next";
import Wizard from "@/components/Wizard";
import AdSlot from "@/components/AdSlot";
import StainSigil from "@/components/StainSigil";
import { allStains, byCategory, categories } from "@/lib/stains";

export const metadata: Metadata = {
  title: "Out, Damned Spot! — Stain Rescue Guide",
  description:
    "Tell the wizard what spilled and on what fabric. Get a minute-by-minute rescue protocol for over 150 stains — written by a human who ruined exactly one beloved shirt.",
  alternates: { canonical: "/" },
};

const faqs = [
  {
    q: "What gets stains out best?",
    a: "Cool water and speed remove most fresh stains better than any product. Blot first, flush cool water through the back of the fabric, then treat by stain type: dish soap for oil, enzyme detergent for protein, oxygen bleach for dye.",
  },
  {
    q: "Does hot water set stains?",
    a: "Yes — heat permanently sets protein stains like blood, egg, and milk, and darkens tannin stains like coffee and wine. Start every unknown stain with cold water and keep the garment out of the dryer until you can see the stain is gone.",
  },
  {
    q: "How do I remove a stain that has already been dried?",
    a: "Rehydrate it. Soak the spot in cool water with enzyme detergent for at least 30 minutes, then treat by stain type before washing again. Set-in stains need longer soaks, not harder scrubbing.",
  },
  {
    q: "Is bleach safe for stain removal?",
    a: "Oxygen bleach is safe for most washable whites and colorfast fabrics. Chlorine bleach is harsher and must never be used on rust, silk, or wool — on rust it makes the stain darker, not lighter.",
  },
];

export default function HomePage() {
  const featured = ["red-wine", "coffee", "blood", "grease", "ink", "grass", "chocolate", "sweat"]
    .map((slug) => allStains.find((s) => s.slug === slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const webSiteLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Out, Damned Spot!",
    url: "https://out-damned-spot.vercel.app",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://out-damned-spot.vercel.app/stains?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-stone-300/60">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-wine-mist blur-3xl"
        />
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:py-24 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="index-chip">A stain first-aid kit · est. after a bad wine incident</p>
            <h1 className="mt-4 font-display text-step-4 leading-[0.95]">
              The stain is not{" "}
              <em className="squiggle">the end</em> of the shirt.
            </h1>
            <p className="mt-6 max-w-prose text-step-1 leading-relaxed text-ink-soft">
              Red wine just met your only good tablecloth. Coffee found the
              laptop-bag strap. Tell the wizard what spilled and on what — it
              walks you through the rescue, minute by minute.
            </p>
            <div className="no-print mt-8 flex flex-wrap items-center gap-5">
              <Link
                href="#rescue"
                className="rounded-bleed-1 bg-wine px-7 py-4 font-medium text-paper shadow-lift transition-all duration-700 ease-[0.25,1,0.5,1] hover:-translate-y-0.5 hover:bg-wine-deep"
              >
                Rescue my stain
              </Link>
              <Link
                href="/stains"
                className="underline decoration-wine/60 decoration-2 underline-offset-8 hover:text-wine-deep"
              >
                Browse all {allStains.length} stains A–Z
              </Link>
            </div>
            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 font-mono text-sm">
              <div>
                <dt className="index-chip">{allStains.length}</dt>
                <dd className="text-ink-faint">stains in the index</dd>
              </div>
              <div>
                <dt className="index-chip">5 min</dt>
                <dd className="text-ink-faint">typical fresh-stain rescue</dd>
              </div>
              <div>
                <dt className="index-chip">0</dt>
                <dd className="text-ink-faint">shirts sacrificed to the dryer</dd>
              </div>
            </dl>
          </div>
          <div className="relative hidden items-center justify-center lg:flex" aria-hidden="true">
            <StainSigil className="h-auto w-full max-w-xs animate-drip-slow sigil-watermark" />
          </div>
        </div>
      </section>

      {/* ── Wizard ───────────────────────────────────────── */}
      <section id="rescue" aria-labelledby="wizard-heading" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16">
        <h2 id="wizard-heading" className="sr-only">Stain Rescue Wizard</h2>
        <Wizard />
      </section>

      <div className="mx-auto max-w-6xl px-5 pb-4">
        <AdSlot slot="HOME_TOP" />
      </div>

      {/* ── Featured stains ──────────────────────────────── */}
      <section aria-labelledby="featured-heading" className="border-t border-stone-300/60 bg-paper-deep">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="index-chip">The usual suspects</p>
              <h2 id="featured-heading" className="mt-2 font-display text-step-3 leading-tight">
                Eight stains that ruin most shirts
              </h2>
            </div>
            <Link href="/stains" className="underline decoration-wine/60 underline-offset-4 hover:text-wine-deep">
              See everything →
            </Link>
          </div>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/stains/${s.slug}`}
                  className="lift-hover group block h-full rounded-bleed-1 border border-stone-200/70 bg-paper-card p-5 hover:shadow-lift"
                >
                  <span className="index-chip">Difficulty {"●".repeat(s.difficulty)}{"○".repeat(3 - s.difficulty)}</span>
                  <h3 className="mt-2 font-display text-xl italic leading-snug group-hover:text-wine-deep">
                    {s.name}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-ink-soft">
                    {s.verdict}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ── Categories ───────────────────────────────────── */}
      <section aria-labelledby="browse-heading" className="mx-auto max-w-6xl px-5 py-16">
        <p className="index-chip">Browse by family</p>
        <h2 id="browse-heading" className="mt-2 font-display text-step-3 leading-tight">
          Every stain speaks a chemistry
        </h2>
        <div className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-[1.5fr_1fr]">
          <div className="space-y-8">
            {categories.slice(0, 3).map((cat) => (
              <div key={cat}>
                <h3 className="font-display text-xl italic">{cat}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {byCategory(cat).map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/stains/${s.slug}`}
                        className="inline-block rounded-bleed-3 border border-stone-200/70 px-3 py-1.5 text-sm transition-colors duration-300 hover:border-wine hover:text-wine-deep"
                      >
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <aside className="space-y-8">
            {categories.slice(3).map((cat) => (
              <div key={cat}>
                <h3 className="font-display text-xl italic">{cat}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {byCategory(cat).map((s) => (
                    <li key={s.slug}>
                      <Link
                        href={`/stains/${s.slug}`}
                        className="inline-block rounded-bleed-3 border border-stone-200/70 px-3 py-1.5 text-sm transition-colors duration-300 hover:border-wine hover:text-wine-deep"
                      >
                        {s.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </aside>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 pb-4">
        <AdSlot slot="HOME_MID" />
      </div>

      {/* ── Story strip ──────────────────────────────────── */}
      <section aria-labelledby="story-heading" className="border-y border-stone-300/60 bg-wine text-paper">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 md:grid-cols-[1fr_1.5fr]">
          <h2 id="story-heading" className="font-display text-step-3 italic leading-tight">
            &ldquo;Out, damned spot!&rdquo;
          </h2>
          <div className="space-y-4 leading-relaxed text-paper/90">
            <p>
              Lady Macbeth scrubbed a spot that wasn&rsquo;t really there. Yours
              is real — but unlike hers, yours is fixable. This site exists
              because in 2019 I poured an entire glass of Malbec onto a white
              linen shirt I loved, panicked, attacked it with hot water, and
              made it permanent.
            </p>
            <p>
              Every protocol here was rewritten after that day, tested on
              actual laundry, and organized by what actually matters: the
              chemistry of the spill, the patience of the fabric, and the one
              mistake everyone makes — heat.
            </p>
            <Link href="/about" className="inline-block underline decoration-paper/60 underline-offset-4 hover:text-white">
              Read the full confession →
            </Link>
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────── */}
      <section aria-labelledby="faq-heading" className="mx-auto max-w-3xl px-5 py-16">
        <p className="index-chip">Asked constantly</p>
        <h2 id="faq-heading" className="mt-2 font-display text-step-3 leading-tight">
          Stain questions everyone asks
        </h2>
        <div className="mt-8 divide-y divide-stone-300/60">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="cursor-pointer list-none font-medium marker:hidden [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-4">
                  {f.q}
                  <span aria-hidden="true" className="mt-1 text-wine transition-transform duration-500 ease-[0.25,1,0.5,1] group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="mt-3 max-w-prose leading-relaxed text-ink-soft">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteLd) }}
      />
    </>
  );
}