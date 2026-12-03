"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { pickText, useLang } from "@/hooks/useLang";
import "./section-nav.css";

type Item = { el: HTMLElement; label: string };

/** Minimum number of sections on a page before the navigator shows up. */
const MIN_SECTIONS = 3;

/** A section's name: `data-nav-label`, else its first heading (aria-label wins over split / animated text). */
function labelOf(sec: HTMLElement): string {
  const own = sec.dataset.navLabel?.trim();
  if (own) return own;
  const h = sec.querySelector<HTMLElement>("h1, h2, h3");
  if (!h) return "";
  return (h.getAttribute("aria-label") || h.textContent || "").replace(/\s+/g, " ").trim();
}

/** The page's top-level sections that have a name (nested sections and `data-nav-skip` are left out). */
function collect(root: HTMLElement): Item[] {
  const all = Array.from(root.querySelectorAll<HTMLElement>("section, [data-nav-label]"));
  const items: Item[] = [];
  for (const el of all) {
    if (el.closest("[data-nav-skip]")) continue;
    if (items.some((x) => x.el.contains(el))) continue; // nested inside a section already listed
    if (!el.offsetParent && getComputedStyle(el).position !== "fixed") continue; // hidden
    const label = labelOf(el);
    if (label) items.push({ el, label });
  }
  return items;
}

/**
 * Page navigator on the right edge: one short line per section, the current one longer and in brand blue.
 * Hovering (or focusing) a line shows the section's name; clicking scrolls to it.
 */
export default function SectionNav({ rootSelector = "main" }: { rootSelector?: string }) {
  const pathname = usePathname();
  const lang = useLang();
  const [items, setItems] = useState<Item[]>([]);
  const [active, setActive] = useState(0);
  const current = useRef<Item[]>([]);

  // find the sections; again when the page changes (route, late CMS data, language switch)
  useEffect(() => {
    const root = document.querySelector<HTMLElement>(rootSelector);
    if (!root) return;
    let t = 0;
    const scan = () => {
      const next = collect(root);
      const prev = current.current;
      const same = prev.length === next.length && next.every((x, i) => prev[i].el === x.el && prev[i].label === x.label);
      if (same) return;
      current.current = next;
      setItems(next);
    };
    scan();
    const mo = new MutationObserver(() => {
      window.clearTimeout(t);
      t = window.setTimeout(scan, 250);
    });
    // a language switch rewrites the heading text / aria-label in place, without new nodes
    mo.observe(root, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["aria-label", "data-nav-label"],
    });
    // and after the switch has rendered, read the names once more
    const late = window.setTimeout(scan, 60);
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(late);
      mo.disconnect();
    };
  }, [pathname, rootSelector, lang]);

  // the current section: the last one whose top has passed a third of the screen
  useEffect(() => {
    if (items.length < MIN_SECTIONS) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.35;
      let idx = 0;
      items.forEach((x, i) => {
        if (x.el.getBoundingClientRect().top <= line) idx = i;
      });
      // at the very bottom the last section is current even if it is short
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) idx = items.length - 1;
      setActive(idx);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  const go = useCallback(
    (i: number) => {
      const el = items[i]?.el;
      if (!el) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const top = el.getBoundingClientRect().top + window.scrollY - 16;
      window.scrollTo({ top: Math.max(0, top), behavior: reduce ? "auto" : "smooth" });
      setActive(i);
    },
    [items]
  );

  if (items.length < MIN_SECTIONS) return null;

  return (
    <nav className="sn" aria-label={pickText(lang, "Навигация по разделам", "Bo‘limlar bo‘yicha navigatsiya", "Section navigation")}>
      <ul className="sn__list">
        {items.map((x, i) => (
          <li key={i}>
            <button
              type="button"
              className={`sn__item${i === active ? " is-active" : ""}`}
              onClick={() => go(i)}
              aria-label={x.label}
              aria-current={i === active ? "true" : undefined}
            >
              <span className="sn__line" aria-hidden />
              <span className="sn__tip" aria-hidden>
                {x.label}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
