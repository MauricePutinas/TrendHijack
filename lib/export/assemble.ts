// Baut die normalisierte ReportData aus DB-Records (Trend + TrendTranslation + Ideen).
import type { Trend, TrendTranslation, ContentIdea } from "@prisma/client";
import { parseObject, parseStringArray } from "@/lib/json";
import type { PlatformContent, ContentIdeaData } from "@/lib/types";
import type { PlatformId, EffortLevel } from "@/lib/constants";
import type { ReportData } from "./types";

export function buildReportData(
  trend: Trend,
  translation: TrendTranslation,
  ideas: ContentIdea[]
): ReportData {
  const platformContent = parseObject<PlatformContent[]>(translation.platformContent, []);
  const mappedIdeas: ContentIdeaData[] = ideas.map((i) => ({
    title: i.title,
    platform: i.platform as PlatformId,
    hook: i.hook,
    description: i.description,
    caption: i.caption,
    hashtags: parseStringArray(i.hashtags),
    format: i.format,
    effort: i.effort as EffortLevel,
    viralPotential: i.viralPotential,
    brandFitScore: i.brandFitScore,
    riskNote: i.riskNote,
  }));

  return {
    trend: {
      title: trend.title,
      description: trend.description,
      origin: trend.origin,
      mood: trend.mood,
      riskLevel: trend.riskLevel,
      audience: trend.audience,
      niche: trend.niche,
    },
    nicheName: translation.nicheName,
    summary: translation.summary,
    brandFitScore: translation.brandFitScore,
    riskLevel: translation.riskLevel,
    warnings: parseStringArray(translation.warnings),
    safeAlternative: translation.safeAlternative,
    platformContent,
    ideas: mappedIdeas,
  };
}
