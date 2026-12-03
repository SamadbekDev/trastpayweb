"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { usePageSection } from "@/components/content/PageSectionData";
import { Card, CardLead, CardTitle, cx } from "../ui";

const FIELD =
  "inv-input h-[45px] w-full rounded-[12px] border border-[#E6E8EC] bg-white px-4 text-sm leading-5 text-[#110C30] outline-none placeholder:text-[#636678] focus:border-[#2D6EE3]";

export default function HotlinePage() {
  const { faq, pageTexts } = usePageSection("investors");
  const t = pageTexts.hotline;
  const [open, setOpen] = useState<number | null>(null);
  const [sent, setSent] = useState(false);
  return (
    <>
      <Card wide>
        <CardTitle>{t.contactsTitle}</CardTitle>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="rounded-[20px] bg-[#2D6EE3] p-6 text-white">
            <p className="text-xs leading-4 text-white/90">{t.hotlineLabel}</p>
            <p className="mt-2 text-[32px] font-semibold leading-10">{t.hotlinePhone}</p>
            <p className="mt-2 text-sm leading-5 text-white/85">{t.hotlineHours}</p>
          </div>
          <div className="rounded-[20px] bg-[#F3F6FD] p-6">
            <p className="text-xs font-semibold leading-4 text-[#2D6EE3]">{t.securitiesLabel}</p>
            <p className="mt-2 text-[32px] font-semibold leading-10 text-[#110C30]">{t.securitiesPhone}</p>
            <p className="mt-2 text-sm leading-5 text-[#636678]">{t.securitiesExt}</p>
          </div>
        </div>
      </Card>
      <Card wide>
        <CardTitle>{t.askTitle}</CardTitle>
        <CardLead>{t.askLead}</CardLead>
        <form
          className="mt-4 grid grid-cols-1 gap-x-3 gap-y-3 md:grid-cols-2"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          {[
            { key: "name", label: t.nameLabel, placeholder: t.namePlaceholder, type: "text" },
            { key: "phone", label: t.phoneLabel, placeholder: "+998", type: "tel" },
            { key: "email", label: t.emailLabel, placeholder: "name@mail.uz", type: "email" },
            { key: "subject", label: t.subjectLabel, placeholder: t.subjectPlaceholder, type: "text" },
          ].map((f) => (
            <label key={f.key} className="block">
              <span className="mb-2 block text-xs leading-4 text-[#636678]">{f.label}</span>
              <input type={f.type} placeholder={f.placeholder} className={FIELD} />
            </label>
          ))}
          <label className="block md:col-span-2">
            <span className="mb-2 block text-xs leading-4 text-[#636678]">{t.messageLabel}</span>
            <textarea
              placeholder={t.messagePlaceholder}
              className="inv-input block h-[112px] w-full resize-none rounded-[12px] border border-[#E6E8EC] bg-white px-4 py-3 text-sm leading-5 text-[#110C30] outline-none placeholder:text-[#636678] focus:border-[#2D6EE3]"
            />
          </label>
          <div className="md:col-span-2">
            <button
              type="submit"
              className="h-12 rounded-[12px] bg-[#2D6EE3] px-6 text-sm font-semibold leading-5 text-white transition-colors hover:bg-[#2459C0]"
            >
              {t.submit}
            </button>
            {sent && (
              <p role="status" className="mt-3 text-sm leading-5 text-[#636678]">
                {t.sent}
              </p>
            )}
          </div>
        </form>
      </Card>
      <Card wide>
        <CardTitle>{t.faqTitle}</CardTitle>
        {t.faqLead && <CardLead>{t.faqLead}</CardLead>}
        <ul className="mt-4 flex flex-col gap-4">
          {faq.map(({ id, text: q }, i) => {
            const isOpen = open === i;
            return (
              <li key={id} className="rounded-[16px] border border-[#E6E8EC]">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex min-h-[66px] w-full items-center justify-between gap-4 px-6 py-3 text-left"
                >
                  <span className="text-sm font-semibold leading-5 text-[#110C30]">{q}</span>
                  <Plus
                    aria-hidden
                    size={18}
                    strokeWidth={2.2}
                    className={cx("shrink-0 text-[#2D6EE3] transition-transform", isOpen && "rotate-45")}
                  />
                </button>
                {isOpen && (
                  <p className="px-6 pb-4 text-sm leading-5 text-[#636678]">{t.faqAnswer}</p>
                )}
              </li>
            );
          })}
        </ul>
      </Card>
    </>
  );
}
