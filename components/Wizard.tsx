"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { allStains, searchStains, type Stain } from "@/lib/stains";
import { fabrics, getFabric } from "@/lib/fabrics";

type Age = "fresh" | "setin";

const ageLabels: Record<Age, string> = {
  fresh: "Fresh — minutes old",
  setin: "Dried / set-in",
};

function adjustSteps(
  steps: Stain["fresh"],
  fabricSlug: string
): Stain["fresh"] {
  const fabric = getFabric(fabricSlug);
  if (!fabric) return steps;
  if (fabric.heat === "cool") {
    return steps.map((s) => ({
      ...s,
      action: s.action
        .replace(/warm water/gi, "cool water")
        .replace(/hot wash/gi, "cool gentle wash")
        .replace(/wash warm/gi, "wash cool")
        .replace(/wash hot/gi, "wash cool"),
    }));
  }
  return steps;
}

export default function Wizard() {
  const [step, setStep] = useState(0);
  const [query, setQuery] = useState("");
  const [stain, setStain] = useState<Stain | null>(null);
  const [fabric, setFabric] = useState<string | null>(null);
  const [age, setAge] = useState<Age | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const results = useMemo(() => searchStains(query).slice(0, 12), [query]);

  const focusPanel = () => {
    requestAnimationFrame(() => panelRef.current?.focus());
  };

  const pickStain = (s: Stain) => {
    setStain(s);
    setStep(1);
    focusPanel();
  };
  const pickFabric = (slug: string) => {
    setFabric(slug);
    setStep(2);
    focusPanel();
  };
  const pickAge = (a: Age) => {
    setAge(a);
    setStep(3);
    focusPanel();
  };

  const reset = () => {
    setStep(0);
    setQuery("");
    setStain(null);
    setFabric(null);
    setAge(null);
    focusPanel();
  };

  const chosenFabric = fabric ? getFabric(fabric) : null;
  const steps =
    stain && fabric ? adjustSteps(age === "fresh" ? stain.fresh : stain.setin, fabric) : [];

  return (
    <div className="rounded-bleed-1 border border-stone-300/60 bg-paper-card p-6 shadow-lift sm:p-10">
      <div
        ref={panelRef}
        tabIndex={-1}
        aria-live="polite"
        className="outline-none"
      >
        {step === 0 && (
          <fieldset>
            <legend className="index-chip mb-2">Step 1 of 3</legend>
            <h2 className="font-display text-step-2 leading-tight">
              What spilled?
            </h2>
            <label htmlFor="wizard-search" className="sr-only">
              Search stains
            </label>
            <input
              id="wizard-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Wine, coffee, grass, ink…"
              className="mt-5 w-full rounded-bleed-2 border border-stone-300 bg-paper px-4 py-3 text-base placeholder:text-ink-faint focus:border-wine"
              autoComplete="off"
            />
            <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((s) => (
                <li key={s.slug}>
                  <button
                    type="button"
                    onClick={() => pickStain(s)}
                    className="w-full rounded-bleed-3 border border-stone-200/70 bg-paper px-4 py-3 text-left transition-all duration-700 ease-[0.25,1,0.5,1] hover:-translate-y-0.5 hover:border-wine hover:bg-wine-mist"
                  >
                    <span className="block font-medium">{s.name}</span>
                    <span className="block text-xs text-ink-faint">{s.category}</span>
                  </button>
                </li>
              ))}
              {results.length === 0 && (
                <li className="col-span-full py-6 text-center text-sm text-ink-soft">
                  No stain by that name — try &ldquo;wine&rdquo;, &ldquo;oil&rdquo; or{" "}
                  <Link href="/stains" className="underline decoration-wine underline-offset-4">
                    browse the full index
                  </Link>
                  .
                </li>
              )}
            </ul>
          </fieldset>
        )}

        {step === 1 && (
          <fieldset>
            <legend className="index-chip mb-2">Step 2 of 3</legend>
            <h2 className="font-display text-step-2 leading-tight">
              What&rsquo;s it on?
            </h2>
            <p className="mt-2 text-sm text-ink-soft">
              Treating <strong>{stain?.name}</strong>. The fabric decides how
              aggressive we can be.
            </p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {fabrics.map((f) => (
                <li key={f.slug}>
                  <button
                    type="button"
                    onClick={() => pickFabric(f.slug)}
                    className="w-full rounded-bleed-3 border border-stone-200/70 bg-paper px-4 py-3 text-left transition-all duration-700 ease-[0.25,1,0.5,1] hover:-translate-y-0.5 hover:border-wine hover:bg-wine-mist"
                  >
                    <span className="block font-medium">{f.name}</span>
                    <span className="block text-xs text-ink-faint">{f.blurb}</span>
                  </button>
                </li>
              ))}
            </ul>
          </fieldset>
        )}

        {step === 2 && (
          <fieldset>
            <legend className="index-chip mb-2">Step 3 of 3</legend>
            <h2 className="font-display text-step-2 leading-tight">
              How old is the stain?
            </h2>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {(Object.keys(ageLabels) as Age[]).map((a) => (
                <li key={a}>
                  <button
                    type="button"
                    onClick={() => pickAge(a)}
                    className="w-full rounded-bleed-3 border border-stone-200/70 bg-paper px-4 py-4 text-left transition-all duration-700 ease-[0.25,1,0.5,1] hover:-translate-y-0.5 hover:border-wine hover:bg-wine-mist"
                  >
                    <span className="block font-medium">{ageLabels[a]}</span>
                  </button>
                </li>
              ))}
            </ul>
          </fieldset>
        )}

        {step === 3 && stain && chosenFabric && (
          <article>
            <p className="index-chip mb-2">Your rescue protocol</p>
            <h2 className="font-display text-step-2 leading-tight">
              {stain.name} on {chosenFabric.name}{" "}
              <span className="text-wine">({age === "fresh" ? "fresh" : "set-in"})</span>
            </h2>

            <p className="mt-4 max-w-prose text-step-0 leading-relaxed text-ink-soft">
              {stain.verdict}
            </p>

            <div className="mt-6 grid gap-8 md:grid-cols-[1.5fr_1fr]">
              <div>
                <h3 className="index-chip mb-3">The protocol</h3>
                <ol className="space-y-4">
                  {steps.map((s, i) => (
                    <li key={i} className="flex gap-4 print-break-avoid">
                      <span className="index-chip mt-1 shrink-0">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-faint">
                          {s.time}
                        </p>
                        <p className="mt-0.5 leading-relaxed">{s.action}</p>
                        {s.note && (
                          <p className="mt-1 text-sm italic text-ink-soft">{s.note}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ol>

                <h3 className="index-chip mb-3 mt-8">If it doesn&rsquo;t work</h3>
                <p className="max-w-prose leading-relaxed text-ink-soft">{stain.fallback}</p>
              </div>

              <aside className="space-y-6">
                <div className="rounded-bleed-2 bg-paper-deep p-5">
                  <h3 className="index-chip mb-3">You&rsquo;ll need</h3>
                  <ul className="space-y-1.5 text-sm">
                    {stain.tools.map((t) => (
                      <li key={t} className="flex items-start gap-2">
                        <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-wine" />
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-bleed-2 border-l-4 border-wine bg-wine-mist p-5">
                  <h3 className="index-chip mb-2">Before anything else</h3>
                  <p className="text-sm leading-relaxed">{stain.warn}</p>
                </div>
                <div className="rounded-bleed-2 bg-paper-deep p-5">
                  <h3 className="index-chip mb-2">Fabric note</h3>
                  <p className="text-sm leading-relaxed text-ink-soft">{chosenFabric.note}</p>
                </div>
              </aside>
            </div>

            <div className="no-print mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={reset}
                className="rounded-bleed-1 bg-wine px-6 py-3 font-medium text-paper transition-all duration-700 ease-[0.25,1,0.5,1] hover:-translate-y-0.5 hover:bg-wine-deep"
              >
                Rescue another stain
              </button>
              <Link
                href={`/stains/${stain.slug}`}
                className="underline decoration-wine/60 underline-offset-4 hover:text-wine-deep"
              >
                Read the full {stain.name.toLowerCase()} guide →
              </Link>
            </div>
          </article>
        )}
      </div>

      {/* progress dots */}
      <ol className="no-print mt-8 flex items-center gap-2" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <li
            key={i}
            className={`h-1.5 rounded-full transition-all duration-700 ease-[0.25,1,0.5,1] ${
              i === step ? "w-8 bg-wine" : i < step ? "w-4 bg-wine/50" : "w-4 bg-stone-300"
            }`}
          />
        ))}
      </ol>
    </div>
  );
}