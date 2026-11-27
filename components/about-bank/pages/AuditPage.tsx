import { TH } from "../styles";
import { Card } from "../ui";

const ROWS = [
  {
    name: "Хурсанов Жасурбек Бахтиёрович",
    role: "Директор департамента внутреннего аудита",
    spec: "Экономика; маркетинг",
    since: "с 2006",
    post: "с 2019",
  },
  {
    name: "Хусанов Шахбоз Мухиддинович",
    role: "Начальник управления финансового аудита",
    spec: "Профессиональное образование",
    since: "с 2003",
    post: "с 2019",
  },
  {
    name: "Исмаилова Гулчехра Тулкуновна",
    role: "Аудитор управления контроля расчётно-кассовых операций",
    spec: "Управление водными ресурсами, банковское дело",
    since: "с 2007",
    post: "с 2019",
  },
  {
    name: "Ихтихатова Гульзар Калмуратовна",
    role: "Аудитор управления финансового аудита",
    spec: "Финансы, управление госфинансами",
    since: "2008–2010, с 2012",
    post: "с 2018",
  },
  {
    name: "Холиёров Хомид Бойназарович",
    role: "Аудитор управления финансового аудита",
    spec: "Финансы",
    since: "с 2008",
    post: "с 2019",
  },
];

const COLS = "sm:grid-cols-[368px_236px_166px_minmax(0,1fr)]";

export default function AuditPage() {
  return (
    <Card>
      <div className="text-sm leading-5 text-[#110C30]">
        <div className={`hidden border-b border-[#E6E8EC] pb-[10px] pt-[14px] sm:grid ${COLS} ${TH}`}>
          <span>Сотрудник</span>
          <span>Специальность</span>
          <span>Стаж в банк. системе</span>
          <span>В должности</span>
        </div>
        {ROWS.map((r) => (
          <div key={r.name} className={`grid grid-cols-1 gap-1 border-b border-[#E6E8EC] py-[11.5px] ${COLS} sm:gap-0`}>
            <div className="pr-6">
              <p className="font-medium">{r.name}</p>
              <p className="mt-[3px] text-xs leading-4 text-[#636678]">{r.role}</p>
            </div>
            <span className="pr-6 leading-[20.5px]">
              <span className="text-[#636678] sm:hidden">Специальность: </span>
              {r.spec}
            </span>
            <span>
              <span className="text-[#636678] sm:hidden">Стаж в банк. системе: </span>
              {r.since}
            </span>
            <span>
              <span className="text-[#636678] sm:hidden">В должности: </span>
              {r.post}
            </span>
          </div>
        ))}
        <p className="pt-[17px] text-sm leading-5 text-[#636678]">Телефон департамента: (+99895) 143-56-02</p>
      </div>
    </Card>
  );
}
