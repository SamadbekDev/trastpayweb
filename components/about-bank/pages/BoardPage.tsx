import { Card } from "../ui";

type Member = {
  initials: string;
  name: string;
  position: string;
  duties: string;
  education: string;
  experience: string;
  hours: string;
  phone?: string;
  /** The design leaves one blank line under this description. */
  extraGap?: boolean;
  /** Footer follows the info block instead of sticking to the card bottom (two cards of the design). */
  footerNatural?: boolean;
  /** One card of the design has a 31px high button. */
  smallButton?: boolean;
  /** Space above the footer in px (the frames vary between 8 and 19). */
  footerGap?: number;
};

const BOOKING = "https://qabulxona.trastbank.uz/ru/";

const MEMBERS: Member[] = [
  {
    initials: "НС",
    name: "Нормухамедов Сардор Рифатович",
    position: "Председатель Правления",
    duties:
      "Общий надзор за деятельностью Правления. Департаменты: персонал, юридический, риски, стратегия, безопасность и IT, проблемные активы; Секретариат, Информационная служба, Управление делами, Исполнительный аппарат.",
    education: "ТФИ (2002), БФА РУз (2007) — банковское дело",
    experience: "в банк. системе с 2002, в должности с 2017",
    hours: "Пн–Пт 08:00–11:00",
    phone: "(+99871) 207-62-01",
  },
  {
    initials: "ГК",
    name: "Габбазов Камил Габбазович",
    position: "Заместитель Председателя Правления",
    duties:
      "Кредитный департамент, экономический анализ, бухучёт, иностранные кредитные линии, МСФО. Офисы «Ташкент», «Дархан», «Карши», «Джизак», «Бухара», ООО «Траст Лизинг». Председатель Кредитной комиссии.",
    education: "ТашГУ (1999), ТФИ (2006) — менеджмент, бухучёт",
    experience: "в банк. системе с 1995, в должности с 2017",
    hours: "Пн–Пт 08:00–11:00",
    phone: "(+99871) 207-62-05",
    extraGap: true,
  },
  {
    initials: "КЗ",
    name: "Курганов Зиёвуддин Мухиддинович",
    position: "Заместитель Председателя Правления",
    duties:
      "Казначейство, ценные бумаги, защита прав потребителей, инвестиции, ВЭД и валютные операции. ОПЕРУ, офисы «Самарканд», «Бектемир», «Термез».",
    education: "ТФИ (2003), БФА РУз (2008) — налоги, проектное финансирование",
    experience: "в банк. системе с 2003, в должности с 2017",
    hours: "Пн–Пт 08:00–11:00",
    phone: "(+99871) 207-62-08",
    footerNatural: true,
    smallButton: true,
    footerGap: 8,
  },
  {
    initials: "ММ",
    name: "Мадаминжонов Машхурбек Ёқубжон ўғли",
    position: "Заместитель Председателя Правления",
    duties:
      "Розничный бизнес, кассовая работа, пластиковые карты, маркетинг. Офисы «Яккасарой», «Цифровой», «Наманган», «Андижан», «Фергана», ООО «Траст Муамалат».",
    education: "АнДИЭИ (2008), магистратура БФА (2021)",
    experience: "в банк. системе с 2003, в должности с 2026",
    hours: "Пн–Пт 09:00–18:00",
    footerGap: 12,
  },
  {
    initials: "МА",
    name: "Маматкулов Анвар Бойкузиевич",
    position: "Директор Департамента бухучёта и отчётности — главный бухгалтер",
    duties: "Департамент бухгалтерского учёта и отчётности.",
    education: "ТГЭУ (2004) — экономика",
    experience: "в банк. системе с 2005, в должности с 2021",
    hours: "Пн–Пт 09:00–18:00",
    phone: "(+99871) 207-62-09",
    footerGap: 12,
  },
  {
    initials: "УС",
    name: "Урманова Сураё Саидахмедовна",
    position: "Директор Департамента стратегического развития",
    duties: "Департамент стратегического развития.",
    education: "ТашПИ (1979), ТГЭУ (1999) — банковское дело",
    experience: "в банк. системе с 1993, в должности с 2004",
    hours: "Пн–Пт 09:00–18:00",
    phone: "(+99871) 207-62-11",
    footerNatural: true,
    footerGap: 11,
  },
  {
    initials: "ММ",
    name: "Мухаммедярова Милэуша Фагимовна",
    position: "Директор Департамента экономического анализа и статистики",
    duties: "Департамент экономического анализа и статистики.",
    education: "ТФИ (1997) — финансы и кредит",
    experience: "в банк. системе с 1991, в должности с 2009",
    hours: "Пн–Пт 09:00–18:00",
    phone: "(+99871) 207-62-20",
    footerGap: 11,
  },
  {
    initials: "ХЛ",
    name: "Хужақулов Лазизжон Бахтиёрович",
    position: "Директор Юридического департамента",
    duties: "Юридический департамент.",
    education: "—",
    experience: "—",
    hours: "Пн–Пт 09:00–18:00",
  },
  {
    initials: "КБ",
    name: "Камбаров Бахром Шавкатович",
    position: "Директор Департамента комплаенс-контроля",
    duties: "Департамент комплаенс-контроля.",
    education: "ТашГУ (1999) — международные экономические отношения",
    experience: "в банк. системе с 2008, в должности с 2009",
    hours: "Пн–Пт 09:00–18:00",
    phone: "(+99871) 244-76-51",
  },
  {
    initials: "РД",
    name: "Расулов Джамшид Султанмурадович",
    position: "Член Правления (должность не указана)",
    duties: "—",
    education: "—",
    experience: "—",
    hours: "Пн–Пт 08:00–11:00",
  },
];

function MemberCard({ m }: { m: Member }) {
  const rows: [string, string][] = [
    ["Образование", m.education],
    ["Стаж", m.experience],
    ["Приём граждан", m.hours],
  ];
  return (
    <article className="flex gap-4 rounded-[20px] border border-[#E6E8EC] bg-white p-6">
      <span
        aria-hidden
        className="flex size-14 shrink-0 items-center justify-center rounded-full bg-[#F3F6FD] text-sm font-semibold leading-5 text-[#2D6EE3]"
      >
        {m.initials}
      </span>
      <div className="flex min-w-0 flex-1 flex-col">
        <h2 className="text-2xl font-semibold leading-8 text-[#110C30]">{m.name}</h2>
        <p className="mt-1.5 text-sm font-semibold leading-5 text-[#2D6EE3]">{m.position}</p>
        <p className="mt-1.5 text-sm leading-5 text-[#636678]">{m.duties}</p>
        {m.extraGap && <span aria-hidden className="block h-5" />}
        <dl className="mt-[13px] flex flex-col gap-[3.5px] text-xs leading-[16.5px]">
          {rows.map(([k, v]) => (
            <div key={k} className="grid grid-cols-[116px_minmax(0,1fr)] gap-0">
              <dt className="text-[#636678]">{k}</dt>
              <dd className="font-semibold text-[#110C30]">{v}</dd>
            </div>
          ))}
        </dl>
        <div
          className={`flex items-center justify-between gap-3 ${m.footerNatural ? "" : "mt-auto"}`}
          style={m.footerNatural ? { marginTop: m.footerGap ?? 15 } : { paddingTop: m.footerGap ?? 15 }}
        >
          {m.phone ? (
            <a
              href={`tel:${m.phone.replace(/[^\d+]/g, "")}`}
              className="text-sm font-semibold leading-5 text-[#2D6EE3] hover:underline"
            >
              {m.phone}
            </a>
          ) : (
            <span className="text-sm font-semibold leading-5 text-[#2D6EE3]">Телефон не указан</span>
          )}
          <a
            href={BOOKING}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex shrink-0 items-center rounded-[10px] bg-[#2D6EE3] px-4 ${m.smallButton ? "h-[31px]" : "h-10"} text-[13px] font-semibold leading-5 text-white transition-colors hover:bg-[#2459C0]`}
          >
            Записаться на приём
          </a>
        </div>
      </div>
    </article>
  );
}

export default function BoardPage() {
  return (
    <Card>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {MEMBERS.map((m) => (
          <MemberCard key={m.name} m={m} />
        ))}
      </div>
    </Card>
  );
}
