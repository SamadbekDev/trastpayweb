import { Card } from "../ui";

const ROWS: [string, string][] = [
  ["Полное наименование", "Частный акционерный банк «Трастбанк»"],
  ["Сокращённое наименование", "ЧАБ «Трастбанк»"],
  ["Адрес", "100011, Узбекистан, Ташкент, ул. Навои, 7"],
  ["Call center", "1287, +998 78 140-00-88"],
  ["Телефон доверия", "+998 71 207-36-45"],
  ["Факс", "+998 71 244-76-61"],
  ["E-mail", "info@trustbank.uz"],
  ["Сайт", "trustbank.uz"],
  ["Режим работы", "09:00–18:00"],
  ["МФО", "00491"],
  ["ИНН", "201055090"],
  ["ОКЭД", "64190"],
];

export default function RequisitesPage() {
  return (
    <Card>
      <dl className="text-sm leading-5 text-[#110C30]">
        {ROWS.map(([k, v]) => (
          <div
            key={k}
            className="grid grid-cols-1 gap-1 border-b border-[#E6E8EC] py-[10px] sm:grid-cols-[316px_minmax(0,1fr)] sm:gap-0"
          >
            <dt className="font-semibold">{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
