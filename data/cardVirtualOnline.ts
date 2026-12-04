import type { CardVirtualOnlineConfig } from "@/types/cards";

/**
 * «Виртуальная карта онлайн» fallback, used only when the API sends no `virtualOnline`
 * (texts are edited in CMS «Карты» → «Виртуальная карта»; the picture stays the bundled one).
 */
export const CARD_VIRTUAL_ONLINE: CardVirtualOnlineConfig = {
  title: {
    ru: "Вы можете оформить виртуальную карту онлайн",
    uz: "Virtual kartani onlayn rasmiylashtirishingiz mumkin",
    en: "You can get a virtual card online",
  },
  subtitle: {
    ru: "Для открытия карты нужно скачать приложение",
    uz: "Kartani ochish uchun ilovani yuklab olish kerak",
    en: "To open a card, download the mobile app",
  },
  image: "/images/cards/virtual-card.png",
  stepsTitle: { ru: "Как открыть карту", uz: "Kartani qanday ochish mumkin", en: "How to open a card" },
  steps: [
    {
      id: "v1",
      number: "1",
      title: { ru: "Скачать приложение", uz: "Ilovani yuklab olish", en: "Download the app" },
      description: {
        ru: "Вам необходимо скачать мобильное приложение банка",
        uz: "Bank mobil ilovasini yuklab olishingiz kerak",
        en: "You need to download the bank’s mobile app",
      },
    },
    {
      id: "v2",
      number: "2",
      title: { ru: "Пройти идентификацию", uz: "Identifikatsiyadan o‘tish", en: "Complete identification" },
      description: {
        ru: "Дальше вам необходимо пройти идентификацию в мобильном приложении.",
        uz: "Keyin mobil ilovada identifikatsiyadan o‘tishingiz kerak.",
        en: "Next, complete identification in the mobile app.",
      },
    },
    {
      id: "v3",
      number: "3",
      title: { ru: "Получите карту", uz: "Kartani oling", en: "Get the card" },
      description: {
        ru: "Переводите деньги близким и оплачивайте покупки в приложении банка",
        uz: "Yaqinlaringizga pul o‘tkazing va bank ilovasida xaridlar uchun to‘lang",
        en: "Transfer money to loved ones and pay for purchases in the bank app",
      },
    },
  ],
  ctaText: { ru: "Открыть карту", uz: "Kartani ochish", en: "Open card" },
  ctaHref: "/servisy#trastpay",
};
