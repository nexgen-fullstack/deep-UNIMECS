"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

/**
 * Signature element for the page: a scroll progress indicator styled as
 * a tailor's cloth tape measure. Instead of a generic bar filling with
 * color, it "unrolls" — tick marks pass by and a running centimeter
 * count ticks up, echoing how a tape measure is actually read.
 *
 * Ticks are drawn once (100 of them) and revealed via clip-path so we
 * avoid re-rendering DOM nodes on every scroll frame.
 */
export default function MeasuringTapeProgress() {
  const { scrollYProgress } = useScroll();
  const smoothed = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.3,
  });

  const clipPercent = useTransform(smoothed, (v) => `${Math.min(v * 100, 100)}%`);
  const [cm, setCm] = useState(0);

  useEffect(() => {
    const unsub = smoothed.on("change", (v) => {
      setCm(Math.round(v * 300)); // page mapped to a 300cm tape, tailor-scale
    });
    return unsub;
  }, [smoothed]);

  const ticks = Array.from({ length: 100 });

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 h-6 bg-char border-b border-thread/30"
      role="progressbar"
      aria-label="Reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(scrollYProgress.get() * 100)}
    >
      {/* unread tape: dim ticks */}
      <div className="absolute inset-0 flex items-end px-1 opacity-30">
        {ticks.map((_, i) => (
          <span
            key={i}
            className="flex-1 border-l border-parchment/40"
            style={{ height: i % 10 === 0 ? "100%" : i % 5 === 0 ? "60%" : "35%" }}
          />
        ))}
      </div>

      {/* read tape: brass ticks, revealed by clip-path as you scroll */}
      <motion.div
        className="absolute inset-0 flex items-end px-1"
        style={{ clipPath: `inset(0 calc(100% - ${clipPercent}) 0 0)` }}
      >
        {ticks.map((_, i) => (
          <span
            key={i}
            className="flex-1 border-l border-brass"
            style={{ height: i % 10 === 0 ? "100%" : i % 5 === 0 ? "60%" : "35%" }}
          />
        ))}
      </motion.div>

      {/* needle + running measurement */}
      <motion.div
        className="absolute top-0 -translate-x-1/2 flex flex-col items-center"
        style={{ left: clipPercent }}
      >
        <span className="mt-6 rounded bg-brass px-1.5 py-0.5 font-mono text-[10px] font-semibold text-ink shadow-sm">
          {cm}cm
        </span>
      </motion.div>
    </div>
  );
}
