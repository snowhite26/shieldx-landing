/**
 * ShieldX brand components — based on the "Outline" final mark v1.0.
 * Colors: Graphite #141416 | Off-white #F5F5F2 | Emerald #3EA574
 */

interface MarkProps {
  size?: number;
  /** "dark"  → cobalt tones (for dark backgrounds, default)
   *  "light" → cobalt tones (same, works on light too)
   *  "reversed" → off-white paths (for cobalt backgrounds) */
  variant?: "dark" | "light" | "reversed";
  className?: string;
}

/** The chevron / shield-tip mark only — no wordmark. */
export function ShieldXMark({ size = 64, variant = "dark", className }: MarkProps) {
  const isLightBg = variant === "light";
  const isReversed = variant === "reversed";
  const strokeColor = isLightBg ? "#141416" : "#F5F5F2";
  const circleColor = isReversed ? "#F5F5F2" : "#3EA574";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={className}
    >
      <path d="M32 5 L55 12.5 V32 C55 45.5 44.5 55 32 59 C19.5 55 9 45.5 9 32 V12.5 Z" fill="none" stroke={strokeColor} strokeWidth="3" strokeLinejoin="round"/>
      <path d="M23 23 L41 41" stroke={strokeColor} strokeWidth="3" strokeLinecap="round"/>
      <path d="M41 23 L23 41" stroke={strokeColor} strokeWidth="3" strokeLinecap="round"/>
      <circle cx="32" cy="32" r="2.4" fill={circleColor}/>
    </svg>
  );
}

interface LockupProps {
  markSize?: number;
  wordmarkSize?: number;
  markVariant?: "dark" | "light" | "reversed";
  /** "on-dark" → offwhite text | "on-light" → graphite text */
  colorScheme?: "on-dark" | "on-light";
  gap?: number;
  className?: string;
}

/** Primary lockup: chevron mark + "ShieldX" wordmark side by side. */
export function ShieldXLockup({
  markSize = 64,
  wordmarkSize = 52,
  colorScheme = "on-dark",
  markVariant = "dark",
  gap = 20,
  className,
}: LockupProps) {
  const textColor = colorScheme === "on-dark" ? "#F5F5F2" : "#141416";
  const xColor = colorScheme === "on-dark" ? (markVariant === "reversed" ? "#F5F5F2" : "#3EA574") : "#3EA574"; 

  return (
    <div
      className={className}
      style={{
        display: "flex",
        alignItems: "center",
        gap,
        fontFamily: '"Inter Tight", Inter, system-ui, sans-serif',
      }}
    >
      <ShieldXMark size={markSize} variant={markVariant} />
      <span
        style={{
          fontSize: wordmarkSize,
          fontWeight: 500,
          letterSpacing: "-0.03em",
          lineHeight: 1,
          color: textColor,
          display: "flex",
          alignItems: "baseline",
        }}
      >
        Shield
        <span style={{ fontWeight: 700, color: xColor }}>X</span>
      </span>
    </div>
  );
}
