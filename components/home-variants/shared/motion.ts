"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(m.matches);
    sync();
    m.addEventListener("change", sync);
    return () => m.removeEventListener("change", sync);
  }, []);
  return reduced;
}

/**
 * Auto-advancing slider state. The timer is the CSS animation of a progress element: spread
 * `progress` on it (it restarts on every slide change and pauses with the slider), its end
 * advances the slider. Pauses while hovered / focused / touched, while the tab is hidden, while
 * the slider is off-screen and for reduced motion. Swipe left / right on touch screens.
 */
export function useAutoSlider(count: number, interval = 5500) {
  const [index, setIndex] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const reduced = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement | null>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const go = useCallback(
    (i: number) => {
      if (!count) return;
      setIndex(((i % count) + count) % count);
      setCycle((c) => c + 1);
    },
    [count]
  );
  const next = useCallback(() => {
    setIndex((i) => (count ? (i + 1) % count : 0));
    setCycle((c) => c + 1);
  }, [count]);
  const prev = useCallback(() => {
    setIndex((i) => (count ? (i - 1 + count) % count : 0));
    setCycle((c) => c + 1);
  }, [count]);

  const paused = hover || !visible || !pageVisible || reduced || count < 2;

  useEffect(() => {
    const onVis = () => setPageVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const bind = {
    ref,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    onFocusCapture: () => setHover(true),
    onBlurCapture: () => setHover(false),
    onTouchStart: (e: React.TouchEvent) => {
      touch.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      setHover(true);
    },
    onTouchEnd: (e: React.TouchEvent) => {
      const s = touch.current;
      touch.current = null;
      setHover(false);
      if (!s) return;
      const dx = e.changedTouches[0].clientX - s.x;
      const dy = e.changedTouches[0].clientY - s.y;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) (dx < 0 ? next : prev)();
    },
  };

  /** Spread on the element whose CSS animation (0 → 100 %) times the current slide; give it `key={cycle}`. */
  const progress = {
    style: {
      animationDuration: `${interval}ms`,
      animationPlayState: paused ? "paused" : "running",
    } as React.CSSProperties,
    onAnimationEnd: (e: React.AnimationEvent) => {
      if (e.target === e.currentTarget) next();
    },
  };

  return { index, cycle, go, next, prev, paused, bind, progress };
}

/**
 * Scroll reveal for a whole page: every `[data-rv]` / `[data-clip]` inside `root` gets `is-in` once it enters the
 * viewport. Nothing is hidden before JS runs (the root only gets `rv-on` on the client).
 */
export function useReveal(root: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || typeof IntersectionObserver === "undefined") {
      el.querySelectorAll("[data-rv], [data-clip]").forEach((n) => n.classList.add("is-in"));
      return;
    }
    el.classList.add("rv-on");
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    const observe = () => el.querySelectorAll("[data-rv]:not(.is-in), [data-clip]:not(.is-in)").forEach((n) => io.observe(n));
    observe();
    // sections that render later (e.g. suggested products) are picked up too
    const mo = new MutationObserver(observe);
    mo.observe(el, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [root]);
}

/** Number that eases to `to` whenever it changes (calculator totals). */
export function useTween(to: number, duration = 650) {
  const [value, setValue] = useState(to);
  const from = useRef(to);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      from.current = to;
      setValue(to);
      return;
    }
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const step = (now: number) => {
      const k = Math.min(1, (now - start) / duration);
      const e = 1 - Math.pow(1 - k, 3);
      const v = a + (to - a) * e;
      from.current = v;
      setValue(v);
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to, duration]);
  return value;
}

/** Counts from 0 to `to` the first time the element scrolls into view. */
export function useCountUp<T extends HTMLElement>(to: number | undefined, duration = 1400) {
  const ref = useRef<T | null>(null);
  const [value, setValue] = useState<number | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || to == null) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || typeof IntersectionObserver === "undefined") {
      setValue(to);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const step = (now: number) => {
          const k = Math.min(1, (now - start) / duration);
          setValue(Math.round(to * (1 - Math.pow(1 - k, 4))));
          if (k < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, duration]);
  return { ref, value };
}

/** Pointer position inside an element as CSS vars (--mx/--my in %, --rx/--ry tilt in deg). */
export function tiltHandlers(maxX = 18, maxY = 14) {
  return {
    onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
      if (e.pointerType === "touch") return;
      const el = e.currentTarget;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
      el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
      el.style.setProperty("--ry", `${((x - 0.5) * maxX).toFixed(2)}deg`);
      el.style.setProperty("--rx", `${((0.5 - y) * maxY).toFixed(2)}deg`);
    },
    onPointerLeave: (e: React.PointerEvent<HTMLElement>) => {
      const el = e.currentTarget;
      el.style.setProperty("--ry", "0deg");
      el.style.setProperty("--rx", "0deg");
    },
  };
}

/** useLayoutEffect on the client, useEffect during SSR. */
export const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;
