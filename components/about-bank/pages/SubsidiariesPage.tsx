import { Card } from "../ui";

const COMPANIES = [
  { title: "ООО «Trast Leasing» (Траст Лизинг)", text: "Дочерняя лизинговая компания, создана в 2011 году." },
  { title: "ООО «Траст Муамалат»", text: "Курируется заместителем Председателя Правления М. Мадаминжоновым." },
];

export default function SubsidiariesPage() {
  return (
    <Card>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {COMPANIES.map((c) => (
          <div key={c.title} className="rounded-[20px] border border-[#E6E8EC] bg-white px-6 pb-[23px] pt-[25px]">
            <h2 className="text-2xl font-semibold leading-8 text-[#110C30]">{c.title}</h2>
            <p className="mt-1.5 text-sm leading-5 text-[#636678]">{c.text}</p>
          </div>
        ))}
      </div>
      <p className="mt-4 text-sm leading-5 text-[#636678]">
        Страница «Дочерние предприятия» на сайте пустая — компании указаны по данным других разделов.
      </p>
    </Card>
  );
}
