// riskChecker
// Regelbasierter Risiko- & Seriositaets-Check fuer einen Trend in einer Nische.

import { clamp } from "@/lib/utils";
import type { NicheInput, RiskResult, TrendInput } from "@/lib/types";

const PRIVATE_KEYWORDS = ["privat", "beziehung", "ex ", "körper", "koerper", "krankheit", "geständnis", "gestaendnis", "scheidung", "intim", "gehalt", "schulden"];
const CONTROVERSIAL_KEYWORDS = ["politik", "religion", "skandal", "drama", "aufreger", "cancel", "shitstorm", "krieg", "hass"];
const UNSERIOUS_KEYWORDS = ["prank", "fake", "clickbait", "hack", "trick", "geheim", "schnell reich", "über nacht", "ueber nacht"];

function contains(haystack: string, list: string[]): string[] {
  return list.filter((k) => haystack.includes(k));
}

export function checkRisk(trend: TrendInput, niche?: NicheInput): RiskResult {
  const haystack = `${trend.title} ${trend.description} ${trend.exampleText || ""}`.toLowerCase();
  const checks: RiskResult["checks"] = [];
  const warnings: string[] = [];
  let risk = trend.riskLevel === "hoch" ? 45 : trend.riskLevel === "mittel" ? 25 : 8;

  // 1) Zu kontrovers?
  const controversial = contains(haystack, CONTROVERSIAL_KEYWORDS);
  const moodControversial = trend.mood === "kontrovers" || trend.mood === "provokant";
  const tooControversial = controversial.length > 0 || (moodControversial && trend.riskLevel !== "niedrig");
  if (tooControversial) {
    risk += 18;
    warnings.push("Trend ist potenziell kontrovers – Tonalität und Kommentar-Moderation einplanen.");
  }
  checks.push({
    label: "Zu kontrovers?",
    passed: !tooControversial,
    note: tooControversial ? "Polarisiert – kann Reichweite bringen, aber auch Gegenwind." : "Im grünen Bereich.",
  });

  // 2) Passt er zur Zielgruppe?
  let audienceMismatch = false;
  if (niche) {
    const a = niche.audience.toLowerCase();
    audienceMismatch =
      (niche.isBusiness && trend.mood === "lustig" && trend.riskLevel === "hoch") ||
      (a.length > 3 && trend.audience ? false : false);
  }
  if (audienceMismatch) {
    risk += 10;
    warnings.push("Stil des Trends passt nur bedingt zur definierten Zielgruppe.");
  }
  checks.push({
    label: "Passt zur Zielgruppe?",
    passed: !audienceMismatch,
    note: audienceMismatch ? "Stil ggf. an Zielgruppe anpassen." : "Zielgruppen-Fit ist plausibel.",
  });

  // 3) Koennte unseriös wirken?
  const unserious = contains(haystack, UNSERIOUS_KEYWORDS);
  const unseriousForBusiness = (niche?.isBusiness ?? false) && (unserious.length > 0 || trend.mood === "provokant");
  const looksUnserious = unserious.length > 0 || unseriousForBusiness;
  if (looksUnserious) {
    risk += 12;
    warnings.push("Könnte unseriös wirken – mit Substanz/Belegen abfedern.");
  }
  checks.push({
    label: "Unseriös-Gefahr?",
    passed: !looksUnserious,
    note: looksUnserious ? "Mit Fakten & Klarheit gegensteuern." : "Wirkt glaubwürdig.",
  });

  // 4) Zu privat?
  const privateHits = contains(haystack, PRIVATE_KEYWORDS);
  const tooPrivate = privateHits.length > 0;
  if (tooPrivate) {
    risk += 10;
    warnings.push("Berührt private/sensible Themen – nur so persönlich werden, wie es zur Marke passt.");
  }
  checks.push({
    label: "Zu privat?",
    passed: !tooPrivate,
    note: tooPrivate ? "Privatsphäre & Markenbild abwägen." : "Keine sensiblen Privatthemen erkannt.",
  });

  // 5) B2B-geeignet?
  const b2bFriendly = !(trend.mood === "lustig" && trend.riskLevel === "hoch") && !looksUnserious;
  checks.push({
    label: "B2B-geeignet?",
    passed: b2bFriendly,
    note: b2bFriendly ? "Lässt sich seriös für B2B übersetzen." : "Für B2B nur stark adaptiert verwenden.",
  });
  if (niche?.isBusiness && !b2bFriendly) {
    risk += 8;
    warnings.push("Für dein B2B-Profil nur in entschärfter Form einsetzen.");
  }

  // 6) Für lokale Firmen geeignet?
  const localFriendly = trend.riskLevel !== "hoch" && !tooControversial;
  checks.push({
    label: "Lokal-tauglich?",
    passed: localFriendly,
    note: localFriendly ? "Auch für lokale Firmen einsetzbar." : "Für lokale Firmen eher vorsichtig nutzen.",
  });
  if (niche?.isLocal && !localFriendly) {
    risk += 6;
    warnings.push("Für lokale Sichtbarkeit lieber die sichere Alternative wählen.");
  }

  const score = clamp(risk, 0, 100);
  const riskLevel: RiskResult["riskLevel"] = score >= 55 ? "hoch" : score >= 30 ? "mittel" : "niedrig";

  if (warnings.length === 0) {
    warnings.push("Keine kritischen Risiken erkannt – trotzdem Plattformregeln beachten.");
  }

  const safeAlternative = buildSafeAlternative(trend, riskLevel);

  return { riskLevel, score, warnings, checks, safeAlternative };
}

function buildSafeAlternative(trend: TrendInput, level: RiskResult["riskLevel"]): string {
  if (level === "niedrig") {
    return `Du kannst „${trend.title}“ direkt umsetzen. Optional entschärfter Einstieg: ein nützlicher „3 Dinge, die niemand sagt“-Take statt purer Provokation.`;
  }
  if (level === "mittel") {
    return `Nimm den Trend „${trend.title}“, aber drehe die Spitze ins Konstruktive: Statt anzuecken, formuliere es als Mythos-vs-Realität-Aufklärung mit klarem Mehrwert.`;
  }
  return `Verzichte auf die provokante Form. Sichere Alternative: ein ruhiges „Ich habe X getestet, damit du es nicht musst“-Format mit Fakten – gleiche Aufmerksamkeit, deutlich weniger Risiko.`;
}
