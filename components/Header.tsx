import Link from "next/link";
import StainSigil from "@/components/StainSigil";

const links = [
  { href: "/wizard", label: "Stain Wizard" },
  { href: "/stains", label: "Stains A–Z" },
  { href: "/guides", label: "Laundry Guides" },
  { href: "/about", label: "About" },
];

export default function Header() {
  return (
    <header className="relative z-50 border-b border-stone-300/60 bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4">
        <Link
          href="/"
          className="group flex items-center gap-3"
          aria-label="Out Damned Spot — home"
        >
          <StainSigil className="h-9 w-9 text-wine transition-transform duration-700 ease-[0.25,1,0.5,1] group-hover:rotate-6" />
          <span className="font-display text-xl italic leading-none">
            Out, Damned Spot<span className="not-italic text-wine">!</span>
          </span>
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-1">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-bleed-3 px-3 py-2 text-sm font-medium text-ink-soft transition-colors duration-300 ease-[0.25,1,0.5,1] hover:bg-wine-mist hover:text-wine-deep"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}