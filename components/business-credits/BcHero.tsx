/* eslint-disable @next/next/no-img-element -- local artwork, same as the rest of the home design (unoptimized) */
import Link from "next/link";
import { Icon, PageHero, type Crumb } from "@/components/home/page/kit";

export type BcHeroTone = "blue" | "sand" | "green" | "cream" | "navy";

export interface BcHeroProps {
  tag: string;
  title: string;
  text: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  stats: readonly { value: string; label: string }[];
  image: string;
  imageAlt?: string;
  /** kept for the page data; every page now uses the deep Trastpay-blue hero of the main page */
  tone?: BcHeroTone;
  /** `catalog` — «Кредиты для бизнеса»; `page` — one program */
  size?: "catalog" | "page";
  imageClassName?: string;
}

const CRUMBS: Crumb[] = [
  { label: "Главная", href: "/" },
  { label: "Корпоративным клиентам", href: "/biznes" },
];

/**
 * Hero of «Кредиты для бизнеса» in the main page's design (components/home PageHero): crumbs, tag, the two-tone title,
 * text and buttons on the left; the artwork with the key figures in a glass card on the right.
 * Rendered inside a PageRoot (app/biznes/kredity).
 */
export default function BcHero({ tag, title, text, primary, secondary, stats, image, imageAlt = "", size = "page" }: BcHeroProps) {
  const plain = title.replace(/\s*\n\s*/g, " ");
  return (
    <PageHero
      crumbs={[...CRUMBS, ...(size === "page" ? [{ label: "Кредиты для бизнеса", href: "/biznes/kredity" }] : []), { label: plain }]}
      eyebrow={tag}
      title={plain}
      lead={text}
      cta={
        <>
          <Link href={primary.href} className="tb-btn tb-btn--sun">
            {primary.label}
            <Icon name="arrow" className="tb-arrow" />
          </Link>
          {secondary ? (
            <Link href={secondary.href} className="tb-btn tb-btn--ghost">
              {secondary.label}
            </Link>
          ) : null}
        </>
      }
      aside={
        <aside className="tf-links pg-hero-media">
          {image ? <img src={image} alt={imageAlt} /> : null}
          <dl className="pg-facts pg-facts--3">
            {stats.map((s) => (
              <div key={s.label}>
                <dt className="tb-num">{s.value}</dt>
                <dd>{s.label}</dd>
              </div>
            ))}
          </dl>
        </aside>
      }
    />
  );
}
