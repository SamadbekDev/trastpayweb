"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { Icon } from "./icons";
import { usePrefersReducedMotion } from "./motion";

/**
 * A horizontal card slider that glides to the left on its own, endlessly. The strip is moved with a GPU transform
 * (sub-pixel smooth, unlike scrollLeft) and the cards are rendered again after the real ones (hidden from assistive
 * tech), the offset wrapping by one set width so there is never a jump.
 * By hand: drag with the left mouse button or a finger (with a little momentum), horizontal trackpad / shift-wheel,
 * arrow buttons and ← → keys. The glide pauses while the mouse is over it, while it has focus, for a moment after a
 * manual move, while it is off screen or the tab is hidden, and for reduced motion.
 */
export function useRail(speed = 22 /* px per second */) {
  // the viewport as state: the cards may arrive after the first render (e.g. fetched suggestions), and every effect
  // below has to start once the element exists
  const [viewEl, setViewEl] = useState<HTMLDivElement | null>(null);
  const strip = useRef<HTMLDivElement | null>(null);
  const x = useRef(0); // offset to the left, unbounded; shown modulo the set width
  const hold = useRef(false); // mouse over / focus inside
  const dragging = useRef(false);
  const visible = useRef(true);
  const last = useRef(0); // time of the last manual move
  const velocity = useRef(0); // px/ms, momentum after a drag
  const tween = useRef<{ from: number; to: number; start: number } | null>(null);
  const [copies, setCopies] = useState(0); // hidden copies after the real cards (0 = fewer than 2 cards)
  const reduced = usePrefersReducedMotion();

  /** the first copy's offset = the width of one set of cards with its trailing gap */
  const setWidth = useCallback(() => {
    const s = strip.current;
    const first = s?.firstElementChild as HTMLElement | null;
    const clone = s?.querySelector<HTMLElement>(":scope > .tb-rail__clones > *");
    return first && clone ? clone.offsetLeft - first.offsetLeft : 0;
  }, []);

  const cardStep = useCallback(() => {
    const s = strip.current;
    const first = s?.firstElementChild as HTMLElement | null;
    if (!s || !first) return 0;
    return first.offsetWidth + (parseFloat(getComputedStyle(s).columnGap) || 0);
  }, []);

  const paint = useCallback(() => {
    const s = strip.current;
    if (!s) return;
    const w = setWidth();
    const shown = w ? ((x.current % w) + w) % w : 0;
    s.style.transform = `translate3d(${-shown}px, 0, 0)`;
  }, [setWidth]);

  // enough copies that a full set of cards always follows the visible part, even when all cards fit
  useEffect(() => {
    const v = viewEl;
    const s = strip.current;
    if (!v || !s) return;
    const measure = () => {
      const items = Array.from(s.children).filter((c) => !c.classList.contains("tb-rail__clones")) as HTMLElement[];
      if (items.length < 2) return setCopies(0);
      const a = items[0];
      const b = items[items.length - 1];
      const gap = parseFloat(getComputedStyle(s).columnGap) || 0;
      const set = b.offsetLeft + b.offsetWidth - a.offsetLeft + gap;
      setCopies(set > 0 ? Math.ceil(v.clientWidth / set) + 1 : 0);
      paint();
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(v);
    // the cards themselves can change (language switch, late data)
    const mo = new MutationObserver(measure);
    mo.observe(s, { childList: true });
    return () => {
      ro.disconnect();
      mo.disconnect();
    };
  }, [paint, viewEl]);

  // the animation loop: arrow tweens, drag momentum, the glide
  useEffect(() => {
    if (!copies) return;
    let raf = 0;
    let prev = 0;
    const frame = (now: number) => {
      const dt = prev ? Math.min(now - prev, 64) : 0;
      prev = now;
      const tw = tween.current;
      if (tw) {
        const p = Math.min((now - tw.start) / 520, 1);
        const e = 1 - Math.pow(1 - p, 3);
        x.current = tw.from + (tw.to - tw.from) * e;
        if (p >= 1) tween.current = null;
        last.current = Date.now();
      } else if (!dragging.current && Math.abs(velocity.current) > 0.01) {
        x.current += velocity.current * dt;
        velocity.current *= Math.pow(0.94, dt / 16);
        last.current = Date.now();
      } else if (!dragging.current) {
        velocity.current = 0;
        const idle = Date.now() - last.current > 2500;
        if (!reduced && idle && !hold.current && visible.current && document.visibilityState === "visible") {
          x.current += (speed * dt) / 1000;
        }
      }
      paint();
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [copies, paint, reduced, speed]);

  // pause while off screen
  useEffect(() => {
    const v = viewEl;
    if (!v || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting), { threshold: 0.2 });
    io.observe(v);
    return () => io.disconnect();
  }, [viewEl]);

  // drag (left mouse button, pen, finger) and horizontal wheel
  useEffect(() => {
    const v = viewEl;
    if (!v) return;
    let down = false;
    let moved = false;
    let startX = 0;
    let startY = 0;
    let startOffset = 0;
    let lastX = 0;
    let lastT = 0;
    let id = -1;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if (e.pointerType === "mouse") e.preventDefault(); // no text selection / native link drag
      down = true;
      moved = false;
      id = e.pointerId;
      startX = lastX = e.clientX;
      startY = e.clientY;
      startOffset = x.current;
      lastT = performance.now();
      tween.current = null;
      velocity.current = 0;
    };
    const onMove = (e: PointerEvent) => {
      if (!down || e.pointerId !== id) return;
      const dx = e.clientX - startX;
      if (!moved) {
        if (Math.abs(dx) < 6) return;
        // a mostly vertical finger move scrolls the page instead
        if (e.pointerType !== "mouse" && Math.abs(e.clientY - startY) > Math.abs(dx)) {
          down = false;
          return;
        }
        moved = true;
        dragging.current = true;
        v.classList.add("is-dragging");
        v.setPointerCapture(e.pointerId);
      }
      const now = performance.now();
      if (now > lastT) velocity.current = -(e.clientX - lastX) / (now - lastT);
      lastX = e.clientX;
      lastT = now;
      x.current = startOffset - dx;
      last.current = Date.now();
    };
    const onUp = (e: PointerEvent) => {
      if (!down || e.pointerId !== id) return;
      down = false;
      dragging.current = false;
      if (!moved) return;
      if (performance.now() - lastT > 80) velocity.current = 0; // held still before letting go
      velocity.current = Math.max(-3, Math.min(3, velocity.current));
      last.current = Date.now();
      v.classList.remove("is-dragging");
      if (v.hasPointerCapture(e.pointerId)) v.releasePointerCapture(e.pointerId);
    };
    // a drag must not open the card it started on
    const onClick = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    };
    const noNativeDrag = (e: DragEvent) => e.preventDefault();
    const onWheel = (e: WheelEvent) => {
      const dx = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX;
      if (!dx || Math.abs(dx) < Math.abs(e.shiftKey ? 0 : e.deltaY)) return;
      e.preventDefault();
      tween.current = null;
      velocity.current = 0;
      x.current += dx;
      last.current = Date.now();
    };
    v.addEventListener("pointerdown", onDown);
    v.addEventListener("pointermove", onMove);
    v.addEventListener("pointerup", onUp);
    v.addEventListener("pointercancel", onUp);
    v.addEventListener("click", onClick, true);
    v.addEventListener("dragstart", noNativeDrag);
    v.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      v.removeEventListener("pointerdown", onDown);
      v.removeEventListener("pointermove", onMove);
      v.removeEventListener("pointerup", onUp);
      v.removeEventListener("pointercancel", onUp);
      v.removeEventListener("click", onClick, true);
      v.removeEventListener("dragstart", noNativeDrag);
      v.removeEventListener("wheel", onWheel);
    };
  }, [viewEl]);

  const go = useCallback(
    (dir: 1 | -1) => {
      if (!copies) return;
      const step = cardStep();
      // continue from where a running tween is heading, snapped to a card edge
      const from = x.current;
      const base = tween.current ? tween.current.to : Math.round(from / step) * step;
      velocity.current = 0;
      tween.current = { from, to: base + dir * step, start: performance.now() };
      last.current = Date.now();
    },
    [cardStep, copies]
  );

  const bind = {
    ref: setViewEl,
    onMouseEnter: () => (hold.current = true),
    onMouseLeave: () => (hold.current = false),
    onFocusCapture: () => (hold.current = true),
    onBlurCapture: () => (hold.current = false),
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        go(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(-1);
      }
    },
  };

  return { bind, strip, copies, prev: () => go(-1), next: () => go(1) };
}

/** Prev / next buttons for a rail. */
export function RailArrows({ prev, next, onDeep, labels }: { prev: () => void; next: () => void; onDeep?: boolean; labels: [string, string] }) {
  return (
    <div className={`tb-rail-nav${onDeep ? " is-deep" : ""}`}>
      <button type="button" className="tb-rail-btn" onClick={prev} aria-label={labels[0]}>
        <Icon name="arrowL" />
      </button>
      <button type="button" className="tb-rail-btn" onClick={next} aria-label={labels[1]}>
        <Icon name="arrow" />
      </button>
    </div>
  );
}

export type SuggestItem = {
  id: string;
  href: string;
  title: string;
  badge?: string;
  text?: string;
  stats?: { value: string; label: string }[];
};

/**
 * «Вам также подойдёт» as on the main page: blue cards (title, badge, rate / amount / term) in a slider that glides
 * to the left on its own and moves by hand.
 */
export function SuggestRail({ title, items }: { title: string; items: SuggestItem[] }) {
  const rail = useRail();
  if (!items.length) return null;
  return (
    <div className="tb-suggest" data-rv>
      <div className="tb-suggest__head">
        <h3>{title}</h3>
      </div>
      <RailTrack rail={rail} className="tb-rail--sugg" label={title}>
        {items.map((x) => (
          <Link key={x.id} href={x.href || "#"} className="tb-sugg" draggable={false}>
            <div className="tb-sugg__top">
              <b>{x.title}</b>
              {x.badge && <span className="tb-badge">{x.badge}</span>}
            </div>
            {x.text && <p className="tb-sugg__text">{x.text}</p>}
            {x.stats?.length ? (
              <div className="tb-sugg__stats">
                {x.stats.map((s, i) => (
                  <span key={i}>
                    <b>{s.value || "—"}</b>
                    {s.label}
                  </span>
                ))}
              </div>
            ) : null}
          </Link>
        ))}
      </RailTrack>
    </div>
  );
}

/** The slider: a clipping viewport and the moving strip with the cards (repeated, hidden and inert, for the loop). */
export function RailTrack({ rail, className = "", label, children }: { rail: ReturnType<typeof useRail>; className?: string; label?: string; children: ReactNode }) {
  return (
    <div {...rail.bind} className={`tb-rail ${className}`} role="region" aria-roledescription="carousel" aria-label={label} tabIndex={0}>
      <div ref={rail.strip} className="tb-rail__strip">
        {children}
        {Array.from({ length: rail.copies }, (_, i) => (
          <div key={i} className="tb-rail__clones" aria-hidden inert>
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}
