/**
 * An icon that matches a benefit's wording (ru / uz / en): «Без поручителей» → shield, «Онлайн-заявка» → phone,
 * «Ставка до 23%» → percent… The title decides first, then the text; nothing matched → a check mark.
 * Names are the ones of the home design's <Icon>.
 */
const RULES: [RegExp, string][] = [
  [/%|процент|ставк|кэшб[эе]к|кешб[эе]к|\bfoiz|stavka|keshbek|cashback|\brate|interest/i, "percent"],
  [/поручител|залог|страхов|гарант|безопас|защит|надёжн|надежн|kafil|sug[‘'`ʻ]?urta|kafolat|xavfsiz|ishonchli|guarant|insur|secur|safe|collateral|reliab/i, "shield"],
  [/без визит|не выходя|онлайн|приложени|мобильн|дистанц|onlayn|ilova|\bmobil|masofadan|online|\bapp\b|mobile|remote/i, "phone2"],
  [/быстр|мгновен|минут|сразу|решени|\btez\b|darhol|daqiqa|qaror|fast|instant|quick|minute|decision/i, "bolt"],
  [/партн[её]р|дилер|автосалон|производител|hamkor|diler|avtosalon|ishlab chiqar|partner|dealer|manufactur/i, "briefcase"],
  [/ипотек|квартир|жиль|недвижим|ipoteka|kvartira|\buy\b|uy-joy|ko[‘'`ʻ]?chmas|mortgage|apartment|housing|real estate/i, "home"],
  [/документ|справк|договор|hujjat|ma[‘'`ʻ]?lumotnoma|shartnoma|document|paperwork|certificate|contract/i, "doc"],
  [/карт|karta|\bcard/i, "card"],
  [/валют|доллар|евро|перевод|за рубеж|valyuta|dollar|yevro|o[‘'`ʻ]?tkazma|xorij|currency|\busd\b|\beur\b|transfer|abroad|international/i, "globe"],
  [/капитализ|доход|прибыл|рост|приумнож|kapitalizats|daromad|foyda(?!lan)|o[‘'`ʻ]?sish|capitaliz|income|profit|growth|earn/i, "chart"],
  [/бесплатн|без комисс|bepul|komissiyasiz|free of charge|\bfree\b|no fee|пополн|снят|наличн|сумм|млн|млрд|деньг|бюджет|to[‘'`ʻ]?ldir|yechib|naqd|summa|\bmln\b|\bmlrd\b|\bpul\b|top[- ]?up|withdraw|cash|amount|money|budget/i, "wallet"],
  // JS `\b` only knows Latin letters — Cyrillic whole words use look-arounds instead
  [/срок|месяц|мес\.?(?![а-яё])|(?<![а-яё])(лет|год|года|день|дня|дней)(?![а-яё])|календар|график|muddat|\boy\b|\byil\b|\bkun\b|jadval|\bterm\b|month|year|\bdays?\b|schedule/i, "calendar"],
  [/круглосуточ|24\/7|время|часов|kun-u tun|vaqt|soat|24 hours|time|hour/i, "clock"],
  [/отделени|офис|филиал|визит|банк|bo[‘'`ʻ]?lim|ofis|filial|\bbank|branch|office|visit/i, "bank"],
  [/менеджер|сотрудник|консульт|семь|клиент|поддержк|menejer|xodim|maslahat|oila|mijoz|qo[‘'`ʻ]?llab|manager|staff|consult|family|client|support/i, "users"],
];

/** Icons a card may get from CMS (keep in sync with dashboard BenefitIconSelect). */
const CMS_ICONS = new Set([
  "check", "shield", "percent", "phone2", "bolt", "wallet", "chart", "calendar", "clock",
  "card", "globe", "bank", "users", "briefcase", "home", "doc", "pin", "info",
]);

/**
 * The icon chosen in CMS when it is a known one, else the one matching the wording. Old free-text values
 * («amount», «rate», «safe»…) are not in the list, so those cards follow their wording too.
 */
export function cardIcon(chosen: string | undefined, title?: string, text?: string, fallback = "check"): string {
  const own = chosen?.trim();
  return own && CMS_ICONS.has(own) ? own : benefitIcon(title, text, fallback);
}

export function benefitIcon(title?: string, text?: string, fallback = "check"): string {
  for (const source of [title, text]) {
    if (!source) continue;
    const hit = RULES.find(([re]) => re.test(source));
    if (hit) return hit[1];
  }
  return fallback;
}
