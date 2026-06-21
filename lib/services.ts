// Service-Layer: verbindet DB-Records mit der Generatorlogik und persistiert
// Ergebnisse (Übersetzungen, Kampagnen).

import type { NicheProfile, Trend } from "@prisma/client";
import { prisma } from "./db";
import { parseStringArray, stringify } from "./json";
import type { NicheInput, TrendInput } from "./types";
import { translateTrend } from "./generators/trendTranslator";
import { generateCampaign, campaignTitle } from "./generators/campaignGenerator";

export function nicheToInput(n: NicheProfile): NicheInput {
  return {
    name: n.name,
    audience: n.audience,
    offer: n.offer,
    tone: n.tone,
    noGoTopics: parseStringArray(n.noGoTopics),
    platforms: parseStringArray(n.platforms),
    ctaStyle: n.ctaStyle,
    isBusiness: n.isBusiness,
    isLocal: n.isLocal,
  };
}

export function trendToInput(t: Trend): TrendInput {
  return {
    title: t.title,
    description: t.description,
    origin: t.origin,
    exampleText: t.exampleText,
    mood: t.mood,
    riskLevel: t.riskLevel,
    audience: t.audience,
    niche: t.niche,
  };
}

/** Übersetzung erzeugen und vollständig speichern (Translation + 20 Ideen). */
export async function createTranslation(
  userId: string | null,
  trendId: string,
  nicheProfileId: string
) {
  const [trend, niche] = await Promise.all([
    prisma.trend.findUnique({ where: { id: trendId } }),
    prisma.nicheProfile.findUnique({ where: { id: nicheProfileId } }),
  ]);
  if (!trend) throw new Error("Trend nicht gefunden.");
  if (!niche) throw new Error("Nischenprofil nicht gefunden.");

  const trendInput = trendToInput(trend);
  const nicheInput = nicheToInput(niche);
  const result = translateTrend(trendInput, nicheInput);

  const translation = await prisma.trendTranslation.create({
    data: {
      userId,
      trendId,
      nicheProfileId,
      nicheName: niche.name,
      brandFitScore: result.brandFit.score,
      riskLevel: result.risk.riskLevel,
      warnings: stringify(result.risk.warnings),
      safeAlternative: result.risk.safeAlternative,
      summary: result.summary,
      platformContent: stringify(result.platformContent),
      ideas: {
        create: result.ideas.map((idea) => ({
          trendId,
          title: idea.title,
          platform: idea.platform,
          hook: idea.hook,
          description: idea.description,
          caption: idea.caption,
          hashtags: stringify(idea.hashtags),
          format: idea.format,
          effort: idea.effort,
          viralPotential: idea.viralPotential,
          brandFitScore: idea.brandFitScore,
          riskNote: idea.riskNote,
        })),
      },
    },
    include: { ideas: true, trend: true },
  });

  return { translation, result };
}

/** 7-Tage-Kampagne erzeugen und speichern. */
export async function createCampaign(
  userId: string | null,
  trendId: string,
  nicheProfileId: string,
  customTitle?: string
) {
  const [trend, niche] = await Promise.all([
    prisma.trend.findUnique({ where: { id: trendId } }),
    prisma.nicheProfile.findUnique({ where: { id: nicheProfileId } }),
  ]);
  if (!trend) throw new Error("Trend nicht gefunden.");
  if (!niche) throw new Error("Nischenprofil nicht gefunden.");

  const trendInput = trendToInput(trend);
  const nicheInput = nicheToInput(niche);
  const days = generateCampaign(trendInput, nicheInput);

  const campaign = await prisma.campaign.create({
    data: {
      userId,
      trendId,
      nicheProfileId,
      title: customTitle || campaignTitle(trendInput, nicheInput),
      nicheName: niche.name,
      goal: `Trend „${trend.title}“ über 7 Tage in der Nische „${niche.name}“ ausspielen.`,
      status: "entwurf",
      items: {
        create: days.map((d) => ({
          day: d.day,
          platform: d.platform,
          type: d.type,
          hook: d.hook,
          content: d.content,
          caption: d.caption,
          cta: d.cta,
          status: d.status,
        })),
      },
    },
    include: { items: true, trend: true },
  });

  return campaign;
}
