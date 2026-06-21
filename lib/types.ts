// Geteilte Typen fuer Generator-Ergebnisse und DTOs.
import type { PlatformId, RiskLevel, EffortLevel, Mood } from "./constants";

/** Minimaler Trend-Datensatz, den die Generatoren brauchen. */
export interface TrendInput {
  title: string;
  description: string;
  origin: string;
  exampleText?: string;
  mood: Mood | string;
  riskLevel: RiskLevel | string;
  audience?: string;
  niche?: string;
}

/** Nischen-Kontext fuer die Uebersetzung. */
export interface NicheInput {
  name: string;
  audience: string;
  offer: string;
  tone: string;
  noGoTopics: string[];
  platforms: string[];
  ctaStyle: string;
  isBusiness?: boolean;
  isLocal?: boolean;
}

/** Pro-Plattform adaptiertes Content-Paket. */
export interface PlatformContent {
  platform: PlatformId;
  label: string;
  hook: string;
  body: string; // Skript / Post-Text / Spotlight-Idee
  caption: string;
  hashtags: string[];
  cta: string;
  /** Nur fuer X/Twitter: Thread als Tweet-Liste. */
  thread?: string[];
  notes: string;
}

/** Eine von 20 Content-Ideen. */
export interface ContentIdeaData {
  title: string;
  platform: PlatformId;
  hook: string;
  description: string;
  caption: string;
  hashtags: string[];
  format: string;
  effort: EffortLevel;
  viralPotential: number; // 0-100
  brandFitScore: number; // 0-100
  riskNote: string;
}

/** Ergebnis des Risiko-Checks. */
export interface RiskResult {
  riskLevel: RiskLevel;
  score: number; // 0-100 Risiko-Score (hoeher = riskanter)
  warnings: string[];
  checks: { label: string; passed: boolean; note: string }[];
  safeAlternative: string;
}

/** Ergebnis des Brand-Fit-Scorers. */
export interface BrandFitResult {
  score: number; // 0-100 (hoeher = besser passend)
  rating: "stark" | "solide" | "grenzwertig" | "schwach";
  reasons: string[];
  signals: { label: string; value: number; max: number }[];
}

/** Ein Tag der 7-Tage-Kampagne. */
export interface CampaignDayData {
  day: number;
  type: string;
  label: string;
  platform: PlatformId;
  hook: string;
  content: string;
  caption: string;
  cta: string;
  status: string;
}

/** Vollstaendiges Uebersetzungs-Ergebnis. */
export interface TranslationResult {
  summary: string;
  brandFit: BrandFitResult;
  risk: RiskResult;
  platformContent: PlatformContent[];
  ideas: ContentIdeaData[];
}
