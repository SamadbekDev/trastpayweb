import Link from "next/link";
import type { ReactNode } from "react";
import {
  ArrowRight,
  Factory,
  ReceiptText,
  RefreshCw,
  TrendingUp,
  Truck,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import type { BcIcon } from "@/types/pages";

/**
 * Building blocks of the «Кредиты для бизнеса» pages (Figma «Юр продукты — новые типы страниц»).
 * Sizes are measured from the 1440px frames: 1280 content, 32px panel radius, 40px H2.
 */

export const cx = (...c: (string | false | null | undefined)[]) =>
  c.filter(Boolean).join(" ");

export const BC_ICONS: Record<BcIcon, LucideIcon> = {
  wallet: Wallet,
  trending: TrendingUp,
  truck: Truck,
  invoice: ReceiptText,
  refresh: RefreshCw,
  factory: Factory,
};

/** Page column: 1280 content on the 1440 frame (the shared `container-page` gutters). */
export function BcContainer({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <div id={id} className={cx("container-page", className)}>
      {children}
    </div>
  );
}

/** Section wrapper with the 72px rhythm of the Figma frames. */
export function BcSection({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cx("scroll-mt-24 pt-12 lg:pt-20", className)}>
      <BcContainer>{children}</BcContainer>
    </section>
  );
}

export function BcH2({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={cx(
        "text-[28px] font-bold leading-[34px] text-[#0F0F17] lg:text-[40px] lg:leading-[48px]",
        className
      )}
    >
      {children}
    </h2>
  );
}

export function BcLead({ children }: { children: ReactNode }) {
  return (
    <p className="mt-2 text-[16px] leading-6 text-[#6B7280] lg:text-[18px] lg:leading-[27px]">
      {children}
    </p>
  );
}

type ButtonVariant = "primary" | "white" | "outline" | "ghost-white";

const BUTTON_STYLES: Record<ButtonVariant, string> = {
  primary: "bg-[#2966F2] text-white hover:bg-[#1F55D6]",
  white: "bg-white text-[#0F0F17] hover:bg-[#F6F8FC]",
  outline:
    "border border-[#B7C4E8] bg-transparent text-[#2F3441] hover:bg-white",
  "ghost-white": "border border-white/90 bg-transparent text-white hover:bg-white/10",
};

export function BcButton({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cx(
        "inline-flex h-[51px] items-center justify-center rounded-xl px-7 text-[16px] font-semibold leading-5 transition-colors",
        BUTTON_STYLES[variant],
        className
      )}
    >
      {children}
    </Link>
  );
}

/** White rounded icon tile used on cards and tiles. */
export function BcIconTile({
  icon,
  size = 44,
  tone = "light",
}: {
  icon: BcIcon;
  size?: number;
  tone?: "light" | "soft" | "glass" | "navy";
}) {
  const Icon = BC_ICONS[icon];
  return (
    <span
      className={cx(
        "inline-flex shrink-0 items-center justify-center rounded-xl",
        tone === "light" && "bg-white text-[#2966F2]",
        tone === "soft" && "bg-[#E7EEFC] text-[#2966F2]",
        tone === "glass" && "bg-white/15 text-white",
        tone === "navy" && "bg-[#2A5596] text-white"
      )}
      style={{ width: size, height: size }}
    >
      <Icon size={Math.round(size * 0.5)} strokeWidth={1.75} />
    </span>
  );
}

export function BcMoreLink({ href, className }: { href: string; className?: string }) {
  return (
    <Link
      href={href}
      className={cx(
        "inline-flex min-h-11 items-center gap-1.5 text-[14px] font-semibold leading-5 text-[#2966F2] hover:underline lg:min-h-0",
        className
      )}
    >
      Подробнее
      <ArrowRight size={16} strokeWidth={2} />
    </Link>
  );
}

/** Rounded grey chip (key condition of a programme). */
export function BcChip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex h-[34px] items-center rounded-full bg-[#F1F3F7] px-[18px] text-[14px] font-medium leading-4 text-[#374151]">
      {children}
    </span>
  );
}
