export default function StainSigil({
  className = "",
  label = "Out Damned Spot",
}: {
  className?: string;
  label?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={className}
      focusable="false"
    >
      <path
        fill="currentColor"
        d="M32 4c8 10 14 16 14 24 0 8-6 12-14 12S18 36 18 28c0-8 6-14 14-24Z"
      />
      <path
        fill="currentColor"
        d="M46 34c7 2 10 7 8 11-2 3-8 3-12-1 2-3 3-6 4-10Z"
        opacity=".7"
      />
      <path
        fill="currentColor"
        d="M16 36c-6 0-9 4-7 7 1 3 6 4 10 2 0-3 0-6-3-9Z"
        opacity=".7"
      />
      <circle cx="50" cy="50" r="2.4" fill="currentColor" opacity=".55" />
      <circle cx="10" cy="50" r="1.8" fill="currentColor" opacity=".5" />
      <circle cx="56" cy="20" r="1.6" fill="currentColor" opacity=".4" />
    </svg>
  );
}