import type { BlogCoverVariant } from "@/data/blogs";

interface BlogCoverProps {
  variant: BlogCoverVariant;
  featured?: boolean;
}

export function BlogCover({ variant, featured = false }: BlogCoverProps) {
  if (featured || variant === "orbital") {
    return (
      <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-xl border border-border bg-surface-elevated">
        <svg
          className="h-full w-full text-accent"
          viewBox="0 0 400 250"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <circle
            cx="200"
            cy="125"
            r="76"
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeWidth="1.25"
            strokeDasharray="4 6"
          />
          <ellipse
            cx="200"
            cy="125"
            rx="124"
            ry="44"
            transform="rotate(-18 200 125)"
            stroke="currentColor"
            strokeOpacity="0.34"
            strokeWidth="1.25"
          />
          <ellipse
            cx="200"
            cy="125"
            rx="124"
            ry="44"
            transform="rotate(24 200 125)"
            stroke="currentColor"
            strokeOpacity="0.26"
            strokeWidth="1.25"
          />
          <circle
            cx="200"
            cy="125"
            r="18"
            fill="currentColor"
            fillOpacity="0.18"
            stroke="currentColor"
            strokeOpacity="0.6"
            strokeWidth="1.5"
          />
          <circle cx="298" cy="96" r="5" fill="currentColor" fillOpacity="0.85" />
          <circle cx="104" cy="154" r="4" fill="currentColor" fillOpacity="0.65" />
        </svg>
        <span className="absolute left-3 top-3 rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[11px] font-medium text-muted">
          Cover Placeholder
        </span>
      </div>
    );
  }

  return (
    <div className="flex aspect-[16/9] items-center justify-center overflow-hidden rounded-xl border border-border bg-surface-elevated">
      {variant === "nodes" && (
        <svg
          className="h-full w-full text-accent"
          viewBox="0 0 320 180"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <circle cx="96" cy="90" r="28" stroke="currentColor" strokeOpacity="0.32" strokeWidth="1.25" />
          <circle cx="224" cy="64" r="18" stroke="currentColor" strokeOpacity="0.32" strokeWidth="1.25" />
          <circle cx="224" cy="122" r="18" stroke="currentColor" strokeOpacity="0.32" strokeWidth="1.25" />
          <line x1="122" y1="82" x2="206" y2="66" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.25" />
          <line x1="122" y1="98" x2="206" y2="120" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.25" />
        </svg>
      )}
      {variant === "window" && (
        <svg
          className="h-full w-full text-accent"
          viewBox="0 0 320 180"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <rect x="52" y="38" width="216" height="104" rx="10" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.25" />
          <rect x="72" y="58" width="84" height="24" rx="6" fill="currentColor" fillOpacity="0.14" />
          <rect x="72" y="96" width="176" height="26" rx="6" stroke="currentColor" strokeOpacity="0.32" strokeWidth="1.25" />
        </svg>
      )}
      {variant === "code" && (
        <svg
          className="h-full w-full text-accent"
          viewBox="0 0 320 180"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <path d="M84 64L56 90L84 116" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M236 64L264 90L236 116" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="176" y1="54" x2="144" y2="126" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )}
      {variant === "rings" && (
        <svg
          className="h-full w-full text-accent"
          viewBox="0 0 320 180"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <circle cx="160" cy="90" r="46" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.25" />
          <circle cx="160" cy="90" r="24" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.25" />
          <circle cx="160" cy="90" r="6" fill="currentColor" fillOpacity="0.7" />
        </svg>
      )}
      {variant === "flow" && (
        <svg
          className="h-full w-full text-accent"
          viewBox="0 0 320 180"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <rect x="64" y="54" width="60" height="72" rx="8" stroke="currentColor" strokeOpacity="0.32" strokeWidth="1.25" />
          <rect x="196" y="54" width="60" height="72" rx="8" stroke="currentColor" strokeOpacity="0.32" strokeWidth="1.25" />
          <line x1="124" y1="90" x2="196" y2="90" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 4" />
        </svg>
      )}
      {variant === "lines" && (
        <svg
          className="h-full w-full text-accent"
          viewBox="0 0 320 180"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <line x1="72" y1="62" x2="248" y2="62" stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="72" y1="90" x2="208" y2="90" stroke="currentColor" strokeOpacity="0.28" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="72" y1="118" x2="176" y2="118" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      )}
    </div>
  );
}

