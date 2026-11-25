"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  /**
   * Enable `content-visibility: auto` with an estimated height for strictly below-the-fold
   * sections to defer initial layout/paint work without scrollbar jumping.
   * Never set on above-the-fold sections.
   */
  deferHeight?: string;
  className?: string;
}

/**
 * Refined, banking-grade scroll entrance wrapper.
 * - Native CSS Scroll-Driven Animations (`animation-timeline: view()`) on supported browsers
 *   (runs 100% on the compositor thread, zero scroll JS).
 * - Lightweight one-shot IntersectionObserver fallback for browsers without view-timeline support.
 * - Static & immediately visible on SSR, no-JS, and `prefers-reduced-motion: reduce`.
 */
export default function ScrollReveal({
  children,
  deferHeight,
  className = "",
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;

    const prefersMotion = window.matchMedia(
      "(prefers-reduced-motion: no-preference)"
    ).matches;
    if (!prefersMotion) return;

    const supportsViewTimeline =
      typeof CSS !== "undefined" &&
      CSS.supports("(animation-timeline: view()) and (animation-range: entry)");
    if (supportsViewTimeline) return;

    // Fallback for browsers without CSS Scroll-Driven Animations: one-shot IntersectionObserver
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      el.dataset.revealState = "visible";
      return;
    }

    el.dataset.revealState = "hidden";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.revealState = "visible";
          io.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const style: CSSProperties | undefined = deferHeight
    ? ({ ["--intrinsic-h" as string]: deferHeight } as CSSProperties)
    : undefined;

  return (
    <div
      ref={ref}
      style={style}
      className={`bank-reveal ${deferHeight ? "defer-section" : ""} ${className}`.trim()}
    >
      {children}
    </div>
  );
}
