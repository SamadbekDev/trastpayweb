"use client";

import { useMemo, useState } from "react";
import { TH } from "../styles";
import { Card } from "../ui";

type Office = [name: string, address: string, phone: string, inn: string];

const OFFICES: Office[] = [
  ["Операционное управление", "100011, Ташкент, Шайхантахурский р-н, ул. Навои, 7", "(+998 71) 244-76-22", "201055090"],
  ["ОБУ «Ташкент»", "100043, Ташкент, Чиланзарский р-н, пр. Бунёдкор, кв. «Е», 11а", "(+998 71) 230-40-88", "202302376"],
  ["ОБУ «Яккасарай»", "100100, Ташкент, ул. Уриксор, 3-й проезд, 1Б", "(+998 71) 281-53-10", "207159130"],
  ["ОБУ «Дархан»", "100000, Ташкент, пл. Хамида Алимджана, 5Б", "(+998 71) 237-28-49", "203088136"],
  ["Цифровой ОБУ", "Ташкент, Яккасарайский р-н, ул. Махмуда Таробия, 44", "(0355) 506-07-78", "—"],
  ["Бектемирский ОБУ", "111500, Бектемирский р-н, ул. Мехнатабад, 82", "(0365) 505-01-61", "—"],
  ["Наманганский ОБУ", "160130, г. Наманган, ул. Нодира, 8", "(0369) 227-10-27", "207038123"],
  ["Термезский ОБУ", "190112, г. Термез, ул. Навбахор, 13Г", "(0376) 228-35-03", "207041374"],
  ["Андижанский ОБУ", "170100, г. Андижан, ул. Лермонтова, 45", "+998 74 224-71-15", "207103984"],
  ["Самаркандский ОБУ", "140103, г. Самарканд, ул. Мирзо Улугбек, 47А", "(0355) 701-69-62", "207154984"],
  ["Каршинский ОБУ", "180106, г. Карши, ул. Ислама Каримова, 1а", "(0355) 403-99-56", "207193684"],
  ["Ферганский ОБУ", "150117, г. Фергана, ул. Маърифат, 8", "(0373) 244-40-60", "207212517"],
  ["Джизакский ОБУ", "130100, г. Джизак, ул. Ш. Рашидова, 114", "(0372) 226-03-60", "207277547"],
  ["Бухарский ОБУ", "200104, г. Бухара, ул. Богишамол, 2/1", "(0365) 505-01-61", "—"],
  ["ЦБУ «Гулистон»", "г. Гулистан, МСГ Тараккиёт, ул. Ахмада Яссавий, 16", "—", "—"],
  ["ЦБУ «Навоий»", "г. Навои, ул. Фаровон, 122/19", "—", "—"],
  ["ЦБУ «Нукус»", "г. Нукус, ул. академика С. Камолова, 27/3", "—", "—"],
  ["ЦБУ «Турткул»", "Турткульский р-н, МСГ Беруний, ул. Нукус", "—", "—"],
  ["ЦБУ «Хива»", "г. Хива, МСГ «Янги хаёт», ул. Феруз, 83", "—", "—"],
  ["ЦБУ «Хоразм»", "г. Ургенч, ул. Ал-Хоразмий, 73", "—", "—"],
];

const COLS = "sm:grid-cols-[236px_357px_167px_minmax(0,1fr)]";

export default function OfficesPage() {
  const [q, setQ] = useState("");
  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? OFFICES.filter((o) => (o[0] + " " + o[1]).toLowerCase().includes(s)) : OFFICES;
  }, [q]);

  return (
    <Card>
      <label className="block">
        <span className="sr-only">Поиск по городу или названию офиса</span>
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Поиск по городу или названию офиса"
          className="block h-[46px] w-full rounded-[12px] border border-[#E6E8EC] bg-white px-4 text-sm leading-5 text-[#110C30] outline-none transition-colors placeholder:text-[#636678] focus:border-[#2D6EE3]"
        />
      </label>
      <div className="mt-4 text-sm leading-5 text-[#110C30]">
        <div className={`hidden border-b border-[#E6E8EC] pb-2 pt-3 sm:grid ${COLS} ${TH}`}>
          <span>Офис</span>
          <span>Адрес</span>
          <span>Телефон доверия</span>
          <span>ИНН</span>
        </div>
        {rows.map(([name, address, phone, inn]) => (
          <div key={name} className={`grid grid-cols-1 gap-0.5 border-b border-[#E6E8EC] py-[10px] ${COLS} sm:gap-0`}>
            <span className="font-semibold">{name}</span>
            <span className="pr-5">{address}</span>
            <span>
              <span className="text-[#636678] sm:hidden">Телефон: </span>
              {phone}
            </span>
            <span>
              <span className="text-[#636678] sm:hidden">ИНН: </span>
              {inn}
            </span>
          </div>
        ))}
        {rows.length === 0 && <p className="py-6 text-[#636678]">Ничего не найдено.</p>}
      </div>
    </Card>
  );
}
