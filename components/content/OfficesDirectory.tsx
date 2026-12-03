"use client";

import { useMemo, useState } from "react";
import { useLang } from "@/hooks/useLang";
import useOfficesPageConfig from "@/hooks/useOfficesPageConfig";
import type { DepositOffice, OfficesPageConfig } from "@/types/deposits";
import { getLocalizedText } from "@/utils/i18nHelper";
import { tr } from "@/i18n/tr";
import { UI_DICT } from "@/i18n/dict/ui";
import { Icon } from "@/components/home/shared/icons";

const quotes = (s: string) => s.replace(/"([^"]+)"/g, "«$1»");
const tel = (s: string) => `tel:${s.replace(/[^\d+]/g, "")}`;

/**
 * Offices of «Офисы и банкоматы» (CMS, GET /content/published/offices → locations) with a search, in the main
 * page's design (a white pg-panel; the heading comes from the surrounding PageSection). Used on /kontakty and
 * /filialy; pass `config` when the page already has the offices loaded.
 */
export default function OfficesDirectory({ config: given }: { config?: OfficesPageConfig | null }) {
  const lang = useLang();
  const t = (s: string) => tr(lang, s, UI_DICT);
  const [q, setQ] = useState("");
  const { config: fetched } = useOfficesPageConfig(given ?? undefined);
  const config = given ?? fetched;
  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    const source: DepositOffice[] = config?.locations ?? [...(config?.offices ?? []), ...(config?.atms ?? [])];
    const all = source
      .filter((o) => o.type !== "atm")
      .map((o) => ({
        id: o.id,
        name: quotes(getLocalizedText(o.name, lang)),
        address: getLocalizedText(o.address, lang),
        city: getLocalizedText(o.city, lang),
        phone: o.phone?.trim() || "",
        helpline: o.helpline?.trim() || "",
        inn: o.inn?.trim() || "",
      }))
      .filter((o) => o.name.trim());
    return needle ? all.filter((o) => `${o.name} ${o.address} ${o.city}`.toLowerCase().includes(needle)) : all;
  }, [q, lang, config]);

  return (
    <div id="ofisy" className="pg-panel" data-rv style={{ scrollMarginTop: 96 }}>
      <label style={{ position: "relative", display: "block", marginBottom: 18 }}>
        <span style={{ position: "absolute", left: 16, top: 16, color: "var(--line-400)" }}>
          <Icon name="search" size={20} />
        </span>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t("Поиск по городу или названию офиса")}
          aria-label={t("Поиск по городу или названию офиса")}
          className="pg-input"
          style={{ paddingLeft: 48 }}
        />
      </label>
      <div className="pg-table-wrap pg-prose">
        <table style={{ minWidth: 720 }}>
          <thead>
            <tr>
              <th>{t("Офис")}</th>
              <th>{t("Адрес")}</th>
              <th>{t("Телефон")}</th>
              <th>{t("Телефон доверия")}</th>
              <th>{t("ИНН")}</th>
            </tr>
          </thead>
          <tbody>
            {list.map((o) => (
              <tr key={o.id}>
                <td style={{ fontWeight: 600 }}>{o.name}</td>
                <td>{o.address || "—"}</td>
                <td style={{ whiteSpace: "nowrap" }}>{o.phone ? <a href={tel(o.phone)}>{o.phone}</a> : "—"}</td>
                <td style={{ whiteSpace: "nowrap" }}>{o.helpline || "—"}</td>
                <td>{o.inn || "—"}</td>
              </tr>
            ))}
            {!list.length ? (
              <tr>
                <td colSpan={5} className="pg-empty">
                  {t("Ничего не найдено")}
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
