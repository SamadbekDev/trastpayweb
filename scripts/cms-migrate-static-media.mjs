// Moves every content picture bundled in public/ into the CMS media store (dashboard-api → MongoDB GridFS)
// and points the content at it, so the site has no static content pictures left:
//
//   • CMS «Изображения сайта» (siteImages): empty slots ← the picture the landing used to bundle;
//   • CMS content: local static paths (/images/…, /videos/…, /upload/…image), leftover placehold.co /
//     Unsplash stubs, external pictures (e.g. flagcdn.com) and the empty fields the landing used to fill
//     with bundled artwork (product icons, credit pictures, app banner phones, offer/news cards);
//   • old-site pages (data/legacy/*.json, scripts/legacy/*.json): /upload/…image → /api/media/<id>.
//
//   node scripts/cms-migrate-static-media.mjs <path to dashboard-api/.env>           dry run: prints the plan
//   node scripts/cms-migrate-static-media.mjs <path to dashboard-api/.env> --apply   uploads, rewrites, publishes
//
// Uploads are recorded in scripts/media-manifest.json (public path → media URL), so a re-run reuses them.
// Signs in with the seed super admin of that .env (values are read from the file, never printed).
// Stops when the draft has unpublished changes, so nobody's work gets published by accident.
// Files are NOT deleted here — remove them from public/ after checking the site.
import fs from "node:fs";
import path from "node:path";

const [envFile, flag] = process.argv.slice(2);
if (!envFile) {
  console.log("usage: node scripts/cms-migrate-static-media.mjs <dashboard-api/.env> [--apply]");
  process.exit(1);
}
const APPLY = flag === "--apply";
const env = Object.fromEntries(
  fs.readFileSync(envFile, "utf8").split(/\r?\n/).filter((l) => /^\w+=/.test(l)).map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1).trim()])
);
const API = (env.PUBLIC_API_URL || `http://localhost:${env.PORT || 4000}`).replace(/\/$/, "") + "/api";
const PUBLIC = "public";
const MANIFEST = "scripts/media-manifest.json";
const OLD_MANIFEST = "public/images/figma/CMS_UPLOADS.json";
const IMAGE_EXT = /\.(jpe?g|png|webp|gif|svg|avif)$/i;
const MIME = { ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".gif": "image/gif", ".avif": "image/avif", ".mp4": "video/mp4", ".webm": "video/webm" };
const F = "/images/figma";

/* ───────────── what the landing used to bundle ───────────── */

/** «Изображения сайта» slot → bundled picture. */
const SLOT_SOURCES = {
  "site.ogImage": "/videos/hero-deposits-poster.webp",
  "about.overviewMission": "/images/about-bank/overview-mission.jpg",
  ...Object.fromEntries(["board", "committees", "structure", "audit", "auditor", "subsidiaries"].map((k) => [`about.mgmt.${k}`, `/images/about-bank/mgmt-${k}.png`])),
  ...Object.fromEntries([1, 2, 3, 4].map((n) => [`about.eco.${n}`, `/images/about-bank/eco-${n}.jpg`])),
  "about.hero.ustav": "/images/about-bank/hero-ustav.jpg",
  "about.hero.pravoustanavlivayushchie-dokumenty": "/images/about-bank/hero-pravoustanavlivayushchie.jpg",
  "about.hero.vakansii": "/images/about-bank/hero-vakansii.jpg",
  "about.hero.rekvizity": "/images/about-bank/hero-rekvizity.jpg",
  "about.hero.filialy": "/images/about-bank/hero-filialy.jpg",
  "about.vacanciesMail": "/images/about-bank/mail.png",
  ...Object.fromEntries(
    Object.entries({
      "finansovaya-otchetnost": "financial-reports", "otchety-emitenta": "issuer-reports", "struktura-kapitala": "capital",
      "emissii-cennyh-bumag": "securities", dividendy: "dividends", "vykup-akcij": "buyback", "nabljudatelnyj-sovet": "board",
      "affilirovannye-lica": "affiliates", "korporativnye-dokumenty": "documents", "comply-or-explain": "comply",
      "obshchie-sobraniya": "meetings", "sushchestvennye-fakty": "facts", "analiticheskie-obzory": "analytics", "goryachaya-liniya": "hotline",
    }).map(([slug, file]) => [`investors.${slug}`, `/images/investors/${file}.png`])
  ),
  ...Object.fromEntries(["auto", "factoring", "investment", "refinance", "tourism", "underwriter"].map((k) => [`businessCredits.hero.${k}`, `/images/business-credits/hero-${k}.jpg`])),
  "businessCredits.howto": "/images/business-credits/howto-money-box.jpg",
  "businessCredits.calculator": "/images/business-credits/calculator-bg.jpg",
  "deposits.detailHero": `${F}/deposits/hero-safe.png`,
  "cards.virtualOnline": "/images/cards/virtual-card.png",
};

/** placehold.co stubs of the CMS seed ("<w>x<h>:<text>") and stock photos → bundled artwork. */
const PLACEHOLDERS = {
  "160x140:Wallet": `${F}/home/hero-open-account.webp`, "160x140:Bonus": `${F}/home/hero-bonus-rate.webp`,
  "120x120:Safe": `${F}/home/product-deposits.webp`, "120x120:Card": `${F}/home/product-debit-card.webp`,
  "120x120:FX Card": `${F}/home/product-fx-card.webp`, "120x120:Cash": `${F}/home/product-credits.webp`,
  "120x120:Car": `${F}/home/product-car-loan.webp`, "120x120:Home": `${F}/home/product-mortgage.webp`,
  "120x120:Family": `${F}/home/product-family.webp`, "120x120:Deposit": `${F}/home/product-deposits.webp`,
  "120x120:Transfer": `${F}/home/product-transfers.webp`, "120x120:Transfers": `${F}/home/product-transfers.webp`,
  "32x32:US": `${F}/flags/us.svg`, "32x32:EU": `${F}/flags/eu.svg`, "32x32:RU": `${F}/flags/ru.svg`,
  "1400x800:Coins": `${F}/home/calculator-coins.webp`, "360x420:Deposit": `${F}/home/offer-deposit.webp`,
  "360x420:Delivery": `${F}/home/offer-delivery.webp`, "400x280:Telegram": `${F}/home/news-telegram.webp`,
  "348x218:Visa+Infinity": `${F}/cards/visa-infinity.webp`, "348x218:Visa": `${F}/cards/visa.webp`,
  "348x218:Maksadli": `${F}/cards/maksadli-globe.webp`, "348x218:Card": `${F}/cards/maksadli-black.webp`,
  "348x218:Credit": `${F}/cards/virtual.webp`, "348x218:Gold": `${F}/cards/kulay-gold.webp`,
  "348x218:Blue": `${F}/cards/kulay-blue.webp`, "348x218:Navy": `${F}/cards/kulay-navy.webp`,
  "348x218:UnionPay": `${F}/cards/istiklol-unionpay.webp`, "260x218:Wallet": `${F}/deposits/wallet.webp`,
  "260x218:Hearts": `${F}/deposits/hearts.webp`, "260x218:Bear": `${F}/deposits/bear.webp`, "260x218:USD+": `${F}/deposits/usd.webp`,
};
const STOCK = { "photo-1516321318423-f06f85e504b3": `${F}/home/trastpay.webp` };

/** Empty home product icons (by id). */
const PRODUCT_ICONS = {
  p1: `${F}/home/product-deposits.webp`, p2: `${F}/home/product-debit-card.webp`, p3: `${F}/home/product-fx-card.webp`,
  p4: `${F}/home/product-credits.webp`, p5: `${F}/home/product-car-loan.webp`, p6: `${F}/home/product-transfers.webp`,
  p7: `${F}/home/product-mortgage.webp`, p8: `${F}/home/product-family.webp`,
};
/** Empty credit product pictures: by product id, then by group. */
const CREDIT_BY_ID = {
  "adm-jizzakh": `${F}/home/product-car-loan.webp`, "auto-new-used": `${F}/home/product-car-loan.webp`,
  "ipoteka-minek": `${F}/home/product-mortgage.webp`, "sharq-bahori": `${F}/credits/mortgage-sharq-bahori.webp`,
  ozshahar: `${F}/credits/mortgage-ozshahar.webp`, "golden-house": `${F}/credits/mortgage-golden-house.webp`,
  "ipoteka-refinance": `${F}/credits/mortgage-market.webp`, "ipoteka-bank": `${F}/credits/mortgage-bank.webp`,
  "bez-dohoda": `${F}/credits/mortgage-no-income.webp`, "micro-income": `${F}/credits/micro-income.webp`,
  "micro-employment": `${F}/credits/micro-employment.webp`, "micro-self": `${F}/credits/micro-self.webp`,
  "first-step": `${F}/credits/micro-first-step.webp`, "first-step-2": `${F}/credits/micro-first-step-2.webp`,
  universal: `${F}/credits/universal.webp`, overdraft: `${F}/credits/overdraft.webp`, qulay: `${F}/credits/micro-qulay.webp`,
  "green-energy": `${F}/credits/green-energy.svg`,
};
const CREDIT_BY_GROUP = {
  auto: `${F}/home/product-car-loan.webp`, mortgage: `${F}/home/product-mortgage.webp`, green: `${F}/credits/green-energy.svg`,
  overdraft: `${F}/credits/overdraft.webp`, consumer: `${F}/credits/universal.webp`, micro: `${F}/credits/micro-income.webp`,
  business: `${F}/credits/micro-first-step.webp`,
};
const CREDIT_DEFAULT = `${F}/home/product-credits.webp`;
const OFFER_CARDS = [`${F}/home/offer-deposit.webp`, `${F}/home/offer-delivery.webp`, `${F}/home/trastpay.webp`, `${F}/home/calculator-coins.webp`];
const NEWS_PROMO = `${F}/home/news-telegram.webp`;
const APP_PHONES = "/images/offers/trastpay.webp";

/** Old-site pages (static JSON shipped with the landing). */
const LEGACY_FILES = [
  "data/legacy/pages.json", "data/legacy/pages.uz.json", "data/legacy/pages.en.json", "data/legacy/index.json",
  "data/legacy/header-menu.json", "scripts/legacy/files.json", "scripts/legacy/cms-media.json",
].filter((f) => fs.existsSync(f));
/** Manifests keyed by the old path: only their values are rewritten. */
const KEYED_FILES = new Set(["scripts/legacy/files.json"]);

/* ───────────── helpers ───────────── */

async function json(res) {
  const t = await res.text();
  try { return JSON.parse(t); } catch { return { raw: t.slice(0, 200) }; }
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let token = "";
async function login() {
  const r = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: env.SEED_SUPER_ADMIN_EMAIL, password: env.SEED_SUPER_ADMIN_PASSWORD }),
  });
  const j = await json(r);
  if (!r.ok || !j.accessToken) { console.log("login failed:", r.status, j.message || ""); process.exit(1); }
  token = j.accessToken;
}
/** Authenticated request: re-signs in on 401, waits out the rate limit on 429. */
async function authed(url, init = {}, tries = 0) {
  const r = await fetch(url, { ...init, headers: { ...(init.headers || {}), Authorization: `Bearer ${token}` } });
  if (r.status === 401 && tries < 2) { await login(); return authed(url, init, tries + 1); }
  if (r.status === 429 && tries < 30) {
    const wait = Number(r.headers.get("retry-after")) * 1000 || 10_000;
    process.stdout.write(`  (rate limit, waiting ${Math.round(wait / 1000)}s)\n`);
    await sleep(wait);
    return authed(url, init, tries + 1);
  }
  return r;
}

const manifest = fs.existsSync(MANIFEST) ? JSON.parse(fs.readFileSync(MANIFEST, "utf8")) : {};
if (fs.existsSync(OLD_MANIFEST)) {
  // earlier uploads of the Figma artwork (keys relative to public/images/figma, or "public/…")
  for (const [k, v] of Object.entries(JSON.parse(fs.readFileSync(OLD_MANIFEST, "utf8")))) {
    const p = k.startsWith("public/") ? k.slice("public".length) : `${F}/${k}`;
    manifest[p] ??= v;
  }
}
// "a-(3).jpg" and "a-%283%29.jpg" are the same file
for (const [k, v] of Object.entries(manifest)) {
  const plain = k.replace(/%28/g, "(").replace(/%29/g, ")");
  if (plain !== k) manifest[plain] ??= v;
}
const saveManifest = () => fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 1) + "\n");

/** "/images/x.png" (public path) → media URL; uploads once. */
async function uploadPublic(publicPath) {
  if (manifest[publicPath]) return manifest[publicPath];
  const file = path.join(PUBLIC, decodeURI(publicPath));
  if (!fs.existsSync(file)) throw new Error(`missing file ${file}`);
  const ext = path.extname(file).toLowerCase();
  const url = await uploadBuffer(fs.readFileSync(file), path.basename(file), MIME[ext] || "application/octet-stream");
  manifest[publicPath] = url;
  saveManifest();
  return url;
}
/** External picture (e.g. flagcdn.com) → media URL; downloads and uploads once. */
async function uploadRemote(url) {
  if (manifest[url]) return manifest[url];
  const r = await fetch(url, { signal: AbortSignal.timeout(20_000) });
  if (!r.ok) throw new Error(`download ${url}: ${r.status}`);
  const buf = Buffer.from(await r.arrayBuffer());
  const name = path.basename(new URL(url).pathname) || "image";
  const media = await uploadBuffer(buf, name, r.headers.get("content-type") || MIME[path.extname(name).toLowerCase()] || "image/png");
  manifest[url] = media;
  saveManifest();
  return media;
}
async function uploadBuffer(buf, name, type) {
  const form = new FormData();
  form.append("file", new Blob([buf], { type }), name);
  const r = await authed(`${API}/media/upload`, { method: "POST", body: form });
  const j = await json(r);
  if (!r.ok || !j.url) throw new Error(`upload ${name}: ${r.status} ${j.message || j.raw || ""}`);
  return j.url;
}
/** Media URL as stored in repo files: path only, so it works on every host that proxies /api. */
const relative = (url) => url.replace(/^https?:\/\/[^/]+(?=\/api\/media\/)/, "");

const isLocalStatic = (s) => /^\/(images|videos)\//.test(s) || (/^\/upload\//.test(s) && IMAGE_EXT.test(s));
function stubTarget(s) {
  const ph = s.match(/placehold\.co\/(\d+x\d+)\/[^?]*\?text=([^&#]*)/);
  if (ph) return PLACEHOLDERS[`${ph[1]}:${decodeURIComponent(ph[2].replace(/\+/g, " ")).trim()}`] ?? PLACEHOLDERS[`${ph[1]}:${decodeURIComponent(ph[2]).trim()}`] ?? null;
  const k = Object.keys(STOCK).find((x) => s.includes(x));
  return k ? STOCK[k] : undefined;
}
const isExternalImage = (s) => /^https?:\/\//.test(s) && !/\/api\/media\//.test(s) && (IMAGE_EXT.test(new URL(s).pathname) || /api-cs\.trastpay\.uz\/api\/v1\/storage\//.test(s));

/* ───────────── plan ───────────── */

await login();
const draftRes = await authed(`${API}/content/draft`);
const draft = await json(draftRes);
if (!draftRes.ok) { console.log("draft:", draftRes.status, draft.message); process.exit(1); }
if (draft.meta?.hasUnpublishedChanges) {
  console.log("STOP: the draft has unpublished changes (by", draft.meta.draftUpdatedBy, "at", draft.meta.draftUpdatedAt + ") — publish or reject them in the dashboard first.");
  process.exit(2);
}
const content = draft.content;

/** { label, apply: (url) => void, source: public path | external URL, remote?: bool } */
const plan = [];
const unresolved = [];

// 1. «Изображения сайта»
const slots = content.siteImages?.items;
if (!Array.isArray(slots)) { console.log("STOP: content.siteImages is missing — restart dashboard-api with the new code first."); process.exit(1); }
for (const slot of slots) {
  if (slot.image?.trim()) continue;
  const src = SLOT_SOURCES[slot.id];
  if (src && fs.existsSync(path.join(PUBLIC, src))) plan.push({ label: `siteImages.${slot.id}`, source: src, apply: (u) => (slot.image = u) });
  else if (src) unresolved.push(`siteImages.${slot.id}: ${src} (file missing)`);
}

// 2. empty fields the landing filled with bundled artwork
for (const p of content.products?.items ?? []) {
  if (!String(p.icon || "").trim() && PRODUCT_ICONS[p.id]) plan.push({ label: `products.${p.id}.icon`, source: PRODUCT_ICONS[p.id], apply: (u) => (p.icon = u) });
}
for (const p of content.credits?.products ?? []) {
  if (String(p.image || "").trim()) continue;
  const src = CREDIT_BY_ID[p.id] ?? CREDIT_BY_GROUP[p.groupId] ?? CREDIT_DEFAULT;
  plan.push({ label: `credits.${p.id}.image`, source: src, apply: (u) => (p.image = u) });
}
(content.offers?.slides ?? []).forEach((s, i) => {
  if (!String(s.image || "").trim()) plan.push({ label: `offers.${s.id}.image`, source: OFFER_CARDS[i % OFFER_CARDS.length], apply: (u) => (s.image = u) });
});
(content.news?.items ?? []).forEach((n, i) => {
  if (n.showOnHome !== false && !String(n.image || "").trim())
    plan.push({ label: `news.${n.id}.image`, source: OFFER_CARDS[i % OFFER_CARDS.length], apply: (u) => (n.image = u) });
});
if (content.news?.promo && !String(content.news.promo.image || "").trim())
  plan.push({ label: "news.promo.image", source: NEWS_PROMO, apply: (u) => (content.news.promo.image = u) });
if (content.appBanner && !String(content.appBanner.phonesImage || "").trim())
  plan.push({ label: "appBanner.phonesImage", source: APP_PHONES, apply: (u) => (content.appBanner.phonesImage = u) });

// 3. any string of the content: local static paths, stubs, external pictures
const walk = (v, p, parent, key) => {
  if (typeof v === "string") {
    const s = v.trim();
    if (!s) return;
    if (isLocalStatic(s)) {
      if (fs.existsSync(path.join(PUBLIC, decodeURI(s)))) plan.push({ label: p, source: s, apply: (u) => (parent[key] = u) });
      else unresolved.push(`${p}: ${s} (file missing)`);
      return;
    }
    const stub = stubTarget(s);
    if (stub) { plan.push({ label: p, source: stub, apply: (u) => (parent[key] = u) }); return; }
    if (stub === null) { unresolved.push(`${p}: ${s} (unknown placeholder)`); return; }
    try {
      if (isExternalImage(s)) plan.push({ label: p, source: s, remote: true, apply: (u) => (parent[key] = u) });
    } catch { /* not a URL */ }
    return;
  }
  if (Array.isArray(v)) return v.forEach((x, i) => walk(x, `${p}[${i}]`, v, i));
  if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) walk(x, `${p}.${k}`, v, k);
};
walk(content, "content", null, null);

// 4. old-site pages
// file names may contain "(…)" — stop only at characters that end a JSON string or a URL
const legacyRe = /(?:https?:\/\/(?:www\.)?trustbank\.uz)?(\/upload\/[^"'\s<>?#\\]+?\.(?:jpe?g|png|webp|gif|svg|avif))(?=["'\s<>?#\\)]|$)/gi;
const legacyPaths = new Set();
for (const f of LEGACY_FILES) {
  const s = fs.readFileSync(f, "utf8");
  for (const m of s.matchAll(legacyRe)) if (IMAGE_EXT.test(m[1]) && fs.existsSync(path.join(PUBLIC, decodeURI(m[1])))) legacyPaths.add(m[1]);
}

/* ───────────── report ───────────── */

const sources = new Set(plan.map((p) => p.source));
const toUpload = [...new Set([...sources, ...legacyPaths])].filter((s) => !manifest[s]);
console.log(`CMS: ${plan.length} fields to point at the media store (${sources.size} distinct pictures)`);
for (const p of plan.slice(0, 80)) console.log(`  ${p.label}  ←  ${p.source}`);
if (plan.length > 80) console.log(`  … and ${plan.length - 80} more`);
console.log(`old-site pages: ${legacyPaths.size} pictures in ${LEGACY_FILES.length} files`);
console.log(`to upload now: ${toUpload.length} (already uploaded earlier: ${sources.size + legacyPaths.size - toUpload.length})`);
if (unresolved.length) console.log(`\nunresolved (${unresolved.length}):\n  ` + unresolved.join("\n  "));

if (!APPLY) {
  console.log("\ndry run — nothing uploaded or changed. Re-run with --apply.");
  process.exit(0);
}

/* ───────────── apply ───────────── */

let done = 0;
const queue = [...toUpload];
async function worker() {
  while (queue.length) {
    const src = queue.shift();
    try {
      if (/^https?:\/\//.test(src)) await uploadRemote(src);
      else await uploadPublic(src);
    } catch (e) {
      unresolved.push(`upload failed: ${src}: ${e.message}`);
    }
    done++;
    if (done % 25 === 0 || done === toUpload.length) console.log(`uploaded ${done}/${toUpload.length}`);
  }
}
await Promise.all(Array.from({ length: 4 }, worker));

for (const p of plan) if (manifest[p.source]) p.apply(manifest[p.source]);

// old-site JSON: /upload/…image → /api/media/<id> (the absolute trustbank.uz form too)
for (const f of LEGACY_FILES) {
  const before = fs.readFileSync(f, "utf8");
  let n = 0;
  const swap = (m, p1) => {
    const url = manifest[p1] ?? manifest[p1.replace(/\(/g, "%28").replace(/\)/g, "%29")];
    if (!IMAGE_EXT.test(p1) || !url) return m;
    n++;
    return relative(url);
  };
  const after = KEYED_FILES.has(f)
    ? before.replace(/(:\s*")([^"]*)(")/g, (m, a, v, b) => a + v.replace(legacyRe, swap) + b)
    : before.replace(legacyRe, swap);
  if (n) { fs.writeFileSync(f, after); console.log(`rewrote ${n} picture links in ${f}`); }
}

if (content.header && typeof content.header === "object") delete content.header.default;
const save = await authed(`${API}/content/draft`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ content }) });
const saved = await json(save);
if (!save.ok) { console.log("save draft failed", save.status, JSON.stringify(saved.message || saved).slice(0, 500)); process.exit(1); }
const pub = await authed(`${API}/content/publish`, { method: "POST" });
const pubj = await json(pub);
if (!pub.ok) { console.log("publish failed", pub.status, pubj.message); process.exit(1); }
console.log("published at", pubj.meta?.publishedUpdatedAt);
if (unresolved.length) console.log(`\nunresolved (${unresolved.length}):\n  ` + unresolved.join("\n  "));
