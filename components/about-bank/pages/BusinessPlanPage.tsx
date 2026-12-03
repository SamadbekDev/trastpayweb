"use client";

import { usePageSection } from "@/components/content/PageSectionData";
import { Accordion, Card, DocGrid, H2, Pill } from "../ui";

export default function BusinessPlanPage() {
  const { tasks, archive } = usePageSection("about").businessPlan;
  return (
    <Card tall>
      <p className="text-sm leading-5 text-[#636678]">
        Бизнес-план на 2026 год утверждён Советом Банка 28.11.2025. Направления определяются долгосрочными целями банка и
        задачами Стратегии «Узбекистан — 2030».
      </p>
      <p className="mt-4 text-base leading-6 text-[#110C30]">
        Развитие розничного бизнеса и активная цифровизация — приоритетные направления как на ближайшие годы, так и в
        долгосрочной перспективе. Конкурентные преимущества достигаются за счёт IT, полноты продуктового ряда и
        приближения инфраструктуры банка к клиентам.
      </p>
      <H2 className="mt-4">Стратегические приоритеты</H2>
      <div className="mt-4 flex flex-wrap gap-2">
        <Pill>Новые технологии</Pill>
        <Pill>Рентабельность и баланс риск — доходность</Pill>
        <Pill>Новые направления бизнеса</Pill>
      </div>
      <Accordion className="mt-4" title={`Основные задачи банка (${tasks.length})`}>
        <ol className="list-decimal space-y-2 pl-5">
          {tasks.map((t) => (
            <li key={t.id}>{t.text}</li>
          ))}
        </ol>
      </Accordion>
      <H2 className="mt-4">Архив бизнес-планов</H2>
      <DocGrid
        className="mt-4"
        items={archive.map((d) => ({ ...d, meta: `PDF, ${d.meta}` }))}
      />
    </Card>
  );
}
