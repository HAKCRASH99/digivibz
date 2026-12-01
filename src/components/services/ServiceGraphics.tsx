import type { ServiceCategoryId } from '../../data/servicesContent';

type GlyphProps = {
  category: ServiceCategoryId;
  className?: string;
  /** Stroke weight in the 100×100 viewBox — raise it for very small renders. */
  weight?: number;
};

const common = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

/**
 * Hand-drawn line-art marks, one per discipline. Used as faint card
 * watermarks and in the index header so the grid reads like a field guide
 * instead of a widget dashboard.
 */
export function CategoryGlyph({ category, className, weight = 2 }: GlyphProps) {
  if (category === 'growth') {
    return (
      <svg viewBox="0 0 100 100" strokeWidth={weight} className={className} {...common}>
        <circle cx="41" cy="59" r="25" />
        <circle cx="41" cy="59" r="14" strokeDasharray="3 4" />
        <circle cx="41" cy="59" r="3.2" fill="currentColor" stroke="none" />
        <path d="M41 59 79 21" />
        <path d="M61 21h18v18" />
        <path d="M18 86c18 4 30-2 40-8" strokeDasharray="2 6" opacity=".65" />
        <path d="M86 46v8M82 50h8" opacity=".7" />
      </svg>
    );
  }

  if (category === 'creative') {
    return (
      <svg viewBox="0 0 100 100" strokeWidth={weight} className={className} {...common}>
        <path d="M24 78 37 42 71 18l11 11-24 34z" />
        <path d="M37 42l21 21" />
        <path d="M31 60l9 9-8 12-13 3 3-13z" />
        <path d="M77 48v9M72.5 52.5h9" />
        <path d="M18 34v7M14.5 37.5h7" opacity=".7" />
        <path d="M21 68c-6 4-9 9-10 15" strokeDasharray="2 6" opacity=".6" />
      </svg>
    );
  }

  if (category === 'web') {
    return (
      <svg viewBox="0 0 100 100" strokeWidth={weight} className={className} {...common}>
        <rect x="16" y="22" width="68" height="52" rx="4" />
        <path d="M16 34h68" />
        <path d="M23 28h.01M28 28h.01M33 28h.01" strokeWidth="2.6" />
        <path d="M27 46h26M27 54h18" opacity=".75" />
        <path d="M56 58l17 7-7 2.5-2.5 7z" fill="currentColor" stroke="none" />
        <path d="M24 82h34" strokeDasharray="2 6" opacity=".6" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 100 100" strokeWidth={weight} className={className} {...common}>
      <path d="M50 16l28 9v24c0 18-12 30-28 36-16-6-28-18-28-36V25z" />
      <path d="M38 51l9 9 17-20" />
      <path d="M50 89v-8" strokeDasharray="2 5" opacity=".6" />
      <path d="M84 24v7M80.5 27.5h7" opacity=".65" />
    </svg>
  );
}

/** Faint topographic backdrop for the strategy board. */
export function RouteMapBackdrop({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 620"
      preserveAspectRatio="none"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1" strokeLinecap="round">
        <path d="M-40 150c180-70 300 60 520-10s360-80 760 10" strokeDasharray="5 9" opacity=".35" className="dz-map-flow" />
        <path d="M-40 235c220-70 340 80 570 6s420-70 720 30" opacity=".22" />
        <path d="M-40 440c200-80 330 60 560-6s410-60 730 26" strokeDasharray="6 10" opacity=".3" />
        <path d="M-40 520c240-60 380 70 610-4s380-70 700 20" opacity=".16" />
        <circle cx="1010" cy="128" r="86" strokeDasharray="2 7" opacity=".3" />
        <circle cx="1010" cy="128" r="56" opacity=".16" />
        <circle cx="150" cy="470" r="64" strokeDasharray="2 7" opacity=".25" />
        <path d="M96 92l14 14M110 92l-14 14" opacity=".4" />
        <path d="M1104 452l14 14M1118 452l-14 14" opacity=".4" />
        <path d="M890 74l10 10M900 74l-10 10" opacity=".3" />
        <path d="M240 560l10 10M250 560l-10 10" opacity=".3" />
      </g>
      <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity=".5">
        <path d="M1020 250c30 26 44 54 40 88" strokeDasharray="3 8" />
        <path d="M1016 250l4-8 5 8" />
      </g>
    </svg>
  );
}

/** Drawn compass rose — a small "field notes" flourish. */
export function CompassRose({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      className={className}
      aria-hidden="true"
    >
      <circle cx="60" cy="60" r="38" strokeWidth="1" strokeDasharray="2 6" />
      <circle cx="60" cy="60" r="26" strokeWidth="1" />
      <path d="M60 14l6.5 40L60 106 53.5 54z" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M14 60l40 6.5L106 60 54 53.5z" strokeWidth="1" strokeLinejoin="round" opacity=".8" />
      <circle cx="60" cy="60" r="2.6" fill="currentColor" stroke="none" />
      <text
        x="60"
        y="10"
        textAnchor="middle"
        fontSize="7"
        fill="currentColor"
        stroke="none"
        fontFamily="'IBM Plex Mono', monospace"
        letterSpacing="1"
      >
        N
      </text>
    </svg>
  );
}

/** Loose hand-drawn arrow used in the gaps between route stations. */
export function SketchArrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 44 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 13c11-5 25-6 37-1" />
      <path d="M33 6l7 6-8 5" />
    </svg>
  );
}
