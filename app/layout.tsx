import type { Metadata, Viewport } from "next";
import { Roboto } from "next/font/google";
import "./globals.css";
import LangBoot from "@/components/i18n/LangBoot";

const roboto = Roboto({
  weight: ["400"],
  subsets: ["latin", "cyrillic"],
  variable: "--font-roboto",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#004B7C",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://trustbank.uz"),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "ЧАБ «Трастбанк» — Частный акционерный банк Узбекистана",
    template: "%s | ЧАБ «Трастбанк»",
  },
  description:
    "Официальный сайт ЧАБ «Трастбанк» (Узбекистан): кредиты, вклады, пластиковые карты Uzcard/Humo/Visa/Mastercard, денежные переводы, курсы валют и решения для бизнеса.",
  keywords: [
    "Трастбанк",
    "Trastbank",
    "банк Узбекистан",
    "кредиты Ташкент",
    "вклады Узбекистан",
    "курсы валют UZS",
    "РКО для бизнеса",
    "trustbank.uz",
  ],
  authors: [{ name: "ЧАБ «Трастбанк»" }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    siteName: "ЧАБ «Трастбанк»",
    title: "ЧАБ «Трастбанк» — Частный акционерный банк Узбекистана",
    description:
      "Банковские услуги для частных и корпоративных клиентов: кредиты, вклады, карты, переводы, ВЭД и дистанционный банкинг Trastpay.",
    type: "website",
    locale: "ru_RU",
    alternateLocale: ["uz_UZ", "en_US"],
    url: "https://trustbank.uz",
    images: [
      {
        url: "/videos/hero-deposits-poster.webp",
        width: 1200,
        height: 630,
        alt: "ЧАБ «Трастбанк» — Частный акционерный банк Узбекистана",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ЧАБ «Трастбанк» — Частный акционерный банк Узбекистана",
    description:
      "Кредиты, вклады, карты Uzcard/Humo/Visa/Mastercard, переводы, курсы валют и решения для бизнеса.",
    images: ["/videos/hero-deposits-poster.webp"],
  },
};

const BANK_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BankOrCreditUnion",
      "@id": "https://trustbank.uz/#organization",
      name: "ЧАБ «Трастбанк»",
      alternateName: ["Trastbank", "Trustbank"],
      url: "https://trustbank.uz",
      logo: "https://trustbank.uz/images/brand/trastbank-round.svg",
      telephone: "+998712073644",
      address: {
        "@type": "PostalAddress",
        addressCountry: "UZ",
        addressLocality: "Ташкент",
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://trustbank.uz/#website",
      url: "https://trustbank.uz",
      name: "ЧАБ «Трастбанк»",
      publisher: { "@id": "https://trustbank.uz/#organization" },
      inLanguage: ["ru", "uz", "en"],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`scroll-smooth ${roboto.variable}`}>
      <head>
        <link
          rel="preload"
          as="image"
          href="/videos/hero-deposits-poster.webp"
          type="image/webp"
          fetchPriority="high"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(BANK_JSON_LD) }}
        />
      </head>
      <body className="antialiased overflow-x-hidden text-[#08243f] [padding:env(safe-area-inset-top)_env(safe-area-inset-right)_env(safe-area-inset-bottom)_env(safe-area-inset-left)]">
        <LangBoot />
        {children}
      </body>
    </html>
  );
}
