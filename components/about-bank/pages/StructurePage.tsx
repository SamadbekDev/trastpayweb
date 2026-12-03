"use client";

import Link from "next/link";
import { useState } from "react";
import { Card, DocCard } from "../ui";

type Dept = { name: string; head: string; text: string; phone?: string; slug?: string };

const NO_TEXT = "Описание функций на сайте отсутствует.";

const GROUPS: { id: string; title: string; items: Dept[] }[] = [
  {
    id: "control",
    title: "Управление и контроль",
    items: [
      { name: "Секретариат Председателя Правления", head: "Бекчанов Сухроб Хурсандович", text: NO_TEXT, slug: "sekretariat-predsedatelya-pravleniya" },
      { name: "Департамент внутреннего аудита", head: "Хурсанов Джасурбек Бахтиярович", text: "Аудит и мониторинг внутреннего контроля, надёжности учёта и отчётности; консультации Совету банка.", phone: "71 244-76-31", slug: "departament-vnutrennego-audita" },
      { name: "Департамент стратегического развития", head: "Урманова Сураё Саидахмедовна", text: "Предложения по стратегическим целям развития банка.", phone: "71 207-62-11", slug: "departament-strategicheskogo-razvitiya" },
      { name: "Департамент по управлению банковскими рисками", head: "Сагдуллаев Алишер Гайбатуллаевич", text: "Идентификация и управление рисками, надзор за экономическими нормативами.", phone: "71 207-62-50", slug: "departament-upravleniya-bankovskimi-riskami" },
      { name: "Департамент комплаенс-контроля", head: "Камбаров Бахром Шавкатович", text: "Предотвращение легализации преступных доходов и финансирования терроризма.", phone: "71 244-76-51", slug: "departament-vnutrennego-kontrolya" },
      { name: "Юридический департамент", head: "Хужакулов Лазизжон Бахтиёрович", text: "Правовая защита деятельности банка.", phone: "71 207-36-44", slug: "departament-yuridicheskoy-sluzhby" },
      { name: "Исполнительный аппарат", head: "Салихов Музаффар Юсупджанович", text: "Контроль исполнения поручений, протоколы заседаний, помощь филиалам.", phone: "71 207-62-68", slug: "apparat-rukovodstva-banka" },
      { name: "Офис управления проектами", head: "Исмаилов Фагани Алиевич", text: "Реализация проектов, управление портфелем проектов." },
      { name: "Генеральный директор по управлению данными (CDO)", head: "Хажимуратов Шерзод Юлдашович", text: NO_TEXT, phone: "71 207-62-66", slug: "generalnyy-direktor-po-upravleniyu-dannymi-chief-data-officer" },
    ],
  },
  {
    id: "finance",
    title: "Финансы и учёт",
    items: [
      { name: "Департамент казначейства", head: "Расулов Жамшид Султанмурадович", text: "Ликвидность, валютная позиция, денежные потоки, управление активами и пассивами.", phone: "71 207-62-72", slug: "departament-kaznacheystva" },
      { name: "Департамент бухгалтерского учёта и отчётности", head: "Маматкулов Анвар Бойкузиевич", text: "Ведение бухучёта и отчётности.", slug: "departament-bukhgalterskogo-ucheta-i-statistiki" },
      { name: "Управление внедрения МСФО", head: "Файзуллаев Саидмухтор Амонович", text: "Резервы под потери, трансформация отчётности по МСФО.", phone: "71 207-62-23", slug: "upravlenie-vnedreniya-mezhdunarodnykh-standartov-finansovoy-otchetnosti" },
      { name: "Департамент экономического анализа и статистики", head: "Мухаммедярова Милэуша Фагимовна", text: "Анализ активов, пассивов, доходов, расходов и рентабельности.", phone: "71 207-62-20", slug: "departament-ekonomicheskogo-analiza-i-statistiki" },
      { name: "Управление ценных бумаг", head: "Зияев Азиз Абдухакимович", text: "Уставный капитал, вложения и операции с ценными бумагами.", phone: "71 244-76-58", slug: "upravlenie-tsennykh-bumag" },
    ],
  },
  {
    id: "credit",
    title: "Кредитование и инвестиции",
    items: [
      { name: "Департамент кредитования", head: "Мубараков Бобир Алиакбарович", text: "Кредитная политика, координация кредитных процессов филиалов.", phone: "71 207-62-35" },
      { name: "Центр координации инвестиционной деятельности", head: "Акрамов Дилмурод", text: "Финансирование проектов, управление кредитным риском.", slug: "tsentr-koordinatsii-investitsionnoy-deyatelnosti-i-soprovozhdeniya-proektov" },
      { name: "Управление по иностранным кредитным линиям", head: "Насриева Назира Бадриддиновна", text: "Мониторинг проектов, сверка импортных контрактов, ПОД/ФТ.", phone: "71 207-36-44 (468)" },
      { name: "Департамент по работе с проблемными активами", head: "Набиев Махир Тахирович", text: NO_TEXT, phone: "71 207-63-05", slug: "departament-po-rabote-s-problemnymi-aktivami-i-monitoringu" },
      { name: "Департамент ВЭД и валютных операций", head: "Пай Вячеслав Ильич", text: "Корреспондентские отношения, конвертация, валютный контроль офисов.", phone: "71 207-62-55" },
    ],
  },
  {
    id: "retail",
    title: "Розница и клиенты",
    items: [
      { name: "Департамент розничного бизнеса", head: "Ғозиев Шамшодбек Дилшодович (в.б.)", text: "Пункты переводов и ЦБУ, вклады, кредитование физлиц.", phone: "71 207-62-34" },
      { name: "Департамент пластиковых карт", head: "Нишонов Нармон Турсунбоевич", text: "Безналичные расчёты, терминалы, банкоматы.", phone: "71 207-62-32" },
      { name: "Департамент денежного обращения и кассовой работы", head: "Муртазаев Камалиддин Бабаниязович", text: "Обмен валюты, кассовые операции, монеты и слитки.", phone: "71 207-62-56" },
      { name: "Департамент координации банковских подразделений", head: "Дусмухамедов Ойбек Суратбекович", text: "Сеть офисов, обслуживание корпоративных клиентов.", phone: "71 207-62-77", slug: "upravlenie-koordinatsii-deyatelnosti-filialov" },
      { name: "Департамент по защите прав потребителей", head: "Ханбабаева Шахло Джалолитдинходжаевна", text: "Защита прав потребителей, финграмотность, «Телефон доверия».", phone: "71 207-62-80", slug: "departament-po-rabote-s-obrashcheniyami" },
      { name: "Управление маркетинга и рекламы", head: "Каракишьян Марина Александровна", text: "Маркетинговая стратегия, исследования, анализ конкурентов.", phone: "71 207-62-39" },
      { name: "Информационная служба", head: "Марупов Жонибек Хамрокулович", text: "Информационная политика, СМИ, веб-ресурсы.", phone: "71 207-62-43", slug: "informatsionnaya-slujba" },
    ],
  },
  {
    id: "tech",
    title: "Технологии и обеспечение",
    items: [
      { name: "Департамент цифровой трансформации", head: "Акрамов Дониёр Мамурович", text: "Банковское ПО, автоматизация и цифровизация процессов.", phone: "71 207-63-07" },
      { name: "Департамент банковской безопасности и IT", head: "Нурмухамедов Рустам Валиевич", text: NO_TEXT },
      { name: "Управление методологии банковских операций", head: "Мурадов Саид Уралович", text: "Нормативные документы и внутренние акты банка.", phone: "71 244-06-80" },
      { name: "Департамент по работе с персоналом", head: "Рахимов Носиржон Абдузахирович", text: "Подбор, обучение и оценка персонала.", phone: "71 207-62-30", slug: "departament-po-rabote-s-personalom" },
      { name: "Департамент управления делами", head: "Муратов Сарвар Музаффарович", text: "Материально-техническое и хозяйственное обеспечение.", phone: "71 120-33-20", slug: "departament-upravleniya-delami" },
    ],
  },
];

const tel = (p: string) => `tel:+998${p.replace(/\s*\(.*\)$/, "").replace(/\D/g, "")}`;

export default function StructurePage() {
  const [active, setActive] = useState(GROUPS[0].id);

  return (
    <Card>
      <DocCard
        className="w-fit"
        title="Структура ЧАБ «Трастбанк»"
        meta="PDF, 76.75 KB"
        href="/upload/medialibrary/516/gttaxn7a2yjy8acncme8wzx5ib0l85ig/Tarkibiy-tuzilma-RUS_-_-Nusxa-ko_chirmoq-_2_.pdf"
      />
      <nav aria-label="Направления" className="mt-4 flex flex-wrap gap-x-2 gap-y-2">
        {GROUPS.map((g) => {
          const on = g.id === active;
          return (
            <a
              key={g.id}
              href={`#${g.id}`}
              onClick={() => setActive(g.id)}
              aria-current={on ? "true" : undefined}
              className={
                on
                  ? "inline-flex h-11 items-center gap-1.5 rounded-full bg-[#2D6EE3] lg:h-[38px] px-3.5 text-sm font-semibold leading-5 text-white"
                  : "inline-flex h-11 items-center gap-1.5 rounded-full border lg:h-[38px] border-[#E6E8EC] bg-white px-3.5 text-sm font-semibold leading-5 text-[#110C30] transition-colors hover:border-[#2D6EE3]/40"
              }
            >
              {g.title}
              <span className={on ? "font-medium text-white/80" : "font-medium text-[#636678]"}>{g.items.length}</span>
            </a>
          );
        })}
      </nav>
      {GROUPS.map((g) => (
        <section key={g.id} id={g.id} className="mt-6 scroll-mt-24 first:mt-[23px]">
          <h2 className="text-2xl font-semibold leading-8 text-[#110C30]">{g.title}</h2>
          <ul className="mt-2 flex flex-col gap-2">
            {g.items.map((d) => (
              <li key={d.name} className="rounded-[16px] border border-[#E6E8EC] bg-white p-4 pl-6">
                <div className="flex items-start justify-between gap-4 text-sm leading-5">
                  {d.slug ? (
                    <Link
                      href={`/o-banke/struktura/${d.slug}`}
                      className="-my-3 block min-w-0 break-words py-3 font-semibold text-[#110C30] transition-colors hover:text-[#2D6EE3] lg:my-0 lg:py-0"
                    >
                      {d.name}
                    </Link>
                  ) : (
                    <span className="min-w-0 break-words font-semibold text-[#110C30]">{d.name}</span>
                  )}
                  {d.phone ? (
                    <a href={tel(d.phone)} className="-my-3 block shrink-0 whitespace-nowrap py-3 font-semibold text-[#2D6EE3] hover:underline lg:my-0 lg:py-0">
                      {d.phone}
                    </a>
                  ) : (
                    <span className="shrink-0 font-semibold text-[#2D6EE3]">—</span>
                  )}
                </div>
                <p className="mt-0.5 text-sm leading-5 text-[#636678]">{d.head}</p>
                <p className="mt-2 text-sm leading-5 text-[#636678]">{d.text}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </Card>
  );
}
