"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePrefersReducedMotion } from "./motion";
import "./dolphin.css";

/** The dolphin of the Trastbank logo (public/images/home-variants/logo-*.svg) without the wordmark: back, tail, belly, mouth line. */
const PATHS = [
  "M94.4 32.1C94.0 31.7 94.2 31.5 94.1 31.0C91.8 14.6 64.8 10.3 52.0 10.4C48.7 10.3 47.2 8.8 44.2 6.6C41.3 4.5 36.3 1.8 34.5 1.2C30.8 0.2 33.7 5.1 34.5 6.0C34.3 2.2 43.3 9.6 44.5 10.5C47.1 12.3 48.9 13.2 51.9 13.3C62.6 13.2 73.0 15.8 79.5 19.5C86.1 23.1 88.2 25.8 88.8 30.4C88.9 30.8 88.8 31.1 89.1 31.4C89.6 31.9 94.4 36.3 91.7 36.7C95.4 38.2 97.8 38.4 98.3 37.5C98.8 36.6 96.9 34.5 94.4 32.1Z",
  "M36.1 7.5C37.1 9.6 37.3 12.1 34.5 14.1C21.5 22.4 9.3 33.6 7.5 49.8C7.4 50.6 7.4 51.1 6.7 51.6C3.4 54.2 1.2 57.7 0.0 61.7C-0.3 63.4 0.9 62.2 1.3 61.7C3.6 59.2 6.4 61.5 8.4 58.4C9.8 59.4 12.0 57.7 13.0 59.5C13.2 60.0 13.6 60.1 13.9 59.7C15.4 58.0 14.7 56.2 14.2 54.5C13.9 54.4 13.7 54.4 13.5 54.2C11.7 56.9 9.3 54.9 7.2 57.1C6.8 57.5 5.7 58.5 6.1 57.1C7.2 53.6 9.6 50.7 12.5 48.5C13.1 48.0 13.1 47.5 13.2 46.9C14.7 32.8 26.1 23.6 37.4 16.3C41.2 13.7 37.8 9.5 36.1 7.5Z",
  "M15.1 52.7C24.0 39.1 44.8 29.6 58.0 33.3C59.5 33.9 60.5 32.1 59.5 31.2C48.3 21.3 20.8 35.8 15.1 52.7Z",
  "M56.4 35.0C55.5 34.8 55.4 35.4 56.0 35.8C62.9 40.0 70.0 33.0 76.1 33.7C79.1 33.9 83.0 34.7 85.7 35.1C86.3 35.2 86.6 34.6 85.6 34.3C81.7 33.1 77.6 29.9 73.2 29.9C68.1 29.9 62.1 37.5 56.4 35.0Z",
];

/** The dolphin mark, filled with `currentColor` (aspect 101 × 64, facing right). */
export function Dolphin({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="-1 0 101 64" fill="currentColor" aria-hidden focusable="false">
      {PATHS.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}

/**
 * A luminous dolphin leaping out of the water/horizon and diving back in a parabolic arc,
 * accompanied by a glowing arc trace, concentric entry/exit water rings, and crest spray droplets.
 * Size, travel, and height come from CSS variables on the placement class (see dolphin.css / home03.css).
 */
export function DolphinLeap({ className = "", showArc = false }: { className?: string; showArc?: boolean }) {
  const gradId = useId();
  return (
    <span className={`dl ${className}`} aria-hidden>
      {showArc && (
        <svg className="dl__arc" viewBox="0 0 240 200" fill="none" preserveAspectRatio="none">
          <path
            className="dl__arc-path"
            d="M 12 188 Q 112 8 228 160"
            stroke={`url(#${gradId})`}
            strokeWidth="2.2"
            strokeLinecap="round"
            pathLength={100}
          />
          <defs>
            <linearGradient id={gradId} x1="0%" y1="100%" x2="100%" y2="80%">
              <stop offset="0%" stopColor="rgba(127, 231, 255, 0)" />
              <stop offset="35%" stopColor="rgba(155, 224, 255, 0.85)" />
              <stop offset="70%" stopColor="rgba(255, 255, 255, 0.9)" />
              <stop offset="100%" stopColor="rgba(61, 145, 255, 0)" />
            </linearGradient>
          </defs>
        </svg>
      )}
      <span className="dl__ring" />
      <span className="dl__ring dl__ring--late" />
      <span className="dl__ring dl__ring--land" />
      <span className="dl__ring dl__ring--land-late" />
      <span className="dl__spray">
        <i />
        <i />
        <i />
        <i />
      </span>
      <span className="dl__x">
        <span className="dl__y">
          <span className="dl__flex">
            <Dolphin className="dl__fish" />
          </span>
        </span>
      </span>
    </span>
  );
}

/**
 * A scroll-linked gliding dolphin silhouette (uses native CSS `animation-timeline: view()` when supported,
 * with a serene ambient swim fallback). Ideal for deep-blue showcase sections (News, Calculator, AppDownload).
 */
export function DolphinSwim({ className = "", withCurrent = false }: { className?: string; withCurrent?: boolean }) {
  return (
    <span className={`dsw ${className}`} aria-hidden>
      {withCurrent && (
        <svg className="dsw__current" viewBox="0 0 520 120" fill="none" preserveAspectRatio="none">
          <path
            d="M 0 88 C 120 34, 240 108, 370 54 C 430 28, 480 38, 520 26"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.45"
          />
          <path
            d="M 40 106 C 170 58, 280 116, 415 68 C 460 52, 495 58, 520 48"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeLinecap="round"
            opacity="0.28"
          />
        </svg>
      )}
      <span className="dsw__glide">
        <Dolphin className="dsw__fish" />
      </span>
    </span>
  );
}

/**
 * /home02 Hero staging cue: subtle luminous water ripples & surface current beneath the dolphin's
 * starting crest in the hero so it feels anchored to the waves before diving on scroll.
 */
export function DolphinHeroSurface({ className = "" }: { className?: string }) {
  // one per page; a stable id avoids the server/client useId mismatch seen on «/»
  const gradId = "dd-surface-grad";
  return (
    <span className={`dd-surface ${className}`} aria-hidden>
      <span className="dd-surface__ring" />
      <span className="dd-surface__ring dd-surface__ring--b" />
      <svg className="dd-surface__arc" viewBox="0 0 260 110" fill="none">
        <path
          d="M 10 92 C 74 22, 162 12, 248 64"
          stroke={`url(#${gradId})`}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeDasharray="6 8"
        />
        <defs>
          <linearGradient id={gradId} x1="0%" y1="100%" x2="100%" y2="40%">
            <stop offset="0%" stopColor="rgba(127, 231, 255, 0)" />
            <stop offset="50%" stopColor="rgba(155, 224, 255, 0.55)" />
            <stop offset="100%" stopColor="rgba(127, 231, 255, 0)" />
          </linearGradient>
        </defs>
      </svg>
    </span>
  );
}

/** Backgrounds the diving dolphin turns luminous white on (light surfaces get Trastbank sapphire #014CE6). */
const DARK =
  ".tb-on-deep, .tb-section--deep, .n4__panel, .hv4-deep .n4, .app4, .tb-conv, .tb-calc__result, .tb-tile--brand, .tb-tile--deep, .tb-sugg, .tb-offer, [data-site-header], footer";

type TrailPoint = { x: number; y: number };

function smoothSvgPath(pts: TrailPoint[]): string {
  if (pts.length < 2) return "";
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const mx = (pts[i].x + pts[i + 1].x) * 0.5;
    const my = (pts[i].y + pts[i + 1].y) * 0.5;
    d += ` Q ${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
  }
  const last = pts[pts.length - 1];
  d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
  return d;
}

/**
 * Main page «/» — the scroll dolphin:
 * 1. «hero»    rests in the hero's top-right corner and moves with the page for the first few pixels of scroll;
 * 2. «exit»    then hops up and dives out through the right edge of the screen (timed animation);
 * 3. «emerge»  leaps out of the bottom-left «water» (the docked rates strip) with a splash ring and levels out;
 * 4. «lane»    swims sideways along the bottom of the screen: x follows the scroll progress, so it pulls a
 *              glowing wave line behind it like a progress bar; it turns around when the visitor scrolls back;
 * 5. «sink» + «reenter» on the way back to the top: dives down, comes back into the hero from the right and turns.
 * Pure GPU transforms (translate + rotate + scale); the rAF loop sleeps when nothing moves.
 */
export function DolphinDive() {
  const fishRef = useRef<HTMLDivElement>(null);
  const splashRef = useRef<HTMLSpanElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const trailCoreRef = useRef<SVGPathElement>(null);
  const trailGlowRef = useRef<SVGPathElement>(null);
  const laneCoreRef = useRef<SVGPathElement>(null);
  const laneGlowRef = useRef<SVGPathElement>(null);
  const laneFlowRef = useRef<SVGPathElement>(null);
  const laneGradRef = useRef<SVGLinearGradientElement>(null);
  const reduced = usePrefersReducedMotion();
  const [mounted, setMounted] = useState(false);
  const gradId = useId().replace(/[^a-zA-Z0-9_-]/g, "");

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const node = fishRef.current;
    if (!node || reduced) return;

    const BASE_W = 128; // CSS width of .dd; the sprite is 101 × 64
    const BASE_H = (BASE_W * 64) / 101;
    const header = document.querySelector<HTMLElement>("[data-site-header]");

    let vw = 0;
    let vh = 0;
    let scrollMax = 1;
    let headerH = 120;
    let mobile = false;
    let floor = 0; // top of the docked rates strip — the «water surface» of the lane
    let rightLimit = 0; // right end of the lane (the viewport edge)
    let metricsAt = 0;

    const syncMetrics = () => {
      vw = document.documentElement.clientWidth;
      vh = window.innerHeight;
      scrollMax = Math.max(1, document.documentElement.scrollHeight - vh);
      headerH = header?.offsetHeight ?? 120;
      mobile = vw < 640;
      const dock = document.querySelector<HTMLElement>(".tb-dock.is-on");
      floor = dock ? Math.min(vh, dock.getBoundingClientRect().top) : vh;
      rightLimit = vw;
      metricsAt = performance.now();
    };

    // sizes & places (all positions are the centre of the dolphin)
    const T = () => (mobile ? 56 : 90); // scroll distance that sends the dolphin out of the hero
    const sHero = () => (mobile ? 0.56 : 1.04);
    const sLane = () => (mobile ? 0.38 : 0.52);
    // the wave line runs just above the bottom edge (or the docked rates strip): it almost touches it
    const WATER_GAP = 4;
    const hero = (sy: number) => {
      const s = sHero();
      const w = BASE_W * s;
      const gutter = vw > 1440 ? (vw - 1440) / 2 + 60 : 56;
      const x = mobile ? vw - 92 + w / 2 : vw - Math.min(310, Math.max(210, gutter + 150)) + w / 2;
      const y = headerH + (mobile ? 14 : 28) + (BASE_H * s) / 2 - sy * 0.9;
      return { x, y };
    };
    const laneY = () => floor - WATER_GAP - BASE_H * sLane() * 0.3;
    const laneX = (sy: number) => {
      const w = BASE_W * sLane();
      const p = Math.min(1, Math.max(0, (sy - T()) / Math.max(1, scrollMax - T())));
      const min = 14 + w / 2;
      const max = Math.max(min, rightLimit - 14 - w / 2);
      return min + (max - min) * p;
    };

    type V = { x: number; y: number };
    const bez = (a: V, b: V, c: V, d: V, t: number): V => {
      const u = 1 - t;
      return {
        x: u * u * u * a.x + 3 * u * u * t * b.x + 3 * u * t * t * c.x + t * t * t * d.x,
        y: u * u * u * a.y + 3 * u * u * t * b.y + 3 * u * t * t * c.y + t * t * t * d.y,
      };
    };
    const bezD = (a: V, b: V, c: V, d: V, t: number): V => {
      const u = 1 - t;
      return {
        x: 3 * u * u * (b.x - a.x) + 6 * u * t * (c.x - b.x) + 3 * t * t * (d.x - c.x),
        y: 3 * u * u * (b.y - a.y) + 6 * u * t * (c.y - b.y) + 3 * t * t * (d.y - c.y),
      };
    };
    const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
    const easeIn = (t: number) => t * t * t;

    type Mode = "hero" | "exit" | "emerge" | "lane" | "sink" | "reenter";
    let mode: Mode = "hero";
    let t0 = 0;
    let from: V = { x: 0, y: 0 };
    let fromScale = 1;
    let fromR = 0;
    const DUR: Record<Mode, number> = { hero: 0, exit: 950, emerge: 1100, lane: 0, sink: 650, reenter: 1050 };

    const cur = { x: 0, y: 0, s: 1, r: -8, face: 1 };
    let faceTarget = 1;
    let raf = 0;
    let lastSy = window.scrollY;
    let vel = 0;
    let toneAt = 0;
    let lastDark = true;
    let phase = 0;
    let laneOn = false;
    // lane life: porpoising hops while it swims, playful leaps (arc / backflip / twist) when the page rests
    let bx = 0; // lane position before the hop / leap offsets
    let travel = 0; // distance swum along the lane — drives the hops, so they follow the scroll
    let hopAmp = 0;
    let hopF = 0;
    let leapT0 = 0;
    let leapAt = 0;
    let leapKind: "arc" | "flip" | "twist" = "arc";
    let leapCount = 0;
    let leapTimer = 0;
    let ripple = 0;
    let splashAt = 0;
    let fxMul = 1;
    const LEAP_DUR = 1350;
    const enterLane = (now: number) => {
      mode = "lane";
      bx = cur.x;
      travel = 0;
      hopAmp = 0;
      leapT0 = 0;
      leapAt = now + 2600;
    };
    const waterY = () => laneY() + BASE_H * sLane() * 0.3;
    const trail: V[] = [];

    const splash = (x: number, y: number) => {
      ripple = Math.max(ripple, mobile ? 5 : 7);
      splashAt = performance.now();
      const sp = splashRef.current;
      if (!sp) return;
      sp.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      sp.classList.remove("is-burst");
      void sp.offsetWidth; // restart the one-shot animation
      sp.classList.add("is-burst");
    };

    const start = (m: Mode, now: number) => {
      mode = m;
      t0 = now;
      from = { x: cur.x, y: cur.y };
      fromScale = cur.s;
      fromR = cur.r;
      // it reappears somewhere else: the slipstream must not stretch across the screen
      if (m === "emerge" || m === "reenter") trail.length = 0;
      if (m === "emerge") {
        syncMetrics();
        from = { x: -BASE_W * sLane() * 0.6, y: vh + BASE_H };
        fromScale = sLane() * 0.85;
        fromR = -70;
        faceTarget = 1;
        cur.face = 1;
        splash(mobile ? 34 : 64, floor + 2);
      }
      if (m === "reenter") {
        from = { x: vw + BASE_W * 0.7, y: hero(window.scrollY).y + 170 };
        fromScale = sHero() * 0.8;
        fromR = 20;
        faceTarget = -1;
        cur.face = -1;
      }
      if (m === "sink") faceTarget = cur.face >= 0 ? 1 : -1;
    };

    /** where the dolphin should be now: position, scale, rotation (deg) and whether an animation is running */
    const target = (sy: number, now: number) => {
      const t = DUR[mode] ? Math.min(1, (now - t0) / DUR[mode]) : 1;
      if (mode === "hero") return { ...hero(sy), s: sHero(), r: -8, live: false, t };
      if (mode === "lane") {
        const prev = bx;
        bx += (laneX(sy) - bx) * 0.11;
        const vx = bx - prev;
        if (vx > 0.6) faceTarget = 1;
        else if (vx < -0.6) faceTarget = -1;
        const face = cur.face >= 0 ? 1 : -1;
        const speedX = Math.abs(vx);
        if (speedX > 0.5) leapAt = Math.max(leapAt, now + 3000 + Math.random() * 2600);

        // porpoising: arcs over the wave line, one per `hopLen` px swum; height grows with the speed
        const hopLen = mobile ? 96 : 150;
        // driven by the scroll itself (the lane is much shorter than the page, so its own speed is tiny)
        const scrollSpeed = Math.abs(vel);
        const hopTarget = Math.min(mobile ? 30 : 48, Math.max(0, (scrollSpeed - 2) * 1.2));
        hopAmp += (hopTarget - hopAmp) * (hopTarget > hopAmp ? 0.14 : 0.05);
        travel += scrollSpeed * 0.3;
        if (scrollSpeed > 2) leapAt = Math.max(leapAt, now + 3000 + Math.random() * 2600);
        const f = (travel / hopLen) % 1;
        if (hopF > 0.75 && f < 0.25 && hopAmp > 12 && now - splashAt > 200) splash(cur.x, waterY());
        hopF = f;
        let y = -Math.sin(Math.PI * f) * hopAmp;
        let pitch = (Math.atan((-hopAmp * Math.PI * Math.cos(Math.PI * f)) / hopLen) * 180) / Math.PI;
        let dx = 0;
        fxMul = 1;

        // a playful leap when the page rests for a few seconds
        if (!leapT0 && speedX < 0.3 && hopAmp < 2 && now >= leapAt) {
          leapT0 = now;
          leapKind = (["arc", "flip", "twist"] as const)[leapCount++ % 3];
          splash(cur.x, waterY());
        }
        if (leapT0) {
          const lt = Math.min(1, (now - leapT0) / LEAP_DUR);
          const H = mobile ? 70 : 118;
          y += -4 * H * lt * (1 - lt);
          dx = Math.sin(Math.PI * lt) * (mobile ? 16 : 28) * face;
          pitch += -58 * Math.cos(Math.PI * lt);
          const mid = Math.min(1, Math.max(0, (lt - 0.14) / 0.72));
          const sm = mid * mid * (3 - 2 * mid);
          if (leapKind === "flip" && lt < 1) pitch += -360 * sm; // backflip
          if (leapKind === "twist") fxMul = Math.cos(Math.PI * 2 * sm); // a roll around its long axis
          if (lt >= 1) {
            // the backflip ends one full turn further: unwind the angle silently instead of spinning back
            if (leapKind === "flip") cur.r += 360 * face;
            leapT0 = 0;
            leapAt = now + 4200 + Math.random() * 3800;
            splash(cur.x, waterY());
          }
        }
        return { x: bx + dx, y: laneY() + y, s: sLane(), r: face * pitch, live: false, t };
      }
      const s0 = fromScale;
      let a: V, b: V, c: V, d: V, e: number, s1 = sLane();
      if (mode === "exit") {
        a = from;
        d = { x: vw + BASE_W * 0.8, y: from.y + (mobile ? 160 : 240) };
        b = { x: a.x + (mobile ? 30 : 70), y: a.y - (mobile ? 70 : 120) };
        c = { x: vw - 30, y: a.y + 30 };
        e = easeInOut(t);
        s1 = fromScale;
      } else if (mode === "emerge") {
        a = from;
        d = { x: laneX(sy), y: laneY() };
        b = { x: a.x + (mobile ? 40 : 90), y: d.y - (mobile ? 230 : 360) };
        c = { x: d.x - (mobile ? 50 : 110), y: d.y - (mobile ? 40 : 70) };
        e = easeOut(t);
      } else if (mode === "sink") {
        const dir = cur.face >= 0 ? 1 : -1;
        a = from;
        d = { x: a.x + 90 * dir, y: vh + BASE_H };
        b = { x: a.x + 46 * dir, y: a.y - 56 };
        c = { x: a.x + 92 * dir, y: a.y + 10 };
        e = easeIn(t);
        s1 = fromScale;
      } else {
        // reenter
        const h = hero(sy);
        a = from;
        d = h;
        b = { x: a.x - (mobile ? 70 : 130), y: a.y - (mobile ? 90 : 170) };
        c = { x: h.x + (mobile ? 40 : 90), y: h.y - 26 };
        e = easeOut(t);
        s1 = sHero();
      }
      const p = bez(a, b, c, d, e);
      const dv = bezD(a, b, c, d, Math.min(0.999, Math.max(0.001, e)));
      const face = cur.face >= 0 ? 1 : -1;
      let r = (Math.atan2(face > 0 ? dv.y : -dv.y, face > 0 ? dv.x : -dv.x) * 180) / Math.PI;
      r = Math.max(-75, Math.min(75, r));
      // ease from the pose it had into the flight direction instead of snapping
      const blend = Math.min(1, t / 0.22);
      r = fromR + (r - fromR) * blend * blend * (3 - 2 * blend);
      return { x: p.x, y: p.y, s: s0 + (s1 - s0) * e, r, live: true, t };
    };

    const frame = (now: number) => {
      raf = 0;
      if (now - metricsAt > 250) syncMetrics();
      const sy = window.scrollY;
      const dy = sy - lastSy;
      vel += (dy - vel) * 0.22;
      lastSy = sy;

      // state machine
      if (mode === "hero" && sy > T()) start("exit", now);
      else if (mode === "lane" && sy < T() * 0.6) start("sink", now);

      const tg = target(sy, now);
      const anim = tg.live;
      const k = anim || mode === "lane" ? 1 : 0.2;
      const prevX = cur.x;
      if (!anim && cur.x === 0 && cur.y === 0) {
        cur.x = tg.x;
        cur.y = tg.y;
      }
      cur.x += (tg.x - cur.x) * k;
      cur.y += (tg.y - cur.y) * k;
      cur.s += (tg.s - cur.s) * (anim ? 1 : 0.2);
      cur.r += (tg.r - cur.r) * (anim || leapT0 ? 1 : mode === "lane" ? 0.3 : 0.16);
      cur.face += (faceTarget - cur.face) * 0.2;
      if (Math.abs(faceTarget - cur.face) < 0.01) cur.face = faceTarget;

      if (anim && tg.t >= 1) {
        if (mode === "exit") start(sy > T() * 0.6 ? "emerge" : "reenter", now);
        else if (mode === "emerge") enterLane(now);
        else if (mode === "sink") {
          splash(cur.x, floor + 2);
          start(sy < T() ? "reenter" : "emerge", now);
        } else if (mode === "reenter") {
          mode = "hero";
          faceTarget = 1;
        }
      }

      // a mirrored sprite keeps its centre: translate to the centre, rotate, scale (flip), shift back by half
      const face0 = cur.face * (mode === "lane" ? fxMul : 1);
      const fx = Math.abs(face0) < 0.06 ? 0.06 * Math.sign(face0 || 1) : face0;
      node.style.transform = `translate3d(${cur.x.toFixed(1)}px, ${cur.y.toFixed(1)}px, 0) rotate(${cur.r.toFixed(2)}deg) scale(${(cur.s * fx).toFixed(3)}, ${cur.s.toFixed(3)}) translate(${-BASE_W / 2}px, ${(-BASE_H / 2).toFixed(1)}px)`;

      const vx = cur.x - prevX;
      const leaping = mode === "lane" && leapT0 > 0;
      const speed = Math.max(Math.abs(vx), Math.abs(vel) * (mode === "lane" ? 0.5 : 0), anim || leaping ? 6 : 0);
      node.classList.toggle("is-moving", speed > 0.6);
      node.classList.toggle("is-fast", speed > 9);

      // glowing slipstream behind the tail while it leaps / dives
      const rad = (cur.r * Math.PI) / 180;
      const dir = cur.face >= 0 ? 1 : -1;
      const halfW = BASE_W * cur.s * 0.5;
      const tail = { x: cur.x - Math.cos(rad) * halfW * 0.8 * dir, y: cur.y - Math.sin(rad) * halfW * 0.8 * dir + BASE_H * cur.s * 0.1 };
      if (anim || leaping || (mode === "lane" && hopAmp > 10)) {
        trail.unshift(tail);
        if (trail.length > 16) trail.pop();
      } else if (trail.length) trail.pop();
      const d = trail.length >= 2 ? smoothSvgPath(trail) : "";
      const trailO = anim || leaping ? 0.8 : Math.min(0.8, trail.length / 16);
      trailCoreRef.current?.setAttribute("d", d);
      trailGlowRef.current?.setAttribute("d", d);
      if (trailCoreRef.current) trailCoreRef.current.style.opacity = trailO.toFixed(2);
      if (trailGlowRef.current) trailGlowRef.current.style.opacity = (trailO * 0.55).toFixed(2);

      // the lane: a wave line from the left edge to the dolphin — the scroll progress it pulls along
      const wantLane = mode === "lane";
      if (wantLane !== laneOn) {
        laneOn = wantLane;
        svgRef.current?.classList.toggle("is-lane", wantLane);
      }
      let laneMoving = false;
      if (mode === "lane" || laneOn) {
        const end = Math.max(0, bx - BASE_W * cur.s * 0.42);
        const wy = waterY();
        if (Math.abs(vx) > 0.05) {
          phase += vx * 0.09;
          laneMoving = true;
        }
        if (ripple > 0.05) {
          phase += 0.16;
          ripple *= 0.95;
          laneMoving = true;
        } else ripple = 0;
        const rough = 2.4 + hopAmp * 0.08 + ripple * 0.8;
        const step = mobile ? 10 : 14;
        let path = "";
        for (let x = 0; x <= end; x += step) {
          const q = end > 0 ? x / end : 0;
          const amp = 0.6 + rough * q * q;
          path += `${x === 0 ? "M" : "L"}${x.toFixed(1)} ${(wy + Math.sin(x * 0.05 - phase) * amp).toFixed(1)}`;
        }
        if (end > 0) path += `L${end.toFixed(1)} ${(wy + Math.sin(end * 0.05 - phase) * (0.6 + rough)).toFixed(1)}`;
        laneCoreRef.current?.setAttribute("d", path);
        laneGlowRef.current?.setAttribute("d", path);
        laneFlowRef.current?.setAttribute("d", path);
        laneGradRef.current?.setAttribute("x2", String(Math.max(1, end)));
      }

      // white on dark surfaces, Trastpay blue on light ones
      if (now - toneAt > 140) {
        toneAt = now;
        const hit = document.elementFromPoint(cur.x, cur.y);
        const isDark = !!hit?.closest(DARK);
        if (isDark !== lastDark) {
          lastDark = isDark;
          node.classList.toggle("is-dark", isDark);
          svgRef.current?.classList.toggle("is-dark", isDark);
          trailCoreRef.current?.classList.toggle("is-dark", isDark);
          trailGlowRef.current?.classList.toggle("is-dark", isDark);
          splashRef.current?.classList.toggle("is-dark", isDark);
        }
      }
      node.classList.add("is-on");

      const settled =
        !anim &&
        Math.abs(tg.x - cur.x) < 0.2 &&
        Math.abs(tg.y - cur.y) < 0.2 &&
        Math.abs(tg.s - cur.s) < 0.002 &&
        Math.abs(tg.r - cur.r) < 0.2 &&
        cur.face === faceTarget &&
        Math.abs(vel) < 0.05 &&
        trail.length === 0 &&
        !laneMoving &&
        !leaping &&
        hopAmp < 0.05 &&
        (mode !== "lane" || Math.abs(laneX(sy) - bx) < 0.2);
      if (mode === "lane" && hopAmp < 0.05) hopAmp = 0;
      if (!settled) raf = requestAnimationFrame(frame);
      else if (mode === "lane") {
        // wake up for the next playful leap
        window.clearTimeout(leapTimer);
        leapTimer = window.setTimeout(kick, Math.max(30, leapAt - now + 30));
      }
    };

    function kick() {
      if (!raf) raf = requestAnimationFrame(frame);
    }
    const onResize = () => {
      syncMetrics();
      kick();
    };

    syncMetrics();
    // a page restored below the hero starts straight in the lane
    if (window.scrollY > T()) {
      const x = laneX(window.scrollY);
      Object.assign(cur, { x, y: laneY(), s: sLane(), r: 0 });
      enterLane(performance.now());
    } else {
      Object.assign(cur, { ...hero(window.scrollY), s: sHero(), r: -8 });
    }
    kick();
    window.addEventListener("scroll", kick, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    const ro = new ResizeObserver(onResize);
    ro.observe(document.documentElement);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(leapTimer);
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", onResize);
      ro.disconnect();
    };
  }, [reduced, mounted]);

  if (reduced || !mounted) return null;
  return createPortal(
    <div className="hv1 dd-layer" aria-hidden>
      <svg ref={svgRef} className="dd-trail is-dark" width="100%" height="100%" aria-hidden>
        <defs>
          <linearGradient ref={laneGradRef} id={`ddl${gradId}`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0" />
            <stop offset="55%" stopColor="currentColor" stopOpacity="0.45" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="1" />
          </linearGradient>
        </defs>
        {/* progress wave of the lane */}
        <path ref={laneGlowRef} className="dd-lane__glow" fill="none" stroke={`url(#ddl${gradId})`} strokeLinecap="round" />
        <path ref={laneCoreRef} className="dd-lane__core" fill="none" stroke={`url(#ddl${gradId})`} strokeLinecap="round" />
        {/* foam drifting back along the wake */}
        <path ref={laneFlowRef} className="dd-lane__flow" fill="none" stroke={`url(#ddl${gradId})`} strokeLinecap="round" />
        {/* slipstream of the leaps and dives */}
        <path ref={trailGlowRef} className="dd-trail__glow is-dark" fill="none" strokeLinecap="round" />
        <path ref={trailCoreRef} className="dd-trail__core is-dark" fill="none" strokeLinecap="round" />
      </svg>

      {/* splash ring where it leaves / enters the water */}
      <span ref={splashRef} className="dd-splash is-dark">
        <i />
        <i />
      </span>

      <div ref={fishRef} className="dd is-dark">
        <span className="dd__aura" />
        <span className="dd__wake">
          <i />
          <i />
          <i />
          <i />
        </span>
        <span className="dd__body">
          <span className="dd__swim">
            <Dolphin className="dd__fish" />
          </span>
        </span>
      </div>
    </div>,
    document.body
  );
}

/**
 * The logo's dolphin as a large, calm emblem behind a section (main page: «Предложения для вас» from the left,
 * footer): a soft halo, the water rings of the logo, a glassy gradient dolphin and a thin outline echo.
 * Colour = `currentColor`; size and place come from the placement class (.de--offers / .de--footer).
 */
export function DolphinEmblem({ className = "" }: { className?: string }) {
  // a stable id per placement (useId mismatched between server and client on «/»); the gradient uses the
  // placement's currentColor, so the class is part of the id
  const uid = `emblem-${className.trim().replace(/\s+/g, "-") || "base"}`;
  return (
    <span className={`de ${className}`} aria-hidden>
      <span className="de__halo" />
      <span className="de__ring" />
      <span className="de__ring de__ring--b" />
      <span className="de__float">
        <svg className="de__echo" viewBox="-1 0 101 64" fill="none" focusable="false">
          {PATHS.map((d, i) => (
            <path key={i} d={d} stroke="currentColor" strokeWidth="0.35" />
          ))}
        </svg>
        <svg className="de__mark" viewBox="-1 0 101 64" focusable="false">
          <defs>
            <linearGradient id={`de${uid}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="currentColor" stopOpacity="0.95" />
              <stop offset="55%" stopColor="currentColor" stopOpacity="0.45" />
              <stop offset="100%" stopColor="currentColor" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <g fill={`url(#de${uid})`}>
            {PATHS.map((d, i) => (
              <path key={i} d={d} />
            ))}
          </g>
        </svg>
      </span>
    </span>
  );
}
