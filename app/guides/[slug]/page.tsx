import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AdSlot from "@/components/AdSlot";
import Breadcrumbs from "@/components/Breadcrumbs";
import { guides, getGuide } from "@/lib/guides";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.description,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: { title: guide.title, description: guide.description },
  };
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    dateModified: guide.updated,
    author: { "@type": "Organization", name: "Out, Damned Spot!" },
    publisher: { "@type": "Organization", name: "Out, Damned Spot!" },
    mainEntityOfPage: `https://out-damned-spot.vercel.app/guides/${guide.slug}`,
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <Breadcrumbs
        items={[{ name: "Laundry Guides", href: "/guides" }, { name: guide.title }]}
      />
      <header className="mt-6 max-w-prose">
        <p className="index-chip">
          {guide.pillar ? "Pillar guide · " : ""}{guide.readTime} read · Updated{" "}
          <time dateTime={guide.updated}>
            {new Date(guide.updated).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </time>
        </p>
        <h1 className="mt-3 font-display text-step-3 leading-tight">{guide.title}</h1>
        <p className="mt-4 text-step-0 leading-relaxed text-ink-soft">{guide.description}</p>
      </header>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1.5fr_1fr]">
        <article className="space-y-10">
          {guide.sections.map((sec, i) => (
            <section key={i} aria-labelledby={`sec-${i}`} className="print-break-avoid">
              <h2 id={`sec-${i}`} className="font-display text-step-2 leading-tight">
                {sec.heading}
              </h2>
              {sec.paragraphs?.map((p, j) => (
                <p key={j} className="mt-4 max-w-prose leading-relaxed text-ink-soft">
                  {p}
                </p>
              ))}
              {sec.list && (
                <ul className="mt-4 space-y-2.5">
                  {sec.list.map((item, j) => (
                    <li key={j} className="flex gap-3 leading-relaxed">
                      <span aria-hidden="true" className="index-chip mt-0.5 shrink-0">
                        {String(j + 1).padStart(2, "0")}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
              {i === 1 && (
                <div className="mt-8">
                  <AdSlot slot={`GUIDE_${guide.slug.slice(0, 10).toUpperCase()}_MID`} />
                </div>
              )}
            </section>
          ))}

          <aside className="no-print rounded-bleed-2 border-l-4 border-wine bg-wine-mist p-6">
            <h2 className="index-chip mb-2">Dealing with a stain right now?</h2>
            <p className="mb-4 text-sm leading-relaxed">
              Skip the theory. The wizard gives you a minute-by-minute protocol in three clicks.
            </p>
            <Link
              href="/wizard"
              className="inline-block rounded-bleed-1 bg-wine px-5 py-2.5 text-sm font-medium text-paper transition-all duration-700 ease-[0.25,1,0.5,1] hover:-translate-y-0.5 hover:bg-wine-deep"
            >
              Open the wizard
            </Link>
          </aside>
        </article>

        <nav aria-label="On this page" className="no-print lg:sticky lg:top-6 lg:self-start">
          <div className="rounded-bleed-2 bg-paper-deep p-5">
            <h2 className="index-chip mb-3">On this page</h2>
            <ol className="space-y-2 text-sm">
              {guide.sections.map((sec, i) => (
                <li key={i}>
                  <a
                    href={`#sec-${i}`}
                    className="text-ink-soft underline decoration-wine/40 underline-offset-4 hover:text-wine-deep"
                  >
                    {sec.heading}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>
      </div>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }} />
    </div>
  );
}