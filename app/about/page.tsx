import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "About",
  description:
    "Out, Damned Spot! is a stain-removal first-aid kit built after one ruined linen shirt and one too many internet hacks that made things worse.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-12">
      <Breadcrumbs items={[{ name: "About" }]} />
      <header className="mt-6">
        <p className="index-chip">The confession</p>
        <h1 className="mt-2 font-display text-step-3 leading-tight">
          Why this site exists
        </h1>
      </header>

      <div className="mt-10 space-y-6 leading-relaxed text-ink-soft [&>p]:max-w-prose">
        <p className="dropcap text-ink">
          In the autumn of 2019, I poured a full glass of Malbec onto my
          favorite white linen shirt. Not a splash — a glass. And then I did
          everything wrong: hot water, aggressive scrubbing, chlorine bleach,
          and finally a hot dryer that baked the whole experiment into
          permanence.
        </p>
        <p>
          The shirt was fine fabric ruined by bad advice. Every forum said
          something different. Half the hacks contradicted the other half.
          Nobody explained <em>why</em> — which meant I couldn&rsquo;t reason
          when the recipes failed.
        </p>
        <p>
          Out, Damned Spot! is the site I needed that night. Every protocol
          here starts with the chemistry of the stain — why it grips — because
          once you understand the enemy, the rescue stops being folklore and
          becomes a decision. The wizard exists because at 11pm with wine on
          the tablecloth, you don&rsquo;t want to read an essay. You want
          steps.
        </p>
        <p>
          What you&rsquo;ll find here: {""}
          <Link href="/stains" className="underline decoration-wine/60 underline-offset-4 hover:text-wine-deep">
            over 150 stain guides
          </Link>{" "}
          with real protocols, honest warnings about what can&rsquo;t be fixed,
          and{" "}
          <Link href="/guides" className="underline decoration-wine/60 underline-offset-4 hover:text-wine-deep">
            laundry guides
          </Link>{" "}
          that explain the rules instead of reciting them. No affiliate links
          dressed as advice. No &ldquo;one weird trick.&rdquo; Just what works,
          why it works, and what to do when it doesn&rsquo;t.
        </p>
        <p className="font-display text-xl italic text-ink">
          — Written by someone who still owns the ruined shirt. As a warning.
        </p>
      </div>

      <section aria-labelledby="easter-h" className="mt-14 rounded-bleed-1 border border-stone-300/60 bg-paper-card p-6">
        <h2 id="easter-h" className="index-chip mb-2">For the curious</h2>
        <p className="text-sm leading-relaxed text-ink-soft">
          The name is Lady Macbeth&rsquo;s sleepwalking line from Macbeth,
          Act V: <em>&ldquo;Out, damned spot! Out, I say!&rdquo;</em> She
          scrubbed a spot that wasn&rsquo;t there. Yours is real — and unlike
          hers, yours leaves. That&rsquo;s the whole philosophy of this site in
          one sentence.
        </p>
      </section>
    </div>
  );
}