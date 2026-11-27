import { Card, DocCard } from "../ui";

export default function AnticorruptionPage() {
  return (
    <Card>
      <p className="text-[15.5px] leading-6 text-[#110C30]">
        Политика в области противодействия коррупции разработана на основе Законов РУз «О банках и банковской
        деятельности» и «О противодействии коррупции», Указов Президента о совершенствовании системы противодействия
        коррупции и стандарта ISO 37001:2016. Она определяет цели и принципы борьбы с коррупцией, механизмы
        отчётности, меры предупреждения и ответственность.
      </p>
      <div className="mt-4 sm:max-w-[446px]">
        <DocCard
          title="Антикоррупционная политика"
          meta="PDF"
          href="/upload/medialibrary/a24/203y395bker04yhwdy0dqrg1qp21xvze/Antikorruptsionnaya_politika.pdf"
        />
      </div>
      <div id="soobshchit" className="mt-4 rounded-[20px] border border-[#FBC9C2] bg-[#FEF4F3] p-6 pb-[26px]">
        <h2 className="text-2xl font-semibold leading-8 text-[#110C30]">Столкнулись с коррупцией?</h2>
        <p className="mt-[9px] text-sm leading-5 text-[#636678]">
          Если вы стали свидетелем коррупционного поведения должностных лиц банка, сообщите комплаенс-офицеру.
        </p>
        <div className="mt-[17px] flex flex-wrap gap-2.5">
          <a
            href="tel:+998712073645"
            className="inline-flex h-11 items-center rounded-[10px] bg-[#2D6EE3] px-[18.5px] text-sm font-semibold leading-5 text-white transition-colors hover:bg-[#2459C0]"
          >
            (+998 71) 207-36-45
          </a>
          <a
            href="mailto:anti_korrupsiya@trustbank.uz"
            className="inline-flex h-11 items-center rounded-[10px] border border-[#2D6EE3] bg-[#F3F6FD] px-[18px] text-sm font-semibold leading-5 text-[#2D6EE3] transition-colors hover:bg-[#E8EFFC]"
          >
            anti_korrupsiya@trustbank.uz
          </a>
        </div>
      </div>
    </Card>
  );
}
