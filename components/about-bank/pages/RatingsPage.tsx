import { RATING_DOCS } from "@/data/aboutBankContent";
import { TH } from "../styles";
import { Card, DocGrid, H2 } from "../ui";

const ROWS: [string, string, string, string][] = [
  ["Standard & Poor’s", "28.10.2025", "B+ / B", "Стабильный"],
  ["Ahbor-Reyting", "май 2023", "uzA+", "Позитивный"],
  ["Fitch Ratings", "25.11.2021", "B", "Стабильный"],
  ["Ahbor-Reyting", "18.06.2020", "uzA+", "Позитивный"],
  ["Fitch Ratings", "январь 2018", "B (устойчивость b)", "Стабильный"],
  ["Fitch Ratings", "31.01.2017", "B (устойчивость b)", "Стабильный"],
  ["Ahbor-Reyting", "январь 2017", "uzA+", "Стабильный"],
  ["Ahbor-Reyting", "2012", "uzA", "Стабильный"],
  ["Fitch Ratings", "июнь 2011", "B-", "Стабильный"],
  ["Ахбор-Рейтинг", "2007", "uzB++", "—"],
];

const COLS = "sm:grid-cols-[298px_196px_216px_minmax(0,1fr)]";

export default function RatingsPage() {
  return (
    <Card>
      <div className="flex flex-col rounded-[20px] bg-[#F3F6FD] px-6 pb-[25px] pt-6 sm:flex-row sm:items-center sm:pl-0">
        <div className="flex shrink-0 items-center justify-center text-[56px] font-semibold leading-[64px] text-[#2D6EE3] sm:w-[221px] sm:pr-0">
          B+ / B
        </div>
        <div className="min-w-0 sm:pl-0">
          <p className="text-xs font-semibold uppercase leading-4 text-[#2D6EE3]">
            Standard &amp; Poor’s Global Ratings · 28 октября 2025
          </p>
          <h2 className="mt-[5px] text-2xl font-semibold leading-8 text-[#110C30]">Прогноз «Стабильный»</h2>
          <p className="mt-1.5 text-sm leading-5 text-[#636678] sm:max-w-[600px]">
            S&amp;P подтвердило долгосрочный и краткосрочный кредитные рейтинги на уровне «B+/<wbr />B». Прибыльность выше
            средней по сектору: доходность средних активов — 6,6% в первой половине 2025 г. Прогноз отражает
            высокие запасы капитала и стабильную ликвидность.
          </p>
        </div>
      </div>
      <H2 className="mt-4">История рейтингов</H2>
      <div className="mt-[11px] text-sm leading-5 text-[#110C30]">
        <div className={`hidden gap-0 border-b border-[#E6E8EC] pb-[9px] pt-4 sm:grid ${COLS} ${TH}`}>
          <span>Агентство</span>
          <span>Дата</span>
          <span>Рейтинг</span>
          <span>Прогноз</span>
        </div>
        {ROWS.map((r, i) => (
          <div key={i} className={`grid grid-cols-2 gap-x-4 gap-y-1 border-b border-[#E6E8EC] py-[10px] ${COLS} sm:gap-0`}>
            <span className="font-semibold">{r[0]}</span>
            <span>
              <span className="text-[#636678] sm:hidden">Дата: </span>
              {r[1]}
            </span>
            <span>
              <span className="text-[#636678] sm:hidden">Рейтинг: </span>
              {r[2]}
            </span>
            <span>
              <span className="text-[#636678] sm:hidden">Прогноз: </span>
              {r[3]}
            </span>
          </div>
        ))}
      </div>
      <DocGrid className="mt-4" oddWidth={null} items={RATING_DOCS.map((d) => ({ ...d, meta: `PDF, ${d.meta}` }))} />
    </Card>
  );
}
