// platformContentAdapter
// Adaptiert einen Trend + Nische in plattform-spezifischen Content.
// Vollstaendig regelbasiert & deterministisch (Seed aus Trend/Nische) –
// keine externen APIs, keine Zufallszahlen zur Laufzeit.

import { getPlatform, type PlatformId } from "@/lib/constants";
import { hashString, pick, slugify } from "@/lib/utils";
import type { NicheInput, PlatformContent, TrendInput } from "@/lib/types";

export interface TemplateContext {
  topic: string; // Hauptthema (aus Nische abgeleitet)
  trendTitle: string;
  trendDesc: string;
  mood: string;
  audience: string;
  offer: string;
  tone: string;
  ctaStyle: string;
  seed: number;
}

const STOPWORDS = new Set([
  "und","oder","der","die","das","ein","eine","mit","für","von","im","in","auf","aus",
  "den","dem","des","du","ich","wir","ihr","sie","es","ist","sind","war","the","a","an",
  "of","to","for","you","your","x","über","ueber","wie","was","wer","mehr","deine","dein",
  "hast","jahrelang","falsch","macht","gemacht","dinge","niemand","sagt","getestet","damit",
  "musst","sich","auch","schon","immer","nicht","habe","aber","dann","noch","nur","vs",
  "realität","realitaet","mythos","statt","beim","oben","unten","ohne","sein","werden",
]);

/** Aus Nische + Trend ein kompaktes Kontext-Objekt bauen. */
export function buildContext(trend: TrendInput, niche: NicheInput): TemplateContext {
  const topic = (niche.name || trend.niche || trend.title || "dein Thema").trim();
  return {
    topic,
    trendTitle: trend.title.trim(),
    trendDesc: (trend.description || "").trim(),
    mood: trend.mood || "informativ",
    audience: niche.audience || trend.audience || "deine Zielgruppe",
    offer: niche.offer || "dein Angebot",
    tone: niche.tone || "klar und nahbar",
    ctaStyle: niche.ctaStyle || "Kommentier 'INFO' für Details",
    seed: hashString(`${topic}|${trend.title}|${trend.mood}`),
  };
}

/** Platzhalter {topic}, {audience}, {offer} in Templates ersetzen. */
function fill(template: string, ctx: TemplateContext): string {
  return template
    .replaceAll("{topic}", ctx.topic)
    .replaceAll("{audience}", ctx.audience)
    .replaceAll("{offer}", ctx.offer)
    .replaceAll("{trend}", ctx.trendTitle);
}

const HOOKS_BY_MOOD: Record<string, string[]> = {
  lustig: [
    "POV: Du machst {topic} – und fragst dich, warum niemand es kapiert 😅",
    "Niemand:\nNiemand wirklich:\nIch bei {topic}:",
    "{topic} erklärt, als hätte ich 0 Schlaf gehabt 🤡",
    "So sieht {topic} aus, wenn der Trend dich erwischt hat",
  ],
  kontrovers: [
    "Unpopuläre Meinung über {topic}:",
    "Das sagt dir niemand über {topic} – aus gutem Grund.",
    "Hör auf zu glauben, dass {topic} so funktioniert.",
    "90 % machen {topic} falsch. Hier ist der Beweis.",
  ],
  informativ: [
    "3 Dinge, die niemand über {topic} sagt:",
    "So funktioniert {topic} wirklich – in 30 Sekunden:",
    "Ich habe {topic} getestet, damit du es nicht musst.",
    "Das hätte ich über {topic} gern früher gewusst.",
  ],
  emotional: [
    "Ich hätte {topic} fast aufgegeben. Dann ist das passiert:",
    "Der Moment, in dem {topic} für {audience} alles verändert hat.",
    "Wenn {topic} dich gerade überfordert – das ist für dich.",
    "Niemand redet über die ehrliche Seite von {topic}.",
  ],
  provokant: [
    "Dein {topic} ist langweilig. Und das ist dein Problem.",
    "Hör auf, {topic} so zu machen wie alle anderen.",
    "Wenn du {topic} ernst meinst, wird dir das wehtun:",
    "Hot Take: {topic} ist 2026 komplett anders – nur merkt's keiner.",
  ],
};

const SCRIPT_BEATS: string[] = [
  "[0–3s · HOOK] {hook}",
  "[3–8s · PROBLEM] Das nervt {audience} an {topic} am meisten: __________",
  "[8–20s · INSIGHT] Was wirklich hilft – am Beispiel von {trend}: 1) ____ 2) ____ 3) ____",
  "[20–30s · BEWEIS] Kurzes Beispiel / Mini-Demo aus deinem Alltag mit {offer}.",
  "[30s · CTA] {cta}",
];

const LINKEDIN_TEMPLATE: string[] = [
  "{hook}",
  "",
  "Kurz zum Kontext: Der Trend „{trend}“ läuft gerade überall.",
  "Für {audience} im Bereich {topic} steckt darin mehr als nur Unterhaltung.",
  "",
  "3 Learnings, die ich daraus ziehe:",
  "1. ____ (was der Trend über Aufmerksamkeit verrät)",
  "2. ____ (wie {audience} das auf {topic} überträgt)",
  "3. ____ (was du ab morgen konkret anders machst)",
  "",
  "Mein Take: Trends sind kein Selbstzweck. Sie sind ein Vehikel, um {offer} sichtbar zu machen – ohne anbiedernd zu wirken.",
  "",
  "{cta}",
];

const CTA_BANK: string[] = [
  "Speicher dir das für dein nächstes {topic}-Projekt. 📌",
  "Folge für mehr ehrliche {topic}-Insights.",
  "Schreib „MEHR“ in die Kommentare – ich schick dir die Vorlage.",
  "Teile das mit jemandem, der {topic} ernst nimmt.",
  "Wenn du {offer} brauchst: Link in der Bio.",
];

function deriveTags(text: string, limit: number): string[] {
  const words = text
    .toLowerCase()
    .replace(/[^a-zäöüß0-9\s]/gi, " ")
    .split(/\s+/)
    .filter((w) => w.length > 3 && !STOPWORDS.has(w));
  const seen = new Set<string>();
  const tags: string[] = [];
  for (const w of words) {
    const tag = w.replace(/(^|\s)\S/g, (s) => s.toUpperCase()).replace(/\s/g, "");
    if (!seen.has(tag)) {
      seen.add(tag);
      tags.push("#" + tag);
    }
    if (tags.length >= limit) break;
  }
  return tags;
}

const PLATFORM_TAGS: Record<PlatformId, string[]> = {
  tiktok: ["#fyp", "#lernenmittiktok", "#trend"],
  instagram: ["#reels", "#contentcreator", "#tipps"],
  linkedin: ["#business", "#strategie", "#personalbranding"],
  twitter: ["#thread", "#hottake"],
  youtube: ["#shorts", "#tutorial"],
  snapchat: ["#spotlight", "#daily"],
};

export function buildHashtags(ctx: TemplateContext, platform: PlatformId): string[] {
  const fromTopic = deriveTags(`${ctx.topic} ${ctx.trendTitle}`, 4);
  const base = PLATFORM_TAGS[platform] ?? [];
  const merged = [...fromTopic, ...base];
  const max = platform === "twitter" ? 3 : platform === "youtube" ? 4 : 8;
  return Array.from(new Set(merged)).slice(0, max);
}

export function buildHook(ctx: TemplateContext, variant = 0): string {
  const bank = HOOKS_BY_MOOD[ctx.mood] ?? HOOKS_BY_MOOD.informativ;
  return fill(pick(bank, ctx.seed + variant), ctx);
}

export function buildCta(ctx: TemplateContext, variant = 0): string {
  if (ctx.ctaStyle && ctx.ctaStyle.length > 4 && variant === 0) {
    return fill(ctx.ctaStyle, ctx);
  }
  return fill(pick(CTA_BANK, ctx.seed + variant), ctx);
}

function buildCaption(ctx: TemplateContext, platform: PlatformId): string {
  const hook = buildHook(ctx, 2);
  const cta = buildCta(ctx, 1);
  if (platform === "linkedin") {
    return `${hook}\n\nWas der Trend „${ctx.trendTitle}“ für ${ctx.topic} bedeutet – und wie ${ctx.audience} davon profitiert.\n\n${cta}`;
  }
  if (platform === "twitter") {
    return `${hook} 🧵`;
  }
  return `${hook}\n\n${cta}`;
}

function buildBody(ctx: TemplateContext, platform: PlatformId): string {
  const hook = buildHook(ctx, 0);
  const cta = buildCta(ctx, 0);
  if (platform === "linkedin") {
    return LINKEDIN_TEMPLATE.map((l) =>
      fill(l.replace("{hook}", hook).replace("{cta}", cta), ctx)
    ).join("\n");
  }
  if (platform === "twitter") {
    return buildThread(ctx).join("\n\n");
  }
  if (platform === "snapchat") {
    return [
      `Roh & direkt aufnehmen (Selfie-Style):`,
      fill(`„${hook}“`, ctx),
      `Dann in 1 Satz zeigen, wie ${ctx.topic} ${ctx.audience} hilft.`,
      `Abschluss: ${cta}`,
    ].join("\n");
  }
  // tiktok / instagram / youtube – Short-Video-Skript
  return SCRIPT_BEATS.map((beat) =>
    fill(beat.replace("{hook}", hook).replace("{cta}", cta), ctx)
  ).join("\n");
}

export function buildThread(ctx: TemplateContext): string[] {
  const hook = buildHook(ctx, 0);
  return [
    `${hook} 🧵`,
    `1/ Jeder redet über „${ctx.trendTitle}“. Aber für ${ctx.topic} zählt etwas anderes.`,
    `2/ Das Problem von ${ctx.audience}: Sie sehen den Trend, aber wissen nicht, wie sie ihn nutzen.`,
    `3/ Übersetzung: Nimm das Format des Trends, fülle es mit deinem ${ctx.topic}-Wissen.`,
    `4/ Konkret: Hook übernehmen → eigenes Beispiel → ein klares Learning.`,
    `5/ Genau das macht ${ctx.offer} relevant, ohne werblich zu wirken.`,
    `6/ ${buildCta(ctx, 0)}`,
  ];
}

const PLATFORM_NOTES: Record<PlatformId, string> = {
  tiktok: "Erste 1,5s entscheiden. Text-Hook einblenden + Trending-Audio nutzen.",
  instagram: "Cover-Frame mit Hook-Text. Auf Saves & Shares optimieren.",
  linkedin: "Erste 2 Zeilen müssen ohne „mehr anzeigen“ funktionieren.",
  twitter: "Tweet 1 ist die Anzeige. Cliffhanger ans Ende jedes Tweets.",
  youtube: "Titel suchoptimiert formulieren. Retention in den ersten 5s sichern.",
  snapchat: "Authentisch & ungeschnitten wirkt am besten. Untertitel einblenden.",
};

/** Hauptfunktion: Trend + Nische -> Content fuer EINE Plattform. */
export function adaptPlatform(
  trend: TrendInput,
  niche: NicheInput,
  platformId: PlatformId,
  ctxOverride?: TemplateContext
): PlatformContent {
  const ctx = ctxOverride ?? buildContext(trend, niche);
  const platform = getPlatform(platformId);
  const isThread = platformId === "twitter";
  return {
    platform: platformId,
    label: platform.label,
    hook: buildHook(ctx, 0),
    body: buildBody(ctx, platformId),
    caption: buildCaption(ctx, platformId),
    hashtags: buildHashtags(ctx, platformId),
    cta: buildCta(ctx, 0),
    thread: isThread ? buildThread(ctx) : undefined,
    notes: PLATFORM_NOTES[platformId],
  };
}

/** Content fuer mehrere Plattformen erzeugen. */
export function adaptAllPlatforms(
  trend: TrendInput,
  niche: NicheInput,
  platformIds: PlatformId[]
): PlatformContent[] {
  const ctx = buildContext(trend, niche);
  return platformIds.map((id) => adaptPlatform(trend, niche, id, ctx));
}

/** Kompakter Themen-Slug (z.B. fuer Dateinamen). */
export function topicSlug(trend: TrendInput, niche: NicheInput): string {
  return slugify(`${niche.name}-${trend.title}`);
}
