import Link from "next/link";

export default function Breadcrumbs({
  items,
}: {
  items: { name: string; href?: string }[];
}) {
  const crumbs = [
    { name: "Home", href: "/" },
    ...items,
  ];
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      ...(c.href ? { item: `https://out-damned-spot.vercel.app${c.href}` } : {}),
    })),
  };
  return (
    <nav aria-label="Breadcrumb" className="no-print">
      <ol className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-faint">
        {crumbs.map((c, i) => (
          <li key={c.name} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden="true">/</span>}
            {c.href ? (
              <Link
                href={c.href}
                className="underline decoration-wine/40 underline-offset-4 hover:text-wine-deep"
              >
                {c.name}
              </Link>
            ) : (
              <span aria-current="page" className="text-ink-soft">{c.name}</span>
            )}
          </li>
        ))}
      </ol>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }}
      />
    </nav>
  );
}