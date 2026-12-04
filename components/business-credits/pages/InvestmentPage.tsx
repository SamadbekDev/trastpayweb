import { getSiteImages, siteImageUrl } from "@/api/siteImages";
import { Box, Building2, Cog, Coins, FileText, Wrench } from "lucide-react";
import BcFaq from "../BcFaq";
import BcHero from "../BcHero";
import { BcAppBanner } from "../CatalogSections";
import { BcBlock, BcCheckLists, BcFeatureCards } from "../TypeBlocks";
import { BcFinanceStructure, BcStepper } from "../TypeSpecific";
import { BcSection } from "../ui";
import { PageFrame } from "./shared";

/** Type 2 · Проектное финансирование — «Инвестиционный кредит» (Figma «Тип 2»). */
export default async function InvestmentPage() {
  const images = await getSiteImages();
  const img = (id: string) => siteImageUrl(images, id);
  return (
    <PageFrame>
      <BcHero
        tone="sand"
        tag="Тип: проектное финансирование"
        title={"Инвестиционный кредит\nна развитие бизнеса"}
        text="Строительство, реконструкция и новое оборудование — до 70% стоимости проекта на срок до 60 месяцев."
        primary={{ label: "Обсудить проект", href: "#requirements" }}
        secondary={{ label: "Требования к проекту", href: "#requirements" }}
        stats={[
          { value: "до 70%", label: "стоимости проекта" },
          { value: "от 24% / от 12%", label: "сум / валюта" },
          { value: "до 60 мес.", label: "срок" },
        ]}
        image={img("businessCredits.hero.investment")}
      />

      <BcBlock
        title="Что можно профинансировать"
        lead="Кредит покрывает весь цикл проекта — от документации до запуска."
        className="lg:!pt-[74px]"
      >
        <BcFeatureCards
          cols={3}
          compact
          items={[
            { icon: Building2, title: "Строительство", text: "Новые производственные и сервисные объекты" },
            { icon: Wrench, title: "Реконструкция", text: "Модернизация действующих объектов" },
            { icon: Cog, title: "Техперевооружение", text: "Замена и обновление технологий" },
            { icon: Box, title: "Оборудование", text: "Покупка и монтаж оборудования" },
            { icon: FileText, title: "Документация", text: "Проектно-сметная документация и экспертиза" },
            { icon: Coins, title: "Оборотный капитал", text: "Связанный с покупкой основных фондов" },
          ]}
        />
      </BcBlock>

      <BcBlock title="Структура финансирования" className="lg:!pt-[65px]">
        <BcFinanceStructure
          bank={{ value: "до 70%", label: "Кредит банка" }}
          own={{ value: "от 30%", label: "Ваше участие" }}
          facts={[
            { value: "от 24%", label: "ставка в сумах" },
            { value: "от 12%", label: "ставка в валюте" },
            { value: "до 60 мес.", label: "срок с учётом окупаемости" },
            { value: "сум / валюта", label: "валюта кредита" },
          ]}
        />
      </BcBlock>

      <BcBlock title="Путь проекта до финансирования" className="lg:!pt-[65px]">
        <BcStepper
          steps={[
            "Заявка и бизнес-план",
            "Анализ ТЭО и окупаемости",
            "Оценка обеспечения",
            "Решение банка",
            "Финансирование проекта",
          ]}
        />
      </BcBlock>

      <BcSection id="requirements" className="lg:!pt-[66px]">
        <BcCheckLists
          left={{
            title: "Требования к заёмщику",
            items: [
              "Юрлицо, зарегистрированное в установленном порядке",
              "Устойчивое финансовое положение, нет риска банкротства",
              "Собственное участие — не менее 30% стоимости проекта",
              "Приоритет — заёмщикам с положительной кредитной историей",
            ],
          }}
          right={{
            title: "Условия кредита",
            items: [
              "Финансирование до 70% стоимости проекта",
              "Срок — до 60 мес., с учётом окупаемости проекта",
              "Ставка: от 24% в сумах, от 12% в валюте",
              "Залог — устраивающий банк, по законодательству",
            ],
          }}
        />
      </BcSection>

      <BcFaq
        className="lg:!mt-[49px]"
        items={[
          { q: "Кто может получить кредит?", a: "Юридическое лицо, зарегистрированное в установленном порядке, с устойчивым финансовым положением и без риска банкротства. Приоритет — заёмщикам с положительной кредитной историей." },
          { q: "Какая ставка по кредиту?", a: "От 24% в сумах и от 12% в валюте." },
          { q: "Как работает возобновляемая кредитная линия?" },
          { q: "Что можно оставить в залог?", a: "Залог — устраивающий банк, по законодательству." },
          { q: "Можно ли получить кредит, если бизнесу меньше 12 месяцев?" },
          { q: "На какой срок выдаётся кредит?", a: "До 60 месяцев, с учётом окупаемости проекта." },
          { q: "Какие документы нужны для заявки?" },
        ]}
      />
      <BcAppBanner />
    </PageFrame>
  );
}
