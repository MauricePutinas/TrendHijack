// brandFitScorer
// Bewertet, wie gut ein Trend zur Nische/Marke passt (0-100).
// Regelbasiert & deterministisch.

import { clamp } from "@/lib/utils";
import type { BrandFitResult, NicheInput, TrendInput } from "@/lib/types";

function words(text: string): string[] {
  return (text || "")
    .toLowerCase()
    .replace(/[^a-zäöüß0-9\s]/gi, " ")
    .split(/\s+/)
    .filter((w) => w.length > 3);
}

function overlap(a: string, b: string): number {
  const setB = new Set(words(b));
  const wa = words(a);
  if (wa.length === 0 || setB.size === 0) return 0;
  const hits = wa.filter((w) => setB.has(w)).length;
  return hits / Math.min(wa.length, 6);
}

const POSITIVE_TONE = ["frech", "mutig", "provokant", "ehrlich", "direkt", "locker", "humorvoll", "nahbar", "kreativ"];
const SERIOUS_TONE = ["seriös", "serioes", "professionell", "sachlich", "fundiert", "vertrauen", "premium"];

export function scoreBrandFit(trend: TrendInput, niche: NicheInput): BrandFitResult {
  const tone = (niche.tone || "").toLowerCase();
  const reasons: string[] = [];

  // 1) Stimmungs-Fit (max 22)
  let moodFit = 14;
  const mood = trend.mood;
  if (mood === "informativ" || mood === "emotional") {
    moodFit = 20;
    reasons.push("Stimmung des Trends passt zu fast jeder Marke.");
  } else if (mood === "kontrovers" || mood === "provokant") {
    const bold = POSITIVE_TONE.some((t) => tone.includes(t));
    moodFit = bold ? 20 : 9;
    reasons.push(
      bold
        ? "Provokanter Trend passt zu deiner mutigen Tonalität."
        : "Provokanter Trend liegt etwas über deiner Tonalität."
    );
  } else if (mood === "lustig") {
    const playful = POSITIVE_TONE.some((t) => tone.includes(t));
    moodFit = playful ? 19 : 12;
  }

  // 2) Plattform-Match (max 20)
  const originToPlatform: Record<string, string> = {
    TikTok: "tiktok", Instagram: "instagram", X: "twitter", LinkedIn: "linkedin",
    YouTube: "youtube", Snapchat: "snapchat",
  };
  const mappedPlatform = originToPlatform[trend.origin];
  const prefersPlatform = mappedPlatform && niche.platforms.includes(mappedPlatform);
  let platformFit = 12;
  if (prefersPlatform) {
    platformFit = 20;
    reasons.push(`Ursprung (${trend.origin}) liegt auf einer deiner Hauptplattformen.`);
  } else if (!mappedPlatform) {
    platformFit = 16; // News/Meme/Audio/Diskussion sind plattformneutral
  }

  // 3) Zielgruppen-Match (max 22)
  const audienceOverlap = Math.max(
    overlap(niche.audience, `${trend.audience} ${trend.description}`),
    overlap(trend.audience || "", niche.audience)
  );
  const audienceFit = clamp(8 + audienceOverlap * 14, 0, 22);
  if (audienceOverlap > 0.2) reasons.push("Zielgruppe des Trends überschneidet sich mit deiner.");

  // 4) Themen-/Angebots-Relevanz (max 20)
  const topicOverlap = overlap(
    `${trend.title} ${trend.description}`,
    `${niche.name} ${niche.offer}`
  );
  const topicFit = clamp(8 + topicOverlap * 16, 0, 20);

  // 5) No-Go-Penalty (Abzug bis -25)
  const haystack = `${trend.title} ${trend.description} ${trend.exampleText || ""}`.toLowerCase();
  const noGoHits = niche.noGoTopics.filter(
    (t) => t.trim().length > 2 && haystack.includes(t.toLowerCase())
  );
  let penalty = 0;
  if (noGoHits.length > 0) {
    penalty = Math.min(25, noGoHits.length * 13);
    reasons.push(`Achtung: berührt No-Go-Thema „${noGoHits[0]}“.`);
  }

  // 6) Risiko-Abzug (bis -16)
  const riskPenalty = trend.riskLevel === "hoch" ? 16 : trend.riskLevel === "mittel" ? 7 : 0;
  if (riskPenalty >= 7) reasons.push("Erhöhtes Risiko mindert den Markenfit leicht.");

  const raw = moodFit + platformFit + audienceFit + topicFit - penalty - riskPenalty;
  const score = clamp(raw, 4, 99);

  const rating: BrandFitResult["rating"] =
    score >= 78 ? "stark" : score >= 60 ? "solide" : score >= 42 ? "grenzwertig" : "schwach";

  if (reasons.length === 0) reasons.push("Solider Basis-Fit – mit klarer Nischen-Brille verwertbar.");

  return {
    score,
    rating,
    reasons,
    signals: [
      { label: "Stimmung", value: clamp(moodFit, 0, 22), max: 22 },
      { label: "Plattform", value: clamp(platformFit, 0, 20), max: 20 },
      { label: "Zielgruppe", value: Math.round(audienceFit), max: 22 },
      { label: "Themen-Relevanz", value: Math.round(topicFit), max: 20 },
      { label: "Sicherheit", value: clamp(20 - penalty - riskPenalty, 0, 20), max: 20 },
    ],
  };
}
