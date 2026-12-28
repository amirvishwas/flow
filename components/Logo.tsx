export function Logo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const textSize = size === "lg" ? "text-3xl" : size === "sm" ? "text-lg" : "text-xl";
  const boxSize =
    size === "lg"
      ? "h-10 w-10 rounded-[12px]"
      : size === "sm"
        ? "h-7 w-7 rounded-[9px]"
        : "h-8 w-8 rounded-[10px]";
  const iconSize = size === "lg" ? 20 : size === "sm" ? 14 : 16;

  return (
    <span className="inline-flex items-center gap-2.5">
      <span className={`grid shrink-0 place-items-center border border-white/15 bg-white/[0.06] ${boxSize}`}>
        <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none" aria-hidden>
          <circle cx="6.5" cy="6.5" r="2.5" stroke="white" strokeWidth="2.2" />
          <circle cx="17.5" cy="6.5" r="2.5" stroke="white" strokeWidth="2.2" />
          <circle cx="17.5" cy="17.5" r="2.5" stroke="white" strokeWidth="2.2" />
          <path
            d="M9 6.5H15M6.5 9v5.5a3 3 0 0 0 3 3H15"
            stroke="white"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className={`font-semibold tracking-tight text-white ${textSize}`}>
        flow<span className="lavender-text-gradient">mint</span><span className="text-lavender">.</span>
      </span>
    </span>
  );
}
