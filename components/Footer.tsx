import Link from "next/link";
import StainSigil from "@/components/StainSigil";

export default function Footer() {
  return (
    <footer className="border-t border-stone-300/60 bg-paper-deep">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2">
            <StainSigil className="h-6 w-6 text-wine" />
            <span className="font-display text-lg italic">Out, Damned Spot!</span>
          </div>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink-soft">
            A stain-removal first-aid kit for the internet. Every protocol
            written by a human who has ruined exactly one beloved shirt.
          </p>
          <p className="mt-4 font-mono text-[0.7rem] uppercase tracking-[0.18em] text-ink-faint">
            Est. after a bad wine incident · MMXXVI
          </p>
        </div>
        <nav aria-label="Explore">
          <h2 className="index-chip mb-3">Explore</h2>
          <ul className="space-y-2 text-sm">
            <li><Link className="underline decoration-wine/50 underline-offset-4 hover:text-wine-deep" href="/wizard">Stain Rescue Wizard</Link></li>
            <li><Link className="underline decoration-wine/50 underline-offset-4 hover:text-wine-deep" href="/stains">Stain Index A–Z</Link></li>
            <li><Link className="underline decoration-wine/50 underline-offset-4 hover:text-wine-deep" href="/guides">Laundry Guides</Link></li>
            <li><Link className="underline decoration-wine/50 underline-offset-4 hover:text-wine-deep" href="/about">About</Link></li>
          </ul>
        </nav>
        <div>
          <h2 className="index-chip mb-3">In an emergency</h2>
          <p className="text-sm leading-relaxed text-ink-soft">
            Red wine just hit the carpet? Go straight to the wizard. It works
            faster than a Pinterest deep-dive.
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-6xl border-t border-stone-300/60 px-5 py-5 text-xs text-ink-faint">
        © {new Date().getFullYear()} Out, Damned Spot. Written by hand, stained
        with care. No AI-generated laundry advice here.
      </div>
    </footer>
  );
}