import { getSiteImages, siteImageUrl } from "@/api/siteImages";
import { TrendingUp, Wallet } from "lucide-react";
import BcFaq from "../BcFaq";
import BcHero from "../BcHero";
import { BcAppBanner } from "../CatalogSections";
import { BcBlock, BcHowTo, BcRates } from "../TypeBlocks";
import { BcCompensation, BcInfoCards } from "../TypeSpecific";
import { DOCS_PENDING, PageFrame, howToSteps } from "./shared";

/** Type 3 · Отраслевая программа — «Кредит для туризма» (Figma «Тип 3»). */
export default async function TourismPage() {
  const images = await getSiteImages();
  const img = (id: string) => siteImageUrl(images, id);
  return (
    <PageFrame>
      <BcHero
        tone="green"
        tag="Тип: отраслевая программа"
        title={"Кредит для туризма\nс компенсацией процентов"}
        text="Для предпринимателей в сфере туризма — на инвестпроекты и оборотные средства. Часть процентов компенсирует государство."
        primary={{ label: "Оставить заявку", href: "#apply" }}
        secondary={{ label: "Как работает компенсация", href: "#compensation" }}
        stats={[
          { value: "до 60 мес.", label: "срок" },
          { value: "≤ 2 ставок ЦБ", label: "ставка" },
          { value: "до 5 лет", label: "компенсация" },
        ]}
        image={img("businessCredits.hero.tourism")}
      />

      <BcBlock title="На что можно взять кредит" className="lg:!pt-[74px]">
        <BcInfoCards
          items={[
            { icon: TrendingUp, title: "Инвестиционные проекты", text: "Новые объекты, ремонт и оснащение для туристического бизнеса" },
            { icon: Wallet, title: "Оборотные средства", text: "Текущие расходы и закупки для работы бизнеса" },
          ]}
        />
      </BcBlock>

      <BcBlock
        id="compensation"
        title="Как работает компенсация «2+3»"
        lead="Компенсацию процентов предоставляет АО «Компания по развитию предпринимательства» на срок до 5 лет."
        className="lg:!pt-[57px]"
      >
        <BcCompensation
          years={[
            { title: "1-й год", text: "Компенсация гарантирована", solid: true },
            { title: "2-й год", text: "Компенсация гарантирована", solid: true },
            { title: "3-й год", text: "При росте выручки от 15% в год", solid: false },
            { title: "4-й год", text: "При росте выручки от 15% в год", solid: false },
            { title: "5-й год", text: "При росте выручки от 15% в год", solid: false },
          ]}
          notes={[
            { title: "Первые 2 года", text: "компенсация предоставляется сразу" },
            { title: "Следующие 3 года", text: "если выручка растёт не менее чем на 15% в год" },
            { title: "Не выполнили норматив", text: "компенсация за период переносится на следующий год" },
          ]}
        />
      </BcBlock>

      <div id="apply">
        <BcHowTo
          className="lg:!pt-[89px]"
          title={"Как получить\nкредит для туризма"}
          text="Онлайн-заявка на сайте или в офисе банка"
          cta={{ label: "Оставить заявку", href: "#docs" }}
          image={img("businessCredits.howto")}
          steps={howToSteps()}
        />
      </div>

      <div id="docs">
        <BcRates
          className="lg:!pt-[135px]"
          title="Условия кредита"
          lead="Ставка — не выше двукратной основной ставки ЦБ. Актуальные условия уточняйте в банке."
          table={{
            title: "Параметры кредита",
            caption: "Для субъектов туризма · в национальной валюте",
            columns: ["Срок", "Ставка", "Вид кредита", "Валюта"],
            rows: [["до 60 мес.", "≤ 2 ставок ЦБ", "Кредитная линия или закрытый", "Сум"]],
            note: "Сумма кредита определяется по проекту. Источник — собственные и привлечённые средства банка.",
          }}
          notice="Обеспечение — любое, не противоречащее законодательству и устраивающее банк."
          documents={DOCS_PENDING}
        />
      </div>

      <BcFaq
        className="lg:!mt-[65px]"
        items={[
          { q: "Кто может получить кредит?", a: "Предприниматели в сфере туризма — на инвестиционные проекты и оборотные средства." },
          { q: "Как работает компенсация процентов?", a: "Компенсацию предоставляет АО «Компания по развитию предпринимательства» на срок до 5 лет: первые 2 года — сразу, следующие 3 года — если выручка растёт не менее чем на 15% в год. Если норматив не выполнен, компенсация за период переносится на следующий год." },
          { q: "Какая максимальная ставка?", a: "Ставка — не выше двукратной основной ставки ЦБ." },
          { q: "На какие цели можно потратить кредит?", a: "На инвестиционные проекты (новые объекты, ремонт и оснащение для туристического бизнеса) и оборотные средства." },
          { q: "Что можно оставить в залог?", a: "Обеспечение — любое, не противоречащее законодательству и устраивающее банк." },
          { q: "На какой срок выдаётся кредит?", a: "До 60 месяцев." },
          { q: "Какие документы нужны для заявки?" },
        ]}
      />
      <BcAppBanner />
    </PageFrame>
  );
}
