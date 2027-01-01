"use client";

import * as React from "react";

export function BuddyLogo() {
  const containerRef = React.useRef<HTMLSpanElement>(null);
  const [eyeOffset, setEyeOffset] = React.useState({ x: 0, y: 0 });
  const [blinking, setBlinking] = React.useState(false);

  React.useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const canHover = window.matchMedia("(pointer: fine)").matches;

    const handlePointerMove = (event: PointerEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = event.clientX - centerX;
      const dy = event.clientY - centerY;
      const angle = Math.atan2(dy, dx);
      const distance = Math.min(1, Math.hypot(dx, dy) / 220);

      setEyeOffset({
        x: Math.cos(angle) * distance * 3.4,
        y: Math.sin(angle) * distance * 2.2,
      });
    };

    const handlePointerLeave = () => {
      setEyeOffset({ x: 0, y: 0 });
    };

    if (canHover) {
      window.addEventListener("pointermove", handlePointerMove, {
        passive: true,
      });
      document.addEventListener("pointerleave", handlePointerLeave);
    }

    let blinkTimeout: number | undefined;
    const blinkInterval = window.setInterval(() => {
      setBlinking(true);
      blinkTimeout = window.setTimeout(() => setBlinking(false), 140);
    }, 4400);

    return () => {
      if (canHover) {
        window.removeEventListener("pointermove", handlePointerMove);
        document.removeEventListener("pointerleave", handlePointerLeave);
      }
      window.clearInterval(blinkInterval);
      if (blinkTimeout) window.clearTimeout(blinkTimeout);
    };
  }, []);

  return (
    <span
      ref={containerRef}
      aria-hidden="true"
      className="group inline-flex h-9 w-9 items-center justify-center rounded-xl bg-accent shadow-sm transition-transform duration-200 hover:scale-105"
    >
      <svg
        viewBox="0 0 36 36"
        className="h-7 w-7 overflow-visible"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        {/* Rounded pill buddy body */}
        <g
          style={{
            transform: `translate(${eyeOffset.x * 0.25}px, ${eyeOffset.y * 0.25}px)`,
            transition: "transform 160ms ease-out",
          }}
        >
          <rect
            x="5"
            y="8.5"
            width="26"
            height="19"
            rx="9.5"
            fill="#F5F1FF"
          />
        </g>

        {/* Cursor-tracking blinking eyes */}
        <g
          style={{
            transform: `translate(${eyeOffset.x}px, ${eyeOffset.y}px)`,
            transition: "transform 110ms ease-out",
          }}
        >
          <ellipse
            cx="14.5"
            cy="18"
            rx="2.2"
            ry={blinking ? 0.35 : 2.2}
            fill="#1C132A"
            style={{ transition: "ry 90ms ease-in-out" }}
          />
          <ellipse
            cx="21.5"
            cy="18"
            rx="2.2"
            ry={blinking ? 0.35 : 2.2}
            fill="#1C132A"
            style={{ transition: "ry 90ms ease-in-out" }}
          />
        </g>
      </svg>
    </span>
  );
}

