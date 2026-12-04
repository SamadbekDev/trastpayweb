import { getSiteImages, siteImageUrl } from "@/api/siteImages";
import BcFaq from "../BcFaq";
import BcHero from "../BcHero";
import { BcAppBanner } from "../CatalogSections";
import { BcBlock, BcHowTo, BcRates } from "../TypeBlocks";
import { BcBeforeAfter, BcRateStairs } from "../TypeSpecific";
import { DOCS_PENDING, PageFrame, howToSteps } from "./shared";

/** Type 6 · Рефинансирование — «Refinans» (Figma «Тип 6»). */
export default async function RefinancePage() {
  const images = await getSiteImages();
  const img = (id: string) => siteImageUrl(images, id);
  return (
    <PageFrame>
      <BcHero
        tag="Тип: рефинансирование"
        title={"Перенесите кредит\nв Трастбанк"}
        text="Выкупим остаток долга по кредиту в другом банке — до 10 млрд сум. Ставка от 20% зависит от выручки бизнеса."
        primary={{ label: "Перекредитоваться", href: "#apply" }}
        secondary={{ label: "Рассчитать ставку", href: "#rates" }}
        stats={[
          { value: "до 10 млрд сум", label: "сумма" },
          { value: "от 20%", label: "ставка" },
          { value: "до 12 мес.", label: "льготный период" },
        ]}
        image={img("businessCredits.hero.refinance")}
      />

      <BcBlock title="Что изменится после рефинансирования" className="lg:!pt-[74px]">
        <BcBeforeAfter
          before={{
            tag: "Сейчас",
            title: "Кредит в другом банке",
            rows: ["Остаток долга", "Текущая ставка", "Срок до окончания договора", "Залог по кредиту"],
          }}
          after={{
            tag: "В Трастбанке",
            title: "Кредит «Refinans»",
            rows: [
              ["Выкупим остаток", "до 10 млрд сум"],
              ["Ставка", "от 20% — по выручке"],
              ["Срок", "не дольше текущего"],
              ["Залог", "можно оставить прежний"],
            ],
          }}
        />
      </BcBlock>

      <BcBlock
        id="rates"
        title="Ставка зависит от выручки"
        lead="Среднемесячная выручка за 12 мес. в процентах от суммы кредита, с учётом экспортной."
        className="lg:!pt-[65px]"
      >
        <BcRateStairs
          items={[
            { rate: "от 20%", label: "ставка", revenue: "от 30%", bar: "#123B78", height: 261 },
            { rate: "от 21%", label: "ставка", revenue: "от 25%", bar: "#2966F2", height: 210 },
            { rate: "от 22%", label: "ставка", revenue: "от 20%", bar: "#7FA3F5", height: 160 },
          ]}
        />
      </BcBlock>

      <div id="apply">
        <BcHowTo
          className="lg:!pt-[89px]"
          title={"Как перекредитоваться\nв Трастбанке"}
          text="Онлайн-заявка на сайте или в офисе банка"
          cta={{ label: "Оставить заявку", href: "#docs" }}
          image={img("businessCredits.howto")}
          steps={howToSteps({
            1: { text: "Банк проверит текущий кредит и выручку" },
            2: { text: "Можно оставить прежний залог" },
            3: { title: "Выкуп кредита", text: "Банк погасит долг в другом банке" },
          })}
        />
      </div>

      <div id="docs">
        <BcRates
          className="lg:!pt-[135px]"
          title="Ставки и условия"
          lead="Ставку определяет офис банка по финансовому положению заёмщика и обеспечению."
          table={{
            title: "Процентные ставки",
            caption: "Сумма до 10 млрд сум · в национальной валюте",
            columns: ["Категория", "Ставка", "Выручка в месяц*", "Льготный"],
            rows: [
              ["A", "от 20%", "от 30% суммы", "до 12 мес."],
              ["B", "от 21%", "от 25% суммы", "до 12 мес."],
              ["C", "от 22%", "от 20% суммы", "до 12 мес."],
            ],
            note: "* Среднемесячная выручка за последние 12 мес. в процентах от суммы кредита, с учётом экспортной.",
          }}
          notice="Требования: работа от 12 мес., вторичный счёт в офисе банка на момент выдачи, нет долга в картотеке №2."
          documents={DOCS_PENDING}
        />
      </div>

      <BcFaq
        className="lg:!mt-[65px]"
        items={[
          { q: "Какой кредит можно рефинансировать?", a: "Кредит в другом банке: Трастбанк выкупит остаток долга — до 10 млрд сум." },
          { q: "От чего зависит ставка?", a: "От среднемесячной выручки за 12 месяцев в процентах от суммы кредита, с учётом экспортной: категория A — от 20%, B — от 21%, C — от 22%." },
          { q: "Сохранится ли льготный период?" },
          { q: "Можно ли оставить прежний залог?", a: "Да, прежний залог можно оставить." },
          { q: "Нужно ли переводить основной счёт?" },
          { q: "На какой срок выдаётся кредит?", a: "Срок — не дольше текущего договора." },
          { q: "Какие документы нужны для заявки?" },
        ]}
      />
      <BcAppBanner />
    </PageFrame>
  );
}
