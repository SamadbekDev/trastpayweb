import { QUALITY_DUTIES, QUALITY_GOALS } from "@/data/aboutBankContent";
import { Accordion, Callout, Card } from "../ui";

function Items({ items }: { items: string[] }) {
  return (
    <ol className="list-decimal space-y-2 pl-5">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ol>
  );
}

export default function QualityPage() {
  return (
    <Card>
      <p className="text-base leading-6 text-[#110C30]">
        Политика разработана на основании Указа Президента РУз № УП-60 от 28.01.2022 «О Стратегии развития Нового
        Узбекистана на 2022–2026 годы», Постановления № ПП-3270 от 12.09.2017 и международных стандартов
        корпоративного управления. Основная цель — укрепление доверия клиентов, партнёров, акционеров и общества к
        Банку как к устойчивому, технологически развитому и клиентоориентированному финансовому институту.
      </p>
      <div className="mt-4 flex flex-col gap-4">
        <Accordion raised title={`Цели и задачи в области качества (${QUALITY_GOALS.length})`}>
          <Items items={QUALITY_GOALS} />
        </Accordion>
        <Accordion raised title={`Обязательства руководства (${QUALITY_DUTIES.length})`}>
          <Items items={QUALITY_DUTIES} />
        </Accordion>
      </div>
      <Callout className="mt-4">
        Политика является частью системы корпоративного управления, вступает в силу с момента утверждения и
        пересматривается не реже одного раза в два года либо при изменении законодательства, стратегии или условий
        деятельности.
      </Callout>
    </Card>
  );
}
