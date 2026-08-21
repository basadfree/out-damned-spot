export default function AdSlot({
  slot,
  label = "Advertisement",
  className = "",
}: {
  slot: string;
  label?: string;
  className?: string;
}) {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  if (!client) {
    return (
      <aside
        aria-label={label}
        className={`no-print flex min-h-[120px] items-center justify-center rounded-bleed-1 border border-dashed border-stone-400/60 bg-paper-card ${className}`}
      >
        <span className="index-chip">{label} · {slot}</span>
      </aside>
    );
  }
  return (
    <aside aria-label={label} className={`no-print ${className}`}>
      <ins
        className="adsbygoogle block"
        style={{ display: "block", minHeight: "120px" }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}