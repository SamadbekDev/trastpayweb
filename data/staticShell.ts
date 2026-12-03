import type { AppBannerConfig, CmsFooterConfig, FooterConfig, HeaderConfig, Language } from "@/types/pageConfig";
import { getLocalizedText } from "@/utils/i18nHelper";

/** «1287, +998 78 140-00-88» → «1287»: the first number of the CMS call centre is the header phone. */
export function headerPhone(callCenter?: string): string {
  return (callCenter || "").split(/[,;]/)[0]?.trim() || "1287";
}

/**
 * The site header is static; only the phone comes from the CMS («Контакты и реквизиты» → call centre).
 */
export function getDefaultHeaderConfig(lang: Language = "ru", callCenter?: string): HeaderConfig {
  const phone = headerPhone(callCenter);
  const isUz = lang === "uz";
  const isEn = lang === "en";
  return {
    logo: "/logo.svg",
    logoText: "TRASTBANK",
    navItems: [
      { id: "private", label: isUz ? "Jismoniy shaxslarga" : isEn ? "Private Clients" : "Частным клиентам", href: "/" },
      { id: "corporate", label: isUz ? "Korporativ mijozlarga" : isEn ? "Corporate Clients" : "Корпоративным клиентам", href: "/biznes" },
      { id: "investors", label: isUz ? "Aksiyador va investorlarga" : isEn ? "Shareholders & Investors" : "Акционерам и инвесторам", href: "/aktsioneram" },
      { id: "about", label: isUz ? "Bank haqida" : isEn ? "About Bank" : "О банке", href: "/o-banke" },
    ],
    utilityLinks: [
      { id: "phone", label: phone, href: `tel:${phone.replace(/[^\d+]/g, "")}` },
      { id: "branches", label: isUz ? "Filiallar" : isEn ? "Branches" : "Филиалы", href: "/filialy" },
    ],
    loginButtonText: isUz ? "Kirish" : isEn ? "Sign in" : "Войти",
    menuButtonText: isUz ? "Menyu" : isEn ? "Menu" : "Меню",
    chips: [
      { id: "products", label: isUz ? "Mahsulotlar" : isEn ? "Products" : "Продукты" },
      { id: "tariffs", label: isUz ? "Tariflar" : isEn ? "Tariffs" : "Тарифы" },
      { id: "family", label: isUz ? "Oila uchun" : isEn ? "For family" : "Для семьи" },
      { id: "premium", label: isUz ? "Premium" : isEn ? "Premium" : "Премиум" },
    ],
  };
}

export function getDefaultFooterConfig(lang: Language = "ru"): FooterConfig {
  const isUz = lang === "uz";
  const isEn = lang === "en";
  const t = (ru: string, uz: string, en: string) =>
    isUz ? uz : isEn ? en : ru;
  return {
    phones: [
      {
        id: "call-center",
        number: "1287",
        note: t(
          "Единый колл-центр ЧАБ «Трастбанк»",
          "«Trastbank» XAB yagona aloqa markazi",
          "Trastbank Unified Call Center"
        ),
      },
      {
        id: "office",
        number: "+998 78 140-00-88",
        note: t(
          "Головной офис: г. Ташкент, ул. Навои, 7",
          "Bosh ofis: Toshkent sh., Navoiy ko‘chasi, 7",
          "Head Office: 7 Navoi St., Tashkent"
        ),
      },
      {
        id: "helpline",
        number: "+998 71 207-36-45",
        note: t(
          "Телефон доверия (Пн–Пт 09:00–18:00)",
          "Ishonch telefoni (Du–Ju 09:00–18:00)",
          "Helpline (Mon–Fri 09:00–18:00)"
        ),
      },
    ],
    socialLabel: t("Мы в социальных сетях", "Biz ijtimoiy tarmoqlarda", "Follow us"),
    social: [
      { id: "tg", label: "Telegram", href: "https://t.me/trustbankuz" },
      { id: "ig", label: "Instagram", href: "https://instagram.com/trustbank.uz" },
      { id: "fb", label: "Facebook", href: "https://facebook.com/trustbank.uz" },
      { id: "yt", label: "YouTube", href: "https://youtube.com" },
    ],
    columns: [
      {
        id: "col-private",
        title: t("Частным клиентам", "Jismoniy shaxslarga", "Private Clients"),
        links: [
          { id: "f-cards", label: t("Пластиковые карты", "Plastik kartalar", "Payment Cards"), href: "/karty" },
          { id: "f-credits", label: t("Кредитование", "Kreditlash", "Loans"), href: "/kredity" },
          { id: "f-deposits", label: t("Вклады", "Omonatlar", "Deposits"), href: "/vklady" },
          { id: "f-transfers", label: t("Денежные переводы", "Pul o‘tkazmalari", "Money Transfers"), href: "/perevody" },
          { id: "f-currency", label: t("Курсы валют", "Valyuta kurslari", "Exchange Rates"), href: "/valyuta" },
          { id: "f-zayavki", label: t("Онлайн-заявки", "Onlayn arizalar", "Online Applications"), href: "/zayavki" },
        ],
      },
      {
        id: "col-business",
        title: t("Бизнесу и банку", "Biznes va bank", "Business & Bank"),
        links: [
          { id: "f-biz", label: t("Корпоративным клиентам", "Korporativ mijozlarga", "Corporate Clients"), href: "/biznes" },
          { id: "f-tariffs", label: t("Тарифы и РКО", "Tariflar va HKK", "Tariffs & Cash Services"), href: "/tarify" },
          { id: "f-services", label: t("Сервисы и ДБО", "Xizmatlar va masofaviy bank", "Digital Services"), href: "/servisy" },
          { id: "f-about", label: t("О банке", "Bank haqida", "About Bank"), href: "/o-banke" },
          { id: "f-investors", label: t("Акционерам и инвесторам", "Aksiyador va investorlarga", "Shareholders & Investors"), href: "/aktsioneram" },
          { id: "f-press", label: t("Пресс-центр и имущество", "Matbuot markazi va mulklar", "Press Center & Real Estate"), href: "/press-tsentr" },
          { id: "f-fin", label: t("Финансовым институтам", "Moliyaviy tashkilotlarga", "Financial Institutions"), href: "/finansovym-institutam" },
          { id: "f-docs", label: t("Законодательство и данные", "Bank qonunchiligi", "Legislation & Open Data"), href: "/dokumenty" },
          { id: "f-blanks", label: t("Бланки и договоры", "Blankalar va shartnomalar", "Forms & Templates"), href: "/blanki" },
          { id: "f-appeals", label: t("Обращения граждан", "Fuqarolar murojaatlari", "Citizens' Appeals"), href: "/obrashcheniya" },
          { id: "f-contacts", label: t("Контакты и карта сайта", "Aloqa va sayt xaritasi", "Contacts & Sitemap"), href: "/karta-sajta" },
        ],
      },
    ],
    mobileTitle: t("Мобильное приложение Trastpay", "Trastpay mobil ilovasi", "Trastpay Mobile App"),
    qr: [
      {
        id: "qr-app",
        label: t("Скачать Trastpay для iOS и Android", "iOS va Android uchun Trastpay", "Download Trastpay for iOS & Android"),
        url: "https://trustbank.uz/uz/services/internet-banking/trustpay/",
      },
    ],
    copyright: t(
      "1994 – 2026 © ЧАБ «ТРАСТБАНК». Все права защищены.",
      "1994 – 2026 © «TRASTBANK» XAB. Barcha huquqlar himoyalangan.",
      "1994 – 2026 © PJSB «TRASTBANK». All rights reserved."
    ),
    license: t(
      "Лицензия Центрального банка Республики Узбекистан на проведение банковских операций № 44 от 21 октября 2017 года. ИНН: 201055090, МФО: 00491.",
      "O‘zbekiston Respublikasi Markaziy bankining 2017-yil 21-oktabrdagi 44-sonli bank operatsiyalarini amalga oshirish litsenziyasi. STIR: 201055090, MFO: 00491.",
      "Banking License No. 44 issued by the Central Bank of Uzbekistan on October 21, 2017. TIN: 201055090, MFO: 00491."
    ),
  };
}

/**
 * The footer as rendered: phones, social links, copyright and licence from the CMS («Контакты и реквизиты»),
 * the app block from the CMS app banner (store links); link columns and captions stay static.
 * Without CMS data the built-in defaults above are used.
 */
export function buildFooterConfig(
  lang: Language,
  cms?: CmsFooterConfig | null,
  appBanner?: AppBannerConfig | null
): FooterConfig {
  const base = getDefaultFooterConfig(lang);
  const L = (x: Parameters<typeof getLocalizedText>[0]) => getLocalizedText(x, lang);
  const stores = (appBanner?.stores || [])
    .filter((x) => x.url?.trim() && x.url.trim() !== "#")
    .map((x) => ({ id: x.id, label: L(x.label), url: x.url.trim() }));
  if (!cms) return stores.length ? { ...base, qr: stores } : base;
  return {
    ...base,
    phones: cms.phones?.length
      ? cms.phones.map((p) => ({ id: p.id, number: p.number, note: L(p.note) }))
      : base.phones,
    social: cms.social?.length ? cms.social : base.social,
    copyright: L(cms.copyright) || base.copyright,
    license: L(cms.license) || base.license,
    qr: stores.length ? stores : base.qr,
  };
}
