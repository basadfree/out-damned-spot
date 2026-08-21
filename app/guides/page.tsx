import type { Metadata } from "next";
import Link from "next/link";
import AdSlot from "@/components/AdSlot";
import Breadcrumbs from "@/components/Breadcrumbs";
import { guides } from "@/lib/guides";

export const metadata: Metadata = {
  title: "Laundry Guides",
  description:
    "Pillar guides for laundry and stain care: first aid, water temperature, bleach choices, fabric types, carpet rescue, and the mistakes that make stains permanent.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  const pillars = guides.filter((g) => g.pillar);
  const rest = guides.filter((g) => !g.pillar);

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <Breadcrumbs items={[{ name: "Laundry Guides" }]} />
      <header className="mt-6 max-w-prose">
        <p className="index-chip">The reading room</p>
        <h1 className="mt-2 font-display text-step-3 leading-tight">
          Laundry guides, written like a friend
        </h1>
        <p className="mt-4 text-step-0 leading-relaxed text-ink-soft">
          The wizard fixes today&rsquo;s disaster. These guides make sure
          tomorrow&rsquo;s shirt never needs one.
        </p>
      </header>

      <section aria-labelledby="pillar-h" className="mt-12">
        <h2 id="pillar-h" className="index-chip mb-5">Start here</h2>
        <ul className="grid gap-5 md:grid-cols-2">
          {pillars.map((g) => (
            <li key={g.slug}>
              <Link
                href={`/guides/${g.slug}`}
                className="lift-hover group block h-full rounded-bleed-1 border border-stone-200/70 bg-paper-card p-6 hover:shadow-lift"
              >
                <span className="index-chip">Pillar guide · {g.readTime}</span>
                <h3 className="mt-2 font-display text-2xl italic leading-snug group-hover:text-wine-deep">
                  {g.title}
                </h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{g.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="my-12">
        <AdSlot slot="GUIDES_MID" />
      </div>

      <section aria-labelledby="more-h">
        <h2 id="more-h" className="index-chip mb-5">More reading</h2>
        <ul className="space-y-4">
          {rest.map((g) => (
            <li key={g.slug}>
              <Link
                href={`/guides/${g.slug}`}
                className="lift-hover group grid gap-2 rounded-bleed-1 border border-stone-200/70 bg-paper-card p-5 hover:shadow-lift sm:grid-cols-[1.5fr_1fr] sm:items-baseline"
              >
                <h3 className="font-display text-xl italic leading-snug group-hover:text-wine-deep">
                  {g.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-soft">{g.description}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}