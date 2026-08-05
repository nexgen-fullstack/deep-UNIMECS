"use client";

import { motion } from "framer-motion";
import { ReactNode, useId } from "react";

/**
 * Wraps a card/section with an SVG border that "stitches" itself into
 * place when scrolled into view — a dash-array path animating from
 * fully-hidden to fully-drawn, like a seam being sewn.
 *
 * Pure SVG + Framer Motion (no canvas/WebGL needed), so it's cheap and
 * degrades gracefully: with reduced-motion, the stitching is simply
 * drawn instantly via the whileInView -> initial jump (see globals.css
 * override on animation-duration).
 */
export default function StitchedReveal({
  children,
  className = "",
  radius = 16,
}: {
  children: ReactNode;
  className?: string;
  radius?: number;
}) {
  const id = useId().replace(/:/g, "");

  return (
    <div className={`relative ${className}`}>
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        aria-hidden="true"
      >
        <motion.rect
          x={1}
          y={1}
          width="calc(100% - 2px)"
          height="calc(100% - 2px)"
          rx={radius}
          fill="none"
          stroke="currentColor"
          className="text-thread"
          strokeWidth={1.5}
          strokeDasharray="6 5"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1.1, ease: "easeInOut" }}
        />
      </svg>
      <div className="relative">{children}</div>
    </div>
  );
}
