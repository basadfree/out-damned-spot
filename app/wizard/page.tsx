import type { Metadata } from "next";
import Wizard from "@/components/Wizard";
import AdSlot from "@/components/AdSlot";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Stain Rescue Wizard",
  description:
    "Pick the stain, the fabric, and how old it is. Get a minute-by-minute rescue protocol with tools, warnings, and fallbacks — adjusted for your fabric.",
  alternates: { canonical: "/wizard" },
};

export default function WizardPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      <Breadcrumbs items={[{ name: "Stain Wizard" }]} />
      <header className="mt-6 max-w-prose">
        <p className="index-chip">The signature tool</p>
        <h1 className="mt-2 font-display text-step-3 leading-tight">
          Stain Rescue Wizard
        </h1>
        <p className="mt-4 text-step-0 leading-relaxed text-ink-soft">
          Three questions, one protocol. The wizard adjusts every step to your
          fabric — because the rescue that saves cotton can ruin silk.
        </p>
      </header>
      <div className="mt-10">
        <Wizard />
      </div>
      <div className="mt-10">
        <AdSlot slot="WIZARD_BOTTOM" />
      </div>
    </div>
  );
}