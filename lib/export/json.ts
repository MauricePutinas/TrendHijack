// JSON-Export-Helfer.
import type { ReportData } from "./types";

export function reportToJson(data: ReportData): string {
  return JSON.stringify(
    {
      generator: "TrendHijack Radar",
      exportedAt: null, // wird beim Download serverseitig gestempelt
      trend: data.trend,
      niche: data.nicheName,
      summary: data.summary,
      brandFitScore: data.brandFitScore,
      risk: { level: data.riskLevel, warnings: data.warnings, safeAlternative: data.safeAlternative },
      platformContent: data.platformContent,
      ideas: data.ideas,
    },
    null,
    2
  );
}

export function ideasToJson(data: ReportData): string {
  return JSON.stringify(
    { generator: "TrendHijack Radar", trend: data.trend.title, niche: data.nicheName, ideas: data.ideas },
    null,
    2
  );
}
