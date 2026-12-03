import type { VacanciesConfig } from "@/types/pageConfig";
import { fileHref, fileKind, textLines } from "@/utils/cmsText";
import { Card, DocCard, EmptyNote } from "../ui";

/** «О банке → Вакансии» (Russian design): the open vacancies of the CMS, or the «no vacancies» note, and the form. */
export default function VacanciesPage({ vacancies }: { vacancies?: VacanciesConfig }) {
  const open = (vacancies?.items ?? []).filter((v) => v.active !== false);
  const form = fileHref(vacancies?.formFile);
  const kind = fileKind(vacancies?.formFile);

  return (
    <Card>
      {open.length === 0 ? (
        <EmptyNote
          solid
          icon={
            // eslint-disable-next-line @next/next/no-img-element
            <img src="/images/about-bank/mail.png" alt="" width={34} height={26} className="max-w-none" />
          }
          title="Сейчас открытых вакансий нет"
          className="[&>span:first-child]:w-8"
        >
          Заполните анкету банка и отправьте резюме — мы свяжемся, когда появится подходящая позиция.
        </EmptyNote>
      ) : (
        <ul className="grid gap-4">
          {open.map((v) => {
            const meta = [v.department?.ru, v.location?.ru, v.employment?.ru].filter(Boolean).join(" · ");
            const requirements = textLines(v.requirements?.ru);
            return (
              <li key={v.id} className="rounded-[20px] border border-[#E6E8EC] bg-[#F3F6FD] px-6 py-5">
                <h3 className="text-[18px] font-semibold leading-6 text-[#110C30]">{v.title.ru}</h3>
                {meta && <p className="mt-1 text-xs font-semibold text-[#636678]">{meta}</p>}
                {v.description?.ru && <p className="mt-3 whitespace-pre-line text-[14px] leading-5 text-[#110C30]">{v.description.ru}</p>}
                {requirements.length > 0 && (
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-[14px] leading-5 text-[#110C30]">
                    {requirements.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
          <li>
            <a href="/vakansii#cv" className="text-[14px] font-semibold text-[#2F5BEA] underline">
              Отправить резюме →
            </a>
          </li>
        </ul>
      )}
      {form && (
        <div className="mt-4 sm:max-w-[446px]">
          <DocCard title="Анкета Банка (резюме)" meta={kind || "Файл"} href={form} kind={kind === "PDF" ? "PDF" : "DOC"} />
        </div>
      )}
    </Card>
  );
}
