// Markdown-Export-Helfer (Trend-Report & Agentur-Report).
import { getPlatform } from "@/lib/constants";
import type { AgencyReportData, ReportData } from "./types";

function platformSection(data: ReportData): string {
  return data.platformContent
    .map((p) => {
      const meta = getPlatform(p.platform);
      const tags = p.hashtags.join(" ");
      const thread = p.thread?.length
        ? `\n**Thread:**\n${p.thread.map((t, i) => `${i + 1}. ${t}`).join("\n")}\n`
        : "";
      return [
        `### ${meta.label}`,
        `**Hook:** ${p.hook}`,
        ``,
        p.body,
        thread,
        `**Caption:** ${p.caption}`,
        `**Hashtags:** ${tags}`,
        `**CTA:** ${p.cta}`,
        `> ${p.notes}`,
        ``,
      ].join("\n");
    })
    .join("\n");
}

function ideasSection(data: ReportData): string {
  return data.ideas
    .map(
      (i, idx) =>
        `${idx + 1}. **${i.title}** (${getPlatform(i.platform).label}) — Viral ${i.viralPotential}/100, Fit ${i.brandFitScore}/100, Aufwand ${i.effort}\n   - Hook: ${i.hook}`
    )
    .join("\n");
}

export function trendReportToMarkdown(data: ReportData): string {
  const lines: string[] = [
    `# Trend-Report: ${data.trend.title}`,
    ``,
    `> Erstellt mit **TrendHijack Radar** — Nische: **${data.nicheName}**`,
    ``,
    `| Eigenschaft | Wert |`,
    `| --- | --- |`,
    `| Ursprung | ${data.trend.origin} |`,
    `| Stimmung | ${data.trend.mood} |`,
    `| Risiko | ${data.riskLevel} |`,
    `| Markenfit | ${data.brandFitScore}/100 |`,
    ``,
    `## Zusammenfassung`,
    data.summary,
    ``,
    `## Markenfit`,
    `**Score:** ${data.brandFitScore}/100`,
    ``,
    `## Risiko & Hinweise`,
    `**Risiko-Level:** ${data.riskLevel}`,
    ``,
    `**Warnhinweise:**`,
    ...data.warnings.map((w) => `- ${w}`),
    ``,
    `**Sichere Alternative:** ${data.safeAlternative}`,
    ``,
    `## Plattform-Content`,
    platformSection(data),
    `## 20 Content-Ideen`,
    ideasSection(data),
    ``,
    `---`,
    `_Hinweis: Beachte stets die Regeln der jeweiligen Plattform. TrendHijack Radar postet nichts automatisch._`,
  ];
  return lines.join("\n");
}

export function agencyReportToMarkdown(data: AgencyReportData): string {
  const lines: string[] = [
    `# Agentur-Report`,
    ``,
    `| Feld | Wert |`,
    `| --- | --- |`,
    `| Kunde | ${data.client} |`,
    `| Nische | ${data.nicheName} |`,
    `| Trend | ${data.trend.title} |`,
    `| Markenfit | ${data.brandFitScore}/100 |`,
    `| Risiko | ${data.riskLevel} |`,
    ``,
    `## Empfehlung`,
    data.recommendation,
    ``,
    `## Risiken`,
    ...data.warnings.map((w) => `- ${w}`),
    ``,
    `**Sichere Alternative:** ${data.safeAlternative}`,
    ``,
    `## Content-Vorschläge`,
    ideasSection(data),
    ``,
    `## Plattform-Content`,
    platformSection(data),
    ``,
    `---`,
    `_Erstellt mit TrendHijack Radar. Plattformregeln beachten._`,
  ];
  return lines.join("\n");
}
