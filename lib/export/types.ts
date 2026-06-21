import type { PlatformContent, ContentIdeaData } from "@/lib/types";

/** Normalisierte Datenstruktur fuer Reports/Exporte. */
export interface ReportData {
  trend: {
    title: string;
    description: string;
    origin: string;
    mood: string;
    riskLevel: string;
    audience?: string;
    niche?: string;
  };
  nicheName: string;
  summary: string;
  brandFitScore: number;
  riskLevel: string;
  warnings: string[];
  safeAlternative: string;
  platformContent: PlatformContent[];
  ideas: ContentIdeaData[];
}

export interface AgencyReportData extends ReportData {
  client: string;
  recommendation: string;
}

export interface CampaignExportItem {
  day: number;
  type: string;
  platform: string;
  hook: string;
  content: string;
  caption: string;
  cta: string;
  status: string;
}

export interface CalendarExportItem {
  date: string;
  title: string;
  platform: string;
  status: string;
  hook: string;
  caption: string;
  notes: string;
}
