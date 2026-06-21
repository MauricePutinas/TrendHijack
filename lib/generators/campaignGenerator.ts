// campaignGenerator
// Erzeugt aus Trend + Nische eine 7-Tage-Kampagne (Teaser -> CTA).

import { CAMPAIGN_DAYS, type PlatformId } from "@/lib/constants";
import type { CampaignDayData, NicheInput, TrendInput } from "@/lib/types";
import { buildContext, buildCta, buildHook } from "./platformContentAdapter";

interface DayTemplate {
  hook: (ctx: ReturnType<typeof buildContext>) => string;
  content: (ctx: ReturnType<typeof buildContext>) => string;
  caption: (ctx: ReturnType<typeof buildContext>) => string;
}

const DAY_TEMPLATES: Record<string, DayTemplate> = {
  Teaser: {
    hook: (c) => `Bald: meine ehrliche Sicht auf „${c.trendTitle}“ für ${c.topic}.`,
    content: (c) =>
      `Kurzer Teaser-Clip/Story: Andeuten, dass du diese Woche zeigst, wie ${c.audience} den Trend „${c.trendTitle}“ für ${c.topic} nutzt. Neugier wecken, noch nicht alles verraten.`,
    caption: (c) => `Diese Woche dreht sich alles um ${c.topic}. Dranbleiben lohnt sich. 👀`,
  },
  Meinung: {
    hook: (c) => buildHook(c, 0),
    content: (c) =>
      `Meinungs-Post: Beziehe klar Stellung zum Trend „${c.trendTitle}“. Warum er für ${c.topic} relevant ist – und was die meisten übersehen. 1 starke These + 2 Begründungen.`,
    caption: (c) => `Meine (vielleicht unbequeme) Meinung zu ${c.topic}. Wie siehst du das?`,
  },
  Reel: {
    hook: (c) => `So nutzt du „${c.trendTitle}“ für ${c.topic} – in 30 Sekunden.`,
    content: (c) =>
      `Reel/TikTok-Skript:\n[Hook] ${buildHook(c, 1)}\n[Mitte] 3 schnelle Schritte, wie ${c.audience} den Trend auf ${c.topic} überträgt.\n[Ende] ${buildCta(c, 0)}`,
    caption: (c) => `Speichern & beim nächsten ${c.topic}-Content anwenden. 🔖`,
  },
  Story: {
    hook: (c) => `Schnelle Frage zu ${c.topic} 👇`,
    content: (c) =>
      `Story-Serie mit Umfrage: 1) Frage-Sticker „Wie machst du ${c.topic} aktuell?“ 2) Umfrage „Trend nutzen: ja/nein?“ 3) Ergebnis + Mini-Tipp. Interaktion pusht die Reichweite.`,
    caption: (c) => `Stimm ab – morgen zeige ich das Ergebnis zu ${c.topic}.`,
  },
  LinkedIn: {
    hook: (c) => buildHook(c, 2),
    content: (c) =>
      `LinkedIn-Post: Trend „${c.trendTitle}“ als Aufhänger, dann 3 Business-Learnings für ${c.audience} im Bereich ${c.topic}. Story → Insight → Handlungsaufruf. Seriös, aber nahbar.`,
    caption: (c) => `Was ${c.topic} mit dem aktuellen Trend zu tun hat – ein kurzer Gedanke.`,
  },
  CaseStudy: {
    hook: (c) => `Mini Case Study: Was ${c.topic} wirklich gebracht hat.`,
    content: (c) =>
      `Case Study: Ausgangslage → Vorgehen → Ergebnis rund um ${c.offer}. Konkret mit (auch kleinen) Zahlen. Zeigt Kompetenz und macht den Trend für ${c.audience} greifbar.`,
    caption: (c) => `Echtes Beispiel aus der Praxis zu ${c.topic}. Zahlen in den Kommentaren.`,
  },
  CTA: {
    hook: (c) => `Bereit, ${c.topic} ernst zu nehmen?`,
    content: (c) =>
      `Abschluss-Post mit klarem Angebot: Fasse die Woche zusammen und mache ein konkretes Angebot rund um ${c.offer}. Niedrigschwelliger erster Schritt + klarer CTA.`,
    caption: (c) => buildCta(c, 0),
  },
};

export function generateCampaign(trend: TrendInput, niche: NicheInput): CampaignDayData[] {
  const ctx = buildContext(trend, niche);
  return CAMPAIGN_DAYS.map((d) => {
    const tpl = DAY_TEMPLATES[d.type] ?? DAY_TEMPLATES.Teaser;
    // Die 7-Tage-Struktur ist bewusst plattform-uebergreifend (Teaser, Meinung,
    // Reel, Story, LinkedIn-Post, Case Study, CTA) – jeder Tag hat eine feste,
    // zum Tages-Typ passende Plattform. So bleibt z. B. "Tag 5: LinkedIn-Post"
    // konsistent mit der LinkedIn-Plattform. Plattform-Praeferenzen der Nische
    // steuern dagegen die Empfehlungen im Trend-Uebersetzer.
    const platform: PlatformId = d.platform as PlatformId;
    return {
      day: d.day,
      type: d.type,
      label: d.label,
      platform,
      hook: tpl.hook(ctx),
      content: tpl.content(ctx),
      caption: tpl.caption(ctx),
      cta: buildCta(ctx, d.day),
      status: "idee",
    };
  });
}

export function campaignTitle(trend: TrendInput, niche: NicheInput): string {
  return `7-Tage-Kampagne: ${trend.title} × ${niche.name}`;
}
