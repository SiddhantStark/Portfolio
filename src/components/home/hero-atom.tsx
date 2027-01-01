"use client";

import * as React from "react";

export function HeroAtom() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [offset, setOffset] = React.useState({ x: 0, y: 0 });

  React.useEffect(() => {
    const canHover = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!canHover || prefersReduced) {
      return;
    }

    const handlePointerMove = (event: PointerEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const normX = Math.max(-1, Math.min(1, (event.clientX - centerX) / 420));
      const normY = Math.max(-1, Math.min(1, (event.clientY - centerY) / 420));
      setOffset({ x: normX * 10, y: normY * 10 });
    };

    const handlePointerLeave = () => {
      setOffset({ x: 0, y: 0 });
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerleave", handlePointerLeave);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="pointer-events-none relative flex h-64 w-64 select-none items-center justify-center"
      aria-hidden="true"
    >
      <svg
        className="h-64 w-64 overflow-visible text-accent"
        viewBox="0 0 280 280"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <radialGradient id="heroOrbitalGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.2" />
            <stop offset="65%" stopColor="currentColor" stopOpacity="0.06" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="140" cy="140" r="124" fill="url(#heroOrbitalGlow)" />
        <circle
          cx="140"
          cy="140"
          r="102"
          stroke="currentColor"
          strokeOpacity="0.26"
          strokeWidth="1"
          strokeDasharray="4 6"
          className="origin-center motion-safe:animate-orbit-slow"
          style={{ transformOrigin: "140px 140px" }}
        />

        {/* Orbit Ring 1 (Clockwise) */}
        <g
          className="motion-safe:animate-orbit-slow"
          style={{ transformOrigin: "140px 140px" }}
        >
          <ellipse
            cx="140"
            cy="140"
            rx="112"
            ry="44"
            transform="rotate(-28 140 140)"
            stroke="currentColor"
            strokeOpacity="0.44"
            strokeWidth="1.25"
          />
          <circle cx="238" cy="88" r="4.5" fill="currentColor" />
          <circle cx="42" cy="192" r="3" fill="currentColor" fillOpacity="0.7" />
        </g>

        {/* Orbit Ring 2 (Counter-Clockwise) */}
        <g
          className="motion-safe:animate-orbit-medium"
          style={{ transformOrigin: "140px 140px" }}
        >
          <ellipse
            cx="140"
            cy="140"
            rx="112"
            ry="44"
            transform="rotate(32 140 140)"
            stroke="currentColor"
            strokeOpacity="0.36"
            strokeWidth="1.25"
          />
          <circle cx="234" cy="198" r="4" fill="currentColor" fillOpacity="0.9" />
          <circle cx="46" cy="82" r="3.5" fill="currentColor" fillOpacity="0.75" />
        </g>

        {/* Inner Core Depth Layer with gentle pointer response */}
        <g
          style={{
            transform: `translate(${offset.x}px, ${offset.y}px)`,
            transition: "transform 220ms ease-out",
          }}
        >
          <g
            className="motion-safe:animate-orbit-fast"
            style={{ transformOrigin: "140px 140px" }}
          >
            <circle
              cx="140"
              cy="140"
              r="46"
              stroke="currentColor"
              strokeOpacity="0.4"
              strokeWidth="1.25"
            />
            <path
              d="M140 94 L184 126 L167 177 L113 177 L96 126 Z"
              stroke="currentColor"
              strokeOpacity="0.3"
              strokeWidth="1"
            />
            <circle cx="140" cy="94" r="4.5" fill="currentColor" />
            <circle
              cx="184"
              cy="126"
              r="3.5"
              fill="currentColor"
              fillOpacity="0.85"
            />
            <circle
              cx="113"
              cy="177"
              r="3.5"
              fill="currentColor"
              fillOpacity="0.85"
            />
          </g>

          {/* Nucleus */}
          <circle
            cx="140"
            cy="140"
            r="15"
            stroke="currentColor"
            strokeOpacity="0.4"
            strokeWidth="1.5"
          />
          <circle cx="140" cy="140" r="8" fill="currentColor" fillOpacity="0.95" />
        </g>
      </svg>
    </div>
  );
}

