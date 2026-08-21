"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { allStains, categories, type StainCategory } from "@/lib/stains";

export default function StainIndex({ initialQuery = "" }: { initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [cat, setCat] = useState<StainCategory | "All">("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allStains
      .filter((s) => cat === "All" || s.category === cat)
      .filter(
        (s) =>
          !q ||
          s.name.toLowerCase().includes(q) ||
          (s.alsoKnown ?? "").toLowerCase().includes(q)
      )
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [query, cat]);

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <label htmlFor="stain-search" className="sr-only">
          Search stains by name
        </label>
        <input
          id="stain-search"
          type="search"
          defaultValue={initialQuery}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search: wine, blood, turmeric…"
          className="w-full rounded-bleed-2 border border-stone-300 bg-paper-card px-4 py-3 placeholder:text-ink-faint focus:border-wine sm:max-w-md"
        />
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-ink-faint" role="status">
          {filtered.length} of {allStains.length}
        </p>
      </div>

      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Filter by category">
        {(["All", ...categories] as const).map((c) => (
          <li key={c}>
            <button
              type="button"
              onClick={() => setCat(c as StainCategory | "All")}
              aria-pressed={cat === c}
              className={`rounded-bleed-3 border px-3.5 py-1.5 text-sm transition-colors duration-300 ${
                cat === c
                  ? "border-wine bg-wine text-paper"
                  : "border-stone-200/70 hover:border-wine hover:text-wine-deep"
              }`}
            >
              {c}
            </button>
          </li>
        ))}
      </ul>

      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((s) => (
          <li key={s.slug}>
            <Link
              href={`/stains/${s.slug}`}
              className="lift-hover group flex h-full flex-col rounded-bleed-1 border border-stone-200/70 bg-paper-card p-4 hover:shadow-lift"
            >
              <span className="index-chip text-[0.65rem]">{s.category}</span>
              <span className="mt-1 font-display text-lg italic leading-snug group-hover:text-wine-deep">
                {s.name}
              </span>
              <span className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink-faint">
                {s.verdict}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {filtered.length === 0 && (
        <p className="mt-10 text-center text-sm text-ink-soft">
          Nothing matches &ldquo;{query}&rdquo;. Try a shorter word — or ask the{" "}
          <Link href="/wizard" className="underline decoration-wine underline-offset-4">wizard</Link>.
        </p>
      )}
    </div>
  );
}