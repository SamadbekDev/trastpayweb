import type { Language } from "@/types/pageConfig";

/** Copy of the «coming soon» pages /dlya-semi and /premium (until the sections get CMS content). */
export const COPY = {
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

export const BACK_LABEL: Record<Language, string> = {
  ru: "Вернуться к продуктам банка",
  uz: "Bank mahsulotlariga qaytish",
  en: "Back to bank products",
};
