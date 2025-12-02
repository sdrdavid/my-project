"use client";
import { useEffect, useRef } from "react";

/**
 * PremiumCursor
 * -------------------------------------------------
 * Drop this component once (near the root of your app).
 * Add `cursor-none` to your <body> (or a top-level wrapper)
 * so only this custom cursor is visible.
 *
 * Interactions:
 * - Smooth ring that lags behind the dot
 * - Click pulse
 * - Grows on hover over links, buttons, inputs, or anything with `.cursor-target`
 * - Works with Tailwind (no external CSS needed)
 */
export default function PremiumCursor({ brand = "#3B82F6" }: { brand?: string }) {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const dot = dotRef.current!;
    const ring = ringRef.current!;
    if (!dot || !ring) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    const lerp = (a: number, b: number, n: number) => a + (b - a) * n;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    };

    const animate = () => {
      ringX = lerp(ringX, mouseX, 0.18);
      ringY = lerp(ringY, mouseY, 0.18);
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      raf = requestAnimationFrame(animate);
    };

    const onDown = () => {
      dot.animate([{ transform: dot.style.transform + " scale(1)" }, { transform: dot.style.transform + " scale(0.75)" }], { duration: 120, fill: "forwards", easing: "ease-out" });
      ring.animate([{ transform: ring.style.transform + " scale(1)" }, { transform: ring.style.transform + " scale(0.9)" }], { duration: 120, fill: "forwards", easing: "ease-out" });
    };

    const onUp = () => {
      dot.animate([{ transform: dot.style.transform + " scale(0.75)" }, { transform: dot.style.transform + " scale(1)" }], { duration: 160, fill: "forwards", easing: "ease-out" });
      ring.animate([{ transform: ring.style.transform + " scale(0.9)" }, { transform: ring.style.transform + " scale(1)" }], { duration: 180, fill: "forwards", easing: "ease-out" });
    };

    const enlarge = () => ring.classList.add("ring--active");
    const reset = () => ring.classList.remove("ring--active");

    // Hover targets
    const selectors = ["a", "button", "input", "textarea", "select", ".cursor-target", "[role=button]"];
    const isTarget = (el: EventTarget | null) => {
      return el instanceof Element && selectors.some((s) => el.closest(s));
    };

    const onOver = (e: MouseEvent) => {
      if (isTarget(e.target)) enlarge();
    };
    const onOut = (e: MouseEvent) => {
      if (isTarget(e.target)) reset();
    };

    let raf = requestAnimationFrame(animate);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    window.addEventListener("mouseover", onOver);
    window.addEventListener("mouseout", onOut);

    // Accessibility: fall back to system cursor when using keyboard
    const onKey = () => {
      document.body.classList.remove("cursor-none");
      setTimeout(() => document.body.classList.add("cursor-none"), 500);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mouseout", onOut);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <>
      {/* Ring */}
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[9998] h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/60 shadow-xl backdrop-blur-sm transition-transform duration-150 ease-out will-change-transform"
        style={{ boxShadow: "0 10px 20px rgba(0,0,0,.15)" }}
      >
        {/* subtle gradient fill for premium feel */}
        <div
          className="absolute inset-0 rounded-full opacity-100"
          style={{
            background: `radial-gradient(60% 60% at 30% 30%, ${brand}33 0%, transparent 100%)`,
          }}
        />
      </div>

      {/* Dot */}
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{ background: brand, boxShadow: "0 2px 8px rgba(0,0,0,.25)" }}
      />

      
     
    </>
  );
}

/** Quick usage:
 * 1) Ensure your <body> has Tailwind's `cursor-none` class (or wrap your app root).
 *    Example (React): <div className="cursor-none"><App /></div>
 * 2) Mount <PremiumCursor brand="#F97316" /> once near your app root.
 * 3) To trigger the large ring on hover, add className="cursor-target" to any element.
 */
