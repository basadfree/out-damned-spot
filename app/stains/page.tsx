import type { Metadata } from "next";
import StainIndex from "@/components/StainIndex";
import AdSlot from "@/components/AdSlot";
import Breadcrumbs from "@/components/Breadcrumbs";
import { allStains } from "@/lib/stains";

export const metadata: Metadata = {
  title: "Stain Index A–Z",
  description: `All ${allStains.length} stain removal guides — wine, coffee, blood, ink, grease, grass and everything else that ever met a white shirt. Each with chemistry, protocol, warnings, and fallbacks.`,
  alternates: { canonical: "/stains" },
};

export default function StainsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <Breadcrumbs items={[{ name: "Stains A–Z" }]} />
      <header className="mt-6 max-w-prose">
        <p className="index-chip">The full index</p>
        <h1 className="mt-2 font-display text-step-3 leading-tight">
          Every stain, A to Z
        </h1>
        <p className="mt-4 text-step-0 leading-relaxed text-ink-soft">
          {allStains.length} rescue guides. Each one explains why the stain
          sticks before telling you how to make it leave — because knowing the
          enemy is half the rescue.
        </p>
      </header>
      <div className="mt-10">
        <StainIndex />
      </div>
      <div className="mt-12">
        <AdSlot slot="STAINS_BOTTOM" />
      </div>
    </div>
  );
}