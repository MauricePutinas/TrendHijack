// trendTranslator
// Orchestriert den gesamten "Trend -> Content"-Prozess:
// Brand-Fit, Risiko, plattform-spezifischer Content und 20 Content-Ideen.

import { PLATFORM_IDS } from "@/lib/constants";
import type { NicheInput, TranslationResult, TrendInput } from "@/lib/types";
import { scoreBrandFit } from "./brandFitScorer";
import { checkRisk } from "./riskChecker";
import { adaptAllPlatforms } from "./platformContentAdapter";
import { generateContentIdeas } from "./contentIdeaGenerator";

export interface TranslateOptions {
  ideaCount?: number;
  platforms?: typeof PLATFORM_IDS;
}

export function translateTrend(
  trend: TrendInput,
  niche: NicheInput,
  options: TranslateOptions = {}
): TranslationResult {
  const ideaCount = options.ideaCount ?? 20;
  const platforms = options.platforms ?? PLATFORM_IDS;

  const brandFit = scoreBrandFit(trend, niche);
  const risk = checkRisk(trend, niche);
  const platformContent = adaptAllPlatforms(trend, niche, platforms);
  const ideas = generateContentIdeas(trend, niche, ideaCount);

  const summary = buildSummary(trend, niche, brandFit, risk);

  return { summary, brandFit, risk, platformContent, ideas };
}

function buildSummary(
  trend: TrendInput,
  niche: NicheInput,
  brandFit: TranslationResult["brandFit"],
  risk: TranslationResult["risk"]
): string {
  const fitWord =
    brandFit.rating === "stark"
      ? "stark"
      : brandFit.rating === "solide"
        ? "gut"
        : brandFit.rating === "grenzwertig"
          ? "bedingt"
          : "schwach";
  const riskWord =
    risk.riskLevel === "niedrig" ? "geringem" : risk.riskLevel === "mittel" ? "mittlerem" : "hohem";

  return (
    `Der Trend „${trend.title}“ (${trend.origin}) passt ${fitWord} zu „${niche.name}“ ` +
    `(Markenfit ${brandFit.score}/100) und bringt ${riskWord} Risiko mit. ` +
    `Für ${niche.audience} lässt er sich vor allem über ${recommendPlatforms(niche)} ausspielen. ` +
    `Kernidee: das Format des Trends übernehmen und mit deinem ${niche.name}-Wissen füllen, ` +
    `statt dem Trend nur hinterherzulaufen.`
  );
}

function recommendPlatforms(niche: NicheInput): string {
  const map: Record<string, string> = {
    tiktok: "TikTok", instagram: "Instagram", linkedin: "LinkedIn",
    twitter: "X/Twitter", youtube: "YouTube Shorts", snapchat: "Snapchat",
  };
  const list = (niche.platforms.length ? niche.platforms : ["instagram", "linkedin"])
    .map((p) => map[p] ?? p)
    .slice(0, 3);
  return list.join(", ");
}
