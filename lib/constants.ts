// Zentrale Domaenen-Konstanten (Plattformen, Stimmungen, Status etc.).
// Diese Listen sind die "Single Source of Truth" fuer UI-Labels & Validierung.

export const PLATFORMS = [
  {
    id: "tiktok",
    label: "TikTok",
    short: "TT",
    color: "#22d3ee",
    icon: "Music2",
    format: "Short Video (15–60s)",
    captionLimit: 2200,
    hint: "Schneller Hook, native Trends, Audio nutzen.",
  },
  {
    id: "instagram",
    label: "Instagram Reels",
    short: "IG",
    color: "#ec4899",
    icon: "Instagram",
    format: "Reel + Story",
    captionLimit: 2200,
    hint: "Aesthetik, Saves & Shares, Karussell-Potenzial.",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    short: "LI",
    color: "#3b82f6",
    icon: "Linkedin",
    format: "Text-Post / Dokument",
    captionLimit: 3000,
    hint: "Substanz, Business-Mehrwert, Story + Learning.",
  },
  {
    id: "twitter",
    label: "X / Twitter",
    short: "X",
    color: "#94a3b8",
    icon: "Twitter",
    format: "Thread",
    captionLimit: 280,
    hint: "Hot Take, kurze Saetze, Thread-Cliffhanger.",
  },
  {
    id: "youtube",
    label: "YouTube Shorts",
    short: "YT",
    color: "#ef4444",
    icon: "Youtube",
    format: "Short (bis 60s)",
    captionLimit: 100,
    hint: "Suchbarer Titel, klarer Nutzen, Retention.",
  },
  {
    id: "snapchat",
    label: "Snapchat Spotlight",
    short: "SC",
    color: "#fbbf24",
    icon: "Ghost",
    format: "Spotlight Clip",
    captionLimit: 80,
    hint: "Roh, authentisch, schnell auf den Punkt.",
  },
] as const;

export type PlatformId = (typeof PLATFORMS)[number]["id"];
export const PLATFORM_IDS = PLATFORMS.map((p) => p.id) as PlatformId[];

export function getPlatform(id: string) {
  return PLATFORMS.find((p) => p.id === id) ?? PLATFORMS[0];
}

export const TREND_ORIGINS = [
  "TikTok",
  "Instagram",
  "X",
  "LinkedIn",
  "YouTube",
  "Snapchat",
  "News",
  "Meme",
  "Audio",
  "Diskussion",
] as const;
export type TrendOrigin = (typeof TREND_ORIGINS)[number];

export const MOODS = [
  { id: "lustig", label: "Lustig", icon: "Laugh", color: "#fbbf24" },
  { id: "kontrovers", label: "Kontrovers", icon: "Flame", color: "#ef4444" },
  { id: "informativ", label: "Informativ", icon: "BookOpen", color: "#22d3ee" },
  { id: "emotional", label: "Emotional", icon: "Heart", color: "#ec4899" },
  { id: "provokant", label: "Provokant", icon: "Zap", color: "#a855f7" },
] as const;
export type Mood = (typeof MOODS)[number]["id"];
export const MOOD_IDS = MOODS.map((m) => m.id) as Mood[];

export const RISK_LEVELS = [
  { id: "niedrig", label: "Niedrig", color: "#34d399" },
  { id: "mittel", label: "Mittel", color: "#fbbf24" },
  { id: "hoch", label: "Hoch", color: "#ef4444" },
] as const;
export type RiskLevel = (typeof RISK_LEVELS)[number]["id"];
export const RISK_IDS = RISK_LEVELS.map((r) => r.id) as RiskLevel[];

export const EFFORT_LEVELS = [
  { id: "niedrig", label: "Niedrig", color: "#34d399" },
  { id: "mittel", label: "Mittel", color: "#fbbf24" },
  { id: "hoch", label: "Hoch", color: "#ef4444" },
] as const;
export type EffortLevel = (typeof EFFORT_LEVELS)[number]["id"];

export const CONTENT_STATUS = [
  { id: "idee", label: "Idee", color: "#94a3b8" },
  { id: "entwurf", label: "Entwurf", color: "#3b82f6" },
  { id: "geplant", label: "Geplant", color: "#fbbf24" },
  { id: "veroeffentlicht", label: "Veröffentlicht", color: "#34d399" },
] as const;
export type ContentStatus = (typeof CONTENT_STATUS)[number]["id"];
export const CONTENT_STATUS_IDS = CONTENT_STATUS.map((s) => s.id) as ContentStatus[];

export const CAMPAIGN_STATUS = [
  { id: "entwurf", label: "Entwurf", color: "#3b82f6" },
  { id: "aktiv", label: "Aktiv", color: "#34d399" },
  { id: "abgeschlossen", label: "Abgeschlossen", color: "#94a3b8" },
] as const;
export type CampaignStatus = (typeof CAMPAIGN_STATUS)[number]["id"];

// 7-Tage-Kampagnen-Struktur (Tag -> Typ, Plattform-Default).
export const CAMPAIGN_DAYS = [
  { day: 1, type: "Teaser", platform: "instagram", label: "Teaser" },
  { day: 2, type: "Meinung", platform: "linkedin", label: "Meinung / Post" },
  { day: 3, type: "Reel", platform: "tiktok", label: "Reel / TikTok" },
  { day: 4, type: "Story", platform: "instagram", label: "Story / Umfrage" },
  { day: 5, type: "LinkedIn", platform: "linkedin", label: "LinkedIn-Post" },
  { day: 6, type: "CaseStudy", platform: "youtube", label: "Case Study" },
  { day: 7, type: "CTA", platform: "instagram", label: "CTA / Angebot" },
] as const;

export function labelFor(
  list: readonly { id: string; label: string }[],
  id: string
): string {
  return list.find((x) => x.id === id)?.label ?? id;
}

export function colorFor(
  list: readonly { id: string; color: string }[],
  id: string
): string {
  return list.find((x) => x.id === id)?.color ?? "#94a3b8";
}
