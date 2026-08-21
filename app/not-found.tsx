import Link from "next/link";
import StainSigil from "@/components/StainSigil";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-5 py-24 text-center">
      <StainSigil className="h-20 w-20 animate-drip-slow text-wine" />
      <p className="index-chip mt-6">Error 404</p>
      <h1 className="mt-2 font-display text-step-3 leading-tight">
        This spot won&rsquo;t come out.
      </h1>
      <p className="mt-4 max-w-prose leading-relaxed text-ink-soft">
        The page you&rsquo;re looking for was either rescued, renamed, or never
        existed. Unlike most stains, this one is permanent — but the rest of
        the site works.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="rounded-bleed-1 bg-wine px-6 py-3 font-medium text-paper transition-all duration-700 ease-[0.25,1,0.5,1] hover:-translate-y-0.5 hover:bg-wine-deep"
        >
          Back home
        </Link>
        <Link
          href="/wizard"
          className="underline decoration-wine/60 underline-offset-8 hover:text-wine-deep"
        >
          Or rescue a real stain
        </Link>
      </div>
    </div>
  );
}