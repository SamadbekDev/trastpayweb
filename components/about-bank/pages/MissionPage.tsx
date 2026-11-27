import { Goal, HandHeart, Landmark, UsersRound, type LucideIcon } from "lucide-react";
import { Card, H2 } from "../ui";

const FACTS: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Goal, title: "Наша цель", text: "стать лучшими в качестве предоставляемых современных банковских услуг." },
  { icon: Landmark, title: "Наша задача", text: "переход от количественного роста к качественным изменениям." },
  { icon: UsersRound, title: "Клиент", text: "главная ценность Банка." },
  { icon: HandHeart, title: "Доверие", text: "наш капитал!" },
];

const PRINCIPLES = [
  {
    n: "01",
    title: "Прозрачность",
    text: "Дорожа безупречной деловой репутацией, банк осуществляет свою деятельность в соответствии с законодательством Узбекистана, честно, своевременно и в полном объеме выполняет все обязательства перед акционерами, партнерами и клиентами. Наша информационная открытость — основа высокого уровня доверия к банку.",
  },
  {
    n: "02",
    title: "Взаимное доверие",
    text: "Мы дорожим доверием клиентов, считая его основой развития бизнеса банка, и укрепляем наши отношения на взаимовыгодных условиях.",
  },
  {
    n: "03",
    title: "Профессионализм",
    text: "Сотрудники банка — высококвалифицированные специалисты. Банк создает условия для постоянного повышения квалификации, заботится о социальной защищенности и мотивации сотрудников.",
  },
  {
    n: "04",
    title: "Новаторство",
    text: "Банк активно использует опыт и знания отечественного и иностранного бизнеса, а также собственные достижения. Мы стремимся к внедрению инновационных финансовых продуктов.",
  },
];

export default function MissionPage() {
  return (
    <Card>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-[52px] lg:gap-y-6">
        {FACTS.map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-[20px] border border-[#E6E8EC] bg-[#F4F6F9] p-6">
            <span className="flex size-10 items-center justify-center rounded-[8px] bg-[#DBE5F8] text-[#2D6EE3]">
              <Icon size={20} strokeWidth={2} />
            </span>
            <p className="mt-3 text-sm font-semibold leading-5 text-[#110C30]">{title}</p>
            <p className="mt-3 text-sm leading-5 text-[#636678]">{text}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 space-y-4 text-base leading-6 text-[#110C30] lg:mt-14">
        <p>
          Мы работаем для наших клиентов и вместе с нашими клиентами, постоянно предлагая им новые возможности
          сотрудничества. Мы считаем, что партнерские отношения и взаимное доверие Клиента и Банка — залог
          всеобщего благополучия и процветания.
        </p>
        <p>Содействие приумножению капитала наших клиентов — наша профессия и источник наших доходов.</p>
      </div>
      <H2 className="mt-4">Принципы, на которых мы строим бизнес</H2>
      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-x-3">
        {PRINCIPLES.map((p) => (
          <div key={p.n} className="rounded-[20px] border border-[#E6E8EC] bg-white p-6">
            <p className="text-[20px] font-semibold leading-6 text-[#2D6EE3]">{p.n}</p>
            <p className="mt-1.5 text-2xl font-semibold leading-8 text-[#110C30]">{p.title}</p>
            <p className="mt-1.5 text-sm leading-5 text-[#636678]">{p.text}</p>
          </div>
        ))}
      </div>
    </Card>
  );
}
