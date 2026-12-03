/** Forms of /zayavki (`?tab=`); shared by the server route and the client page. Labels are keys of PAGES_DICT. */
export type ApplicationTab = "card" | "credit" | "business" | "appeal";

export const APPLICATION_TABS: { id: ApplicationTab; label: string }[] = [
  { id: "card", label: "Заказать карту" },
  { id: "credit", label: "Заявка на кредит" },
  { id: "business", label: "Для бизнеса (РКО / кредит)" },
  { id: "appeal", label: "Обращение граждан" },
];

export function toApplicationTab(raw: string | string[] | undefined): ApplicationTab {
  const tab = Array.isArray(raw) ? raw[0] : raw;
  return APPLICATION_TABS.find((x) => x.id === tab)?.id ?? "card";
}
