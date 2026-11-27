import { VACANCY_DOC } from "@/data/aboutBankContent";
import { Card, DocCard, EmptyNote } from "../ui";

export default function VacanciesPage() {
  return (
    <Card>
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
      <div className="mt-4 sm:max-w-[446px]">
        <DocCard {...VACANCY_DOC} />
      </div>
    </Card>
  );
}
