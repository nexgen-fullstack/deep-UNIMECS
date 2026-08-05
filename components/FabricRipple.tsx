"use client";

import { useEffect, useRef } from "react";

/**
 * Lightweight canvas ripple: on pointer move over the image, draws
 * concentric sine-distorted rings that fade out, simulating fabric
 * settling after being brushed by a hand. No WebGL dependency — a
 * 2D canvas keeps this fast and avoids a Three.js bundle for one effect.
 *
 * Renders the image via CSS background on the wrapping div so the
 * canvas only needs to own the distortion overlay, not the pixels.
 */
export default function FabricRipple({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const ripples = useRef<{ x: number; y: number; r: number; life: number }[]>([]);
  const reduceMotion = useRef(false);

  useEffect(() => {
    reduceMotion.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const canvas = canvasRef.current;
    if (!canvas || reduceMotion.current) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf: number;
    const resize = () => {
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ripples.current = ripples.current.filter((r) => r.life > 0);
      for (const r of ripples.current) {
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(201, 162, 39, ${r.life * 0.35})`; // brass, fading
        ctx.lineWidth = 1.5;
        ctx.stroke();
        r.r += 2.2;
        r.life -= 0.02;
      }
      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduceMotion.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    ripples.current.push({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      r: 4,
      life: 1,
    });
    if (ripples.current.length > 40) ripples.current.shift();
  };

  return (
    <div
      className={`relative overflow-hidden bg-cover bg-center ${className}`}
      style={{ backgroundImage: `url(${src})` }}
      role="img"
      aria-label={alt}
      onMouseMove={handleMove}
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
