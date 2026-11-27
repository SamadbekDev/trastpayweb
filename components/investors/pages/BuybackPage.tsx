"use client";

import { Card, CardTitle, EmptyNote } from "../ui";

const STEPS = [
  { n: "01", title: "Согласие ЦБ РУз", text: "Предварительное согласие регулятора на приобретение акций." },
  { n: "02", title: "Соответствие законодательству", text: "Сделка проводится по нормам профильного законодательства." },
];

export default function BuybackPage() {
  return (
    <Card wide>
      <CardTitle>Порядок приобретения банком собственных акций</CardTitle>
      <p className="mt-4 text-base leading-6 text-[#110C30]">
        Приобретение банком собственных акций проводится после предварительного согласия Центрального банка Республики
        Узбекистан и в соответствии с профильным законодательством.
      </p>
      <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
        {STEPS.map((s) => (
          <div key={s.n} className="rounded-[16px] border border-[#E6E8EC] px-6 py-6">
            <p className="text-xs font-semibold leading-4 text-[#2D6EE3]">{s.n}</p>
            <p className="mt-2 text-2xl font-semibold leading-8 text-[#110C30]">{s.title}</p>
            <p className="mt-2 text-sm leading-5 text-[#636678]">{s.text}</p>
          </div>
        ))}
      </div>
      <EmptyNote title="История сделок не публикуется" className="mt-4">
        На странице описан порядок выкупа. Сведения о конкретных сделках раскрываются через существенные факты.
      </EmptyNote>
    </Card>
  );
}
