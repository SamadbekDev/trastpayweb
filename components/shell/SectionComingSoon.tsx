"use client";

import Link from "next/link";
import { ArrowLeft, Crown, Sparkles, Users } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { Language } from "@/types/pageConfig";

interface SectionComingSoonProps {
  variant: "family" | "premium";
  onBackToProducts?: () => void;
}

const COPY = {
  family: {
    badge: {
      ru: "Скоро в Трастбанке",
      uz: "Tez kunda Trastbankda",
      en: "Coming soon at Trastbank",
    },
    title: {
      ru: "Для семьи",
      uz: "Oila uchun",
      en: "For family",
    },
    emptyTitle: {
      ru: "Информация по разделу пока отсутствует",
      uz: "Ushbu bo‘lim bo‘yicha ma’lumot hozircha yo‘q",
      en: "No information available yet",
    },
    description: {
      ru: "Мы готовим специальные семейные продукты, совместные счета, детские карты и выгодные условия для близких. Совсем скоро раздел станет доступен.",
      uz: "Biz oilaviy maxsus mahsulotlar, umumiy hisoblar, bolalar kartalari va yaqinlaringiz uchun qulay shartlarni tayyorlamoqdamiz. Tez orada ushbu bo‘lim ishga tushadi.",
      en: "We are preparing dedicated family banking products, joint accounts, kids cards, and special terms for your loved ones. This section will be available soon.",
    },
    secondaryHref: "/vklady",
    secondaryLabel: {
      ru: "Смотреть вклады",
      uz: "Omonatlarni ko‘rish",
      en: "Explore deposits",
    },
  },
  premium: {
    badge: {
      ru: "Trastbank Premium",
      uz: "Trastbank Premium",
      en: "Trastbank Premium",
    },
    title: {
      ru: "Премиум",
      uz: "Premium",
      en: "Premium",
    },
    emptyTitle: {
      ru: "Информация по разделу пока отсутствует",
      uz: "Ushbu bo‘lim bo‘yicha ma’lumot hozircha yo‘q",
      en: "No information available yet",
    },
    description: {
      ru: "Мы формируем пакет персонального обслуживания, премиальных карт и эксклюзивных привилегий для клиентов Trastbank. Скоро здесь появятся все подробности.",
      uz: "Biz Trastbank mijozlari uchun shaxsiy xizmat ko‘rsatish, premium kartalar va eksklyuziv imtiyozlar to‘plamini shakllantirmoqdamiz. Tez orada barcha tafsilotlar shu yerda bo‘ladi.",
      en: "We are crafting a suite of private banking services, premium cards, and exclusive privileges for Trastbank clients. Full details will appear here soon.",
    },
    secondaryHref: "/karty",
    secondaryLabel: {
      ru: "Смотреть карты",
      uz: "Kartalarni ko‘rish",
      en: "Explore cards",
    },
  },
} as const;

const BACK_LABEL: Record<Language, string> = {
  ru: "Вернуться к продуктам банка",
  uz: "Bank mahsulotlariga qaytish",
  en: "Back to bank products",
};

export default function SectionComingSoon({
  variant,
  onBackToProducts,
}: SectionComingSoonProps) {
  const { i18n } = useTranslation();
  const lang = (i18n.language?.split("-")[0].toLowerCase() as Language) || "ru";
  const content = COPY[variant];
  const isPremium = variant === "premium";

  return (
    <section className="w-full bg-[#FAFAFA] py-10 lg:py-16">
      <div className="mx-auto w-full max-w-[1440px] px-4 lg:px-[60px]">
        <div
          className={`relative overflow-hidden rounded-[28px] border px-6 py-14 sm:px-12 sm:py-20 ${
            isPremium
              ? "border-[#DCE6F7] bg-gradient-to-br from-[#0B1E3D] via-[#102B57] to-[#1A3F7A] text-white"
              : "border-[#E6ECF5] bg-gradient-to-br from-[#F2F6FC] via-[#FFFFFF] to-[#EEF4FF] text-[#1A1A2E]"
          }`}
        >
          {/* Subtle decorative ambient glow */}
          <div
            aria-hidden
            className={`pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full blur-3xl ${
              isPremium ? "bg-[#4B7FFF]/20" : "bg-[#2D68FF]/10"
            }`}
          />
          <div
            aria-hidden
            className={`pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full blur-3xl ${
              isPremium ? "bg-[#7C5CFF]/15" : "bg-[#7BA3F0]/15"
            }`}
          />

          <div className="relative z-10 mx-auto flex max-w-[640px] flex-col items-center text-center">
            {/* Animated institutional emblem */}
            <div className="relative mb-8 flex h-28 w-28 items-center justify-center">
              <span
                aria-hidden
                className={`coming-soon-ring absolute inset-0 rounded-full border ${
                  isPremium ? "border-white/20" : "border-[#1E54E0]/20"
                }`}
              />
              <span
                aria-hidden
                className={`coming-soon-ring-delay absolute inset-2.5 rounded-full border ${
                  isPremium ? "border-white/15" : "border-[#1E54E0]/15"
                }`}
              />
              <div
                className={`coming-soon-float relative flex h-16 w-16 items-center justify-center rounded-2xl shadow-lg ${
                  isPremium
                    ? "bg-white/12 text-[#E5C57B] ring-1 ring-white/20"
                    : "bg-[#1E54E0] text-white shadow-[#1E54E0]/20"
                }`}
              >
                {isPremium ? (
                  <Crown size={30} strokeWidth={1.8} />
                ) : (
                  <Users size={30} strokeWidth={1.8} />
                )}
              </div>
            </div>

            {/* Badge */}
            <span
              className={`mb-4 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-semibold tracking-wide ${
                isPremium
                  ? "bg-white/12 text-[#E8EEF8] ring-1 ring-white/15"
                  : "bg-[#E8F0FE] text-[#1E54E0]"
              }`}
            >
              <Sparkles size={14} />
              {content.badge[lang] || content.badge.ru}
            </span>

            {/* Title */}
            <h1
              className={`text-[32px] font-bold leading-tight sm:text-[42px] ${
                isPremium ? "text-white" : "text-[#1A1A2E]"
              }`}
            >
              {content.title[lang] || content.title.ru}
            </h1>

            {/* Empty-state status line */}
            <p
              className={`mt-3 text-[17px] font-semibold leading-6 sm:text-[19px] ${
                isPremium ? "text-[#C9DCFF]" : "text-[#1E54E0]"
              }`}
            >
              {content.emptyTitle[lang] || content.emptyTitle.ru}
            </p>

            {/* Explanation */}
            <p
              className={`mt-4 max-w-[540px] text-[15px] leading-6 sm:text-[16px] ${
                isPremium ? "text-white/75" : "text-[#5B6472]"
              }`}
            >
              {content.description[lang] || content.description.ru}
            </p>

            {/* Actions */}
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
              {onBackToProducts ? (
                <button
                  type="button"
                  onClick={onBackToProducts}
                  className={`inline-flex h-12 cursor-pointer items-center gap-2 rounded-xl px-6 text-[14px] font-semibold transition-colors ${
                    isPremium
                      ? "bg-white text-[#0B1E3D] hover:bg-white/90"
                      : "bg-[#1E54E0] text-white hover:bg-[#1848c4]"
                  }`}
                >
                  <ArrowLeft size={16} />
                  {BACK_LABEL[lang] || BACK_LABEL.ru}
                </button>
              ) : (
                <Link
                  href="/"
                  className={`inline-flex h-12 items-center gap-2 rounded-xl px-6 text-[14px] font-semibold transition-colors ${
                    isPremium
                      ? "bg-white text-[#0B1E3D] hover:bg-white/90"
                      : "bg-[#1E54E0] text-white hover:bg-[#1848c4]"
                  }`}
                >
                  <ArrowLeft size={16} />
                  {BACK_LABEL[lang] || BACK_LABEL.ru}
                </Link>
              )}

              <Link
                href={content.secondaryHref}
                className={`inline-flex h-12 items-center justify-center rounded-xl px-6 text-[14px] font-semibold transition-colors ${
                  isPremium
                    ? "border border-white/25 bg-white/8 text-white hover:bg-white/15"
                    : "border border-[#D7E2F4] bg-white text-[#1A1A2E] hover:bg-[#F4F7FC]"
                }`}
              >
                {content.secondaryLabel[lang] || content.secondaryLabel.ru}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
