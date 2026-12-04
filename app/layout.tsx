import type { Metadata, Viewport } from "next";
import "./globals.css";
import LangBoot from "@/components/i18n/LangBoot";
import AiChat from "@/components/chat/AiChat";
import { SiteImagesProvider } from "@/components/SiteImagesProvider";
import { getSiteImages, siteImageUrl } from "@/api/siteImages";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#004B7C",
};

const BASE_METADATA: Metadata = {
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
  },
  twitter: {
    card: "summary_large_image",
    title: "ЧАБ «Трастбанк» — Частный акционерный банк Узбекистана",
    description:
      "Кредиты, вклады, карты Uzcard/Humo/Visa/Mastercard, переводы, курсы валют и решения для бизнеса.",
  },
};

/** Site metadata; the link-preview picture is the CMS slot «site.ogImage» (no bundled copy). */
export async function generateMetadata(): Promise<Metadata> {
  const og = siteImageUrl(await getSiteImages(), "site.ogImage");
  if (!og) return BASE_METADATA;
  return {
    ...BASE_METADATA,
    openGraph: {
      ...BASE_METADATA.openGraph,
      images: [{ url: og, width: 1200, height: 630, alt: "ЧАБ «Трастбанк» — Частный акционерный банк Узбекистана" }],
    },
    twitter: { ...BASE_METADATA.twitter, images: [og] },
  };
}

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

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const siteImages = await getSiteImages();
  return (
    <html lang="ru" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(BANK_JSON_LD) }}
        />
      </head>
      <body className="antialiased overflow-x-hidden text-[#08243f] [padding:env(safe-area-inset-top)_env(safe-area-inset-right)_env(safe-area-inset-bottom)_env(safe-area-inset-left)]">
        <LangBoot />
        <SiteImagesProvider images={siteImages}>{children}</SiteImagesProvider>
        <AiChat />
      </body>
    </html>
  );
}
