import { getSiteImages, siteImageUrl } from "@/api/siteImages";
import BcCalculator from "../BcCalculator";
import BcFaq from "../BcFaq";
import BcHero from "../BcHero";
import { BcDownPayment } from "../BcInteractive";
import { BcAppBanner } from "../CatalogSections";
import { BcBlock, BcHowTo, BcRates } from "../TypeBlocks";
import { BcTransportPrograms } from "../TypeSpecific";
import { DOCS_PENDING, PageFrame, howToSteps } from "./shared";

/** Type 4 · Автокредит — «Автокредит для бизнеса» (Figma «Тип 4»). */
export default async function AutoPage() {
  const images = await getSiteImages();
  const img = (id: string) => siteImageUrl(images, id);
  return (
    <PageFrame>
      <BcHero
        tone="navy"
        tag="Тип: автокредит"
        title={"Транспорт для бизнеса\nв кредит от 22%"}
        text="Новые легковые и грузовые автомобили, автобусы у официальных дилеров. Без первого взноса — при стабильной выручке."
        primary={{ label: "Подобрать транспорт", href: "#calculator" }}
        secondary={{ label: "Ставки", href: "#docs" }}
        stats={[
          { value: "22–24%", label: "ставка" },
          { value: "до 60 мес.", label: "срок" },
          { value: "от 0%", label: "первый взнос" },
        ]}
        image={img("businessCredits.hero.auto")}
      />

      <BcBlock
        title="Выберите программу по типу транспорта"
        lead="Обе программы — для новых автомобилей не старше 1 года, у официальных дилеров."
        className="lg:!pt-[74px]"
      >
        <BcTransportPrograms
          programs={[
            {
              title: "Prestij Avto",
              tag: "Легковые и малотоннажные",
              items: [
                { icon: "car", category: "M1", title: "Легковые", text: "До 8 пассажирских мест" },
                { icon: "truck", category: "N1", title: "Малотоннажные", text: "Грузовые до 3,5 т" },
              ],
            },
            {
              title: "Avto Start",
              tag: "Автобусы и грузовики",
              items: [
                { icon: "bus", category: "M2", title: "Микроавтобусы", text: "Больше 8 мест, до 5 т" },
                { icon: "bus", category: "M3", title: "Автобусы", text: "Больше 8 мест, свыше 5 т" },
                { icon: "truck", category: "N2", title: "Грузовики", text: "3,5–12 т" },
                { icon: "truck", category: "N3", title: "Тяжёлые грузовики", text: "Свыше 12 т" },
              ],
            },
          ]}
        />
      </BcBlock>

      <BcBlock title="Чем больше взнос — тем ниже ставка" className="lg:!pt-[65px]">
        <BcDownPayment
          initial={2}
          note="Без взноса — если у бизнеса непрерывная выручка за последний год, без льготного периода. Ставка Avto Start без взноса уточняется в банке."
          tabs={[
            { label: "Без взноса", values: [{ label: "Prestij Avto", value: "24%" }, { label: "Avto Start", value: "уточняется" }, { label: "Льготный период", value: "—" }] },
            { label: "20%", values: [{ label: "Prestij Avto", value: "23%" }, { label: "Avto Start", value: "24%" }, { label: "Льготный период", value: "до 3 мес." }] },
            { label: "30%", values: [{ label: "Prestij Avto", value: "22%" }, { label: "Avto Start", value: "23%" }, { label: "Льготный период", value: "до 3 мес." }] },
            { label: "40% и выше", values: [{ label: "Prestij Avto", value: "22%" }, { label: "Avto Start", value: "22%" }, { label: "Льготный период", value: "до 3 мес." }] },
          ]}
        />
      </BcBlock>

      <div id="calculator">
        <BcCalculator
          className="lg:!mt-[49px]"
          tabs={[
            { label: "Prestij Avto", maxMonths: 60, grace: "до 3 мес.", rate: "22%" },
            { label: "Avto Start", maxMonths: 60, grace: "до 3 мес.", rate: "23%" },
          ]}
          maxAmount={1_000_000_000}
          labels={{ amount: "Стоимость автомобиля", amountHint: "по договору с дилером", summaryAmount: "Стоимость авто" }}
          collateral={{
            label: "Первый взнос",
            value: "30% стоимости",
            hint: "+ страховой полис на весь срок кредита и оформление залога автомобиля",
          }}
          note="Методика расчёта уточняется в банке. Итоговые условия — по решению кредитного комитета."
          cta={{ label: "Рассчитать", href: "#docs" }}
          image={img("businessCredits.calculator")}
        />
      </div>

      <HowToBlock image={img("businessCredits.howto")} />

      <div id="docs">
        <BcRates
          className="lg:!pt-[135px]"
          title="Ставки и условия"
          lead="Ставка зависит от первого взноса. Без взноса — при непрерывной выручке за последний год, без льготного периода."
          table={{
            title: "Процентные ставки",
            caption: "Срок до 60 мес. · льготный период до 3 мес. · закрытый кредит",
            columns: ["Первый взнос", "Prestij Avto", "Avto Start", "Льготный"],
            rows: [
              ["Без взноса", "24%", "уточняется", "—"],
              ["20%", "23%", "24%", "до 3 мес."],
              ["30%", "22%", "23%", "до 3 мес."],
              ["40% и выше", "22%", "22%", "до 3 мес."],
            ],
            note: "Prestij Avto: категории M1 и N1 (до 3,5 т). Avto Start: M2, M3, N2 (3,5–12 т), N3 (свыше 12 т).",
          }}
          notice="Требования: нет просрочек более 30 дней за 3 мес., основной счёт в офисе банка, безубыточная деятельность."
          documents={DOCS_PENDING}
        />
      </div>

      <BcFaq
        className="lg:!mt-[65px]"
        items={[
          { q: "Какие автомобили можно купить в кредит?", a: "Новые легковые и грузовые автомобили и автобусы не старше 1 года у официальных дилеров." },
          { q: "Чем отличаются Prestij Avto и Avto Start?", a: "Prestij Avto — категории M1 и N1 (до 3,5 т). Avto Start — M2, M3, N2 (3,5–12 т) и N3 (свыше 12 т)." },
          { q: "Можно ли взять кредит без первого взноса?", a: "Да — при непрерывной выручке за последний год, без льготного периода. Ставка Avto Start без взноса уточняется в банке." },
          { q: "Какая ставка по кредиту?", a: "Зависит от первого взноса: от 24% без взноса (Prestij Avto) до 22% при взносе от 30–40%." },
          { q: "Что будет залогом?", a: "Залог автомобиля; также оформляется страховой полис на весь срок кредита." },
          { q: "Можно ли купить автомобиль с пробегом?", a: "Программы рассчитаны на новые автомобили не старше 1 года у официальных дилеров." },
          { q: "Какие документы нужны для заявки?" },
        ]}
      />
      <BcAppBanner />
    </PageFrame>
  );
}

function HowToBlock({ image }: { image: string }) {
  return (
    <BcHowTo
      className="lg:!pt-[41px]"
      title={"Как получить\nавтокредит для бизнеса"}
      text="Онлайн-заявка на сайте или в офисе банка"
      cta={{ label: "Оставить заявку", href: "#docs" }}
      image={image}
      steps={howToSteps()}
    />
  );
}
