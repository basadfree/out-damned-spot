import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AdSlot from "@/components/AdSlot";
import Breadcrumbs from "@/components/Breadcrumbs";
import StainSigil from "@/components/StainSigil";
import { allStains, getStain } from "@/lib/stains";

export function generateStaticParams() {
  return allStains.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const stain = getStain(slug);
  if (!stain) return {};
  return {
    title: `How to Remove ${stain.name} (Fresh or Set-In)`,
    description: stain.verdict,
    alternates: { canonical: `/stains/${stain.slug}` },
    openGraph: {
      title: `How to Remove ${stain.name} — Rescue Protocol`,
      description: stain.verdict,
    },
  };
}

export default async function StainPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const stain = getStain(slug);
  if (!stain) notFound();

  const related = stain.related
    .map((r) => getStain(r))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `How to Remove ${stain.name}`,
    description: stain.verdict,
    author: { "@type": "Organization", name: "Out, Damned Spot!" },
    publisher: { "@type": "Organization", name: "Out, Damned Spot!" },
    mainEntityOfPage: `https://out-damned-spot.vercel.app/stains/${stain.slug}`,
  };

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `How do you remove ${stain.name.toLowerCase()}?`,
        acceptedAnswer: { "@type": "Answer", text: stain.verdict },
      },
      {
        "@type": "Question",
        name: `Why does ${stain.name.toLowerCase()} stain so badly?`,
        acceptedAnswer: { "@type": "Answer", text: stain.science },
      },
      {
        "@type": "Question",
        name: `What should you never do with a ${stain.name.toLowerCase()} stain?`,
        acceptedAnswer: { "@type": "Answer", text: stain.warn },
      },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <Breadcrumbs
        items={[{ name: "Stains A–Z", href: "/stains" }, { name: stain.name }]}
      />

      <header className="mt-6 grid gap-8 md:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="index-chip">
            {stain.category} · Difficulty {"●".repeat(stain.difficulty)}
            {"○".repeat(3 - stain.difficulty)} · Water temp: {stain.temperature}
          </p>
          <h1 className="mt-3 font-display text-step-3 leading-tight">
            How to remove{" "}
            <em className="squiggle">{stain.name.toLowerCase()}</em>
          </h1>
          <p className="mt-5 max-w-prose text-step-0 leading-relaxed text-ink-soft">
            {stain.verdict}
          </p>
        </div>
        <div className="hidden items-start justify-end md:flex" aria-hidden="true">
          <StainSigil className="h-28 w-28 animate-drip-slow sigil-watermark" />
        </div>
      </header>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1.5fr_1fr]">
        <article className="space-y-12">
          {/* Science */}
          <section aria-labelledby="science-h">
            <h2 id="science-h" className="font-display text-step-2 leading-tight">
              Why it sticks
            </h2>
            <p className="dropcap mt-4 max-w-prose leading-relaxed text-ink-soft">
              {stain.science.replace(/^./, (c) => c.toUpperCase())}
            </p>
          </section>

          {/* Fresh protocol */}
          <section aria-labelledby="fresh-h" className="print-break-avoid">
            <h2 id="fresh-h" className="font-display text-step-2 leading-tight">
              Fresh stain protocol
            </h2>
            <p className="mt-2 text-sm text-ink-faint">
              Minutes old — the golden window.
            </p>
            <ol className="mt-5 space-y-4">
              {stain.fresh.map((s, i) => (
                <li key={i} className="flex gap-4 print-break-avoid">
                  <span className="index-chip mt-1 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-faint">{s.time}</p>
                    <p className="mt-0.5 leading-relaxed">{s.action}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <AdSlot slot={`STAIN_${stain.slug.slice(0, 10).toUpperCase()}_MID`} />

          {/* Set-in protocol */}
          <section aria-labelledby="setin-h" className="print-break-avoid">
            <h2 id="setin-h" className="font-display text-step-2 leading-tight">
              Set-in stain protocol
            </h2>
            <p className="mt-2 text-sm text-ink-faint">
              Dried, washed-and-failed, or discovered a week later.
            </p>
            <ol className="mt-5 space-y-4">
              {stain.setin.map((s, i) => (
                <li key={i} className="flex gap-4 print-break-avoid">
                  <span className="index-chip mt-1 shrink-0">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-faint">{s.time}</p>
                    <p className="mt-0.5 leading-relaxed">{s.action}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* Fallback */}
          <section aria-labelledby="fallback-h" className="print-break-avoid">
            <h2 id="fallback-h" className="font-display text-step-2 leading-tight">
              Last resort
            </h2>
            <p className="mt-4 max-w-prose leading-relaxed text-ink-soft">{stain.fallback}</p>
          </section>
        </article>

        {/* Sidebar */}
        <aside className="space-y-6 lg:sticky lg:top-6 lg:self-start">
          <div className="rounded-bleed-2 border-l-4 border-wine bg-wine-mist p-5 print-break-avoid">
            <h2 className="index-chip mb-2">Never do this</h2>
            <p className="text-sm leading-relaxed">{stain.warn}</p>
          </div>
          <div className="rounded-bleed-2 bg-paper-deep p-5 print-break-avoid">
            <h2 className="index-chip mb-3">Shopping list</h2>
            <ul className="space-y-1.5 text-sm">
              {stain.tools.length === 0 ? (
                <li className="text-ink-soft">Nothing — this one is about what NOT to use.</li>
              ) : (
                stain.tools.map((t) => (
                  <li key={t} className="flex items-start gap-2">
                    <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-wine" />
                    {t}
                  </li>
                ))
              )}
            </ul>
          </div>
          <div className="no-print rounded-bleed-2 border border-stone-200/70 bg-paper-card p-5">
            <h2 className="index-chip mb-3">In a hurry?</h2>
            <p className="mb-3 text-sm leading-relaxed text-ink-soft">
              The wizard builds this protocol around your exact fabric in three clicks.
            </p>
            <Link
              href="/wizard"
              className="inline-block rounded-bleed-1 bg-wine px-5 py-2.5 text-sm font-medium text-paper transition-all duration-700 ease-[0.25,1,0.5,1] hover:-translate-y-0.5 hover:bg-wine-deep"
            >
              Open the wizard
            </Link>
          </div>
        </aside>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section aria-labelledby="related-h" className="mt-16 border-t border-stone-300/60 pt-10">
          <h2 id="related-h" className="font-display text-step-2 leading-tight">
            Cousins of this stain
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link
                  href={`/stains/${r.slug}`}
                  className="lift-hover group block h-full rounded-bleed-1 border border-stone-200/70 bg-paper-card p-4 hover:shadow-lift"
                >
                  <span className="font-display text-lg italic group-hover:text-wine-deep">{r.name}</span>
                  <span className="mt-1 block line-clamp-2 text-xs leading-relaxed text-ink-faint">
                    {r.verdict}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </div>
  );
}