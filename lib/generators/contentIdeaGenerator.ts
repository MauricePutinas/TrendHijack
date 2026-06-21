// contentIdeaGenerator
// Erzeugt aus Trend + Nische N (Default 20) konkrete Content-Ideen.
// Kombiniert bewaehrte Content-Formate x Plattformen, deterministisch.

import { clamp, hashString } from "@/lib/utils";
import type { PlatformId } from "@/lib/constants";
import type { ContentIdeaData, NicheInput, TrendInput } from "@/lib/types";
import { buildContext, buildHashtags } from "./platformContentAdapter";
import { scoreBrandFit } from "./brandFitScorer";

interface FormatTemplate {
  id: string;
  name: string;
  hook: string;
  desc: string;
  caption: string;
  effort: ContentIdeaData["effort"];
  baseViral: number;
  platforms: [PlatformId, PlatformId];
}

// Die 10 Kern-Formate (entsprechen der Demo-Trendbibliothek).
const FORMATS: FormatTemplate[] = [
  {
    id: "pov-falsch",
    name: "POV: jahrelang falsch gemacht",
    hook: "POV: Du hast {topic} jahrelang falsch gemacht.",
    desc: "Zeig einen verbreiteten Fehler bei {topic} und die richtige Variante – {audience} fühlt sich sofort ertappt.",
    caption: "Wer hat {topic} auch so lange falsch gemacht? 🙋",
    effort: "niedrig",
    baseViral: 80,
    platforms: ["tiktok", "instagram"],
  },
  {
    id: "drei-dinge",
    name: "3 Dinge, die niemand sagt",
    hook: "3 Dinge, die niemand über {topic} sagt:",
    desc: "Drei ehrliche, fast unbequeme Wahrheiten über {topic} – kompakt und teilbar.",
    caption: "Punkt 2 unterschätzen die meisten bei {topic}.",
    effort: "niedrig",
    baseViral: 74,
    platforms: ["instagram", "linkedin"],
  },
  {
    id: "getestet",
    name: "Ich habe X getestet",
    hook: "Ich habe {topic} getestet, damit du es nicht musst.",
    desc: "Selbsttest/Experiment rund um {topic} mit überraschendem Ergebnis – Beweisführung schafft Vertrauen.",
    caption: "Hätte ich vorher gewusst, was bei {topic} passiert …",
    effort: "mittel",
    baseViral: 70,
    platforms: ["youtube", "tiktok"],
  },
  {
    id: "mythos-realitaet",
    name: "Mythos vs Realität",
    hook: "Mythos vs. Realität: {topic}",
    desc: "Räum mit einem hartnäckigen Mythos über {topic} auf und stell die Realität daneben.",
    caption: "Welcher {topic}-Mythos hält sich bei dir am hartnäckigsten?",
    effort: "mittel",
    baseViral: 68,
    platforms: ["linkedin", "instagram"],
  },
  {
    id: "hot-take",
    name: "Hot Take",
    hook: "Hot Take: {topic} funktioniert 2026 komplett anders.",
    desc: "Eine zugespitzte Meinung zu {topic}, die zum Diskutieren einlädt – ideal für Reichweite.",
    caption: "Stimmst du zu oder ist das zu steil? 🌶️",
    effort: "niedrig",
    baseViral: 82,
    platforms: ["twitter", "linkedin"],
  },
  {
    id: "before-after",
    name: "Before / After",
    hook: "{topic}: vorher vs. nachher.",
    desc: "Zeig eine sichtbare Transformation rund um {topic} – Vorher-Zustand, Wendepunkt, Ergebnis.",
    caption: "Der Unterschied liegt in einem Schritt. 👀",
    effort: "mittel",
    baseViral: 72,
    platforms: ["instagram", "tiktok"],
  },
  {
    id: "tool-woche",
    name: "Tool der Woche",
    hook: "Tool der Woche für {topic}:",
    desc: "Stell ein konkretes Tool/Methode vor, das {audience} bei {topic} sofort hilft.",
    caption: "Speichern, bevor du es wieder vergisst. 🔖",
    effort: "niedrig",
    baseViral: 60,
    platforms: ["youtube", "linkedin"],
  },
  {
    id: "red-green-flag",
    name: "Red Flag / Green Flag",
    hook: "Red Flags & Green Flags bei {topic}:",
    desc: "Gegenüberstellung von Warnsignalen und guten Zeichen rund um {topic} – schnell konsumierbar.",
    caption: "Welche Red Flag hast du zu spät erkannt?",
    effort: "niedrig",
    baseViral: 76,
    platforms: ["tiktok", "instagram"],
  },
  {
    id: "storytime",
    name: "Storytime",
    hook: "Storytime: Wie {topic} mir fast alles gekostet hätte.",
    desc: "Persönliche, ehrliche Geschichte mit Wendepunkt rund um {topic} – Bindung statt Belehrung.",
    caption: "Hättest du an dieser Stelle anders gehandelt?",
    effort: "mittel",
    baseViral: 66,
    platforms: ["snapchat", "instagram"],
  },
  {
    id: "case-study",
    name: "Mini Case Study",
    hook: "Mini Case Study: Was {topic} wirklich gebracht hat.",
    desc: "Kompakte Fallstudie mit Ausgangslage, Vorgehen und Ergebnis – Beleg für deine Kompetenz.",
    caption: "Zahlen lügen nicht – aber Kontext zählt.",
    effort: "hoch",
    baseViral: 58,
    platforms: ["linkedin", "youtube"],
  },
];

function fill(t: string, topic: string, audience: string): string {
  return t.replaceAll("{topic}", topic).replaceAll("{audience}", audience);
}

const MOOD_VIRAL: Record<string, number> = {
  lustig: 8, kontrovers: 10, provokant: 9, emotional: 4, informativ: 0,
};

export function generateContentIdeas(
  trend: TrendInput,
  niche: NicheInput,
  count = 20
): ContentIdeaData[] {
  const ctx = buildContext(trend, niche);
  const baseFit = scoreBrandFit(trend, niche).score;
  const moodBoost = MOOD_VIRAL[trend.mood] ?? 0;
  const ideas: ContentIdeaData[] = [];

  // 10 Formate x 2 Plattformen = 20 Ideen (bei count=20).
  outer: for (const fmt of FORMATS) {
    for (let p = 0; p < fmt.platforms.length; p++) {
      if (ideas.length >= count) break outer;
      const platform = fmt.platforms[p];
      const seed = hashString(`${fmt.id}-${platform}-${ctx.topic}`);
      const viral = clamp(fmt.baseViral + moodBoost - p * 4 + (seed % 7) - 3, 20, 98);
      const fit = clamp(baseFit + (p === 0 ? 4 : -3) + (seed % 9) - 4, 5, 99);
      const riskNote =
        trend.riskLevel === "hoch"
          ? "Erhöhtes Risiko – entschärfte Variante bevorzugen."
          : trend.riskLevel === "mittel"
            ? "Mittleres Risiko – Tonalität an Marke anpassen."
            : "Geringes Risiko – direkt umsetzbar.";

      ideas.push({
        title: `${fmt.name} – ${ctx.topic}`,
        platform,
        hook: fill(fmt.hook, ctx.topic, ctx.audience),
        description: fill(fmt.desc, ctx.topic, ctx.audience),
        caption: fill(fmt.caption, ctx.topic, ctx.audience),
        hashtags: buildHashtags(ctx, platform),
        format: fmt.name,
        effort: fmt.effort,
        viralPotential: viral,
        brandFitScore: fit,
        riskNote,
      });
    }
  }

  // Falls mehr als 20 gefragt sind: Formate erneut mit Sekundaerplattform fuellen.
  let guard = 0;
  while (ideas.length < count && guard < count * 2) {
    const fmt = FORMATS[ideas.length % FORMATS.length];
    const platform = fmt.platforms[(ideas.length + 1) % fmt.platforms.length];
    const seed = hashString(`${fmt.id}-extra-${ideas.length}`);
    ideas.push({
      title: `${fmt.name} – ${ctx.topic} (Variante)`,
      platform,
      hook: fill(fmt.hook, ctx.topic, ctx.audience),
      description: fill(fmt.desc, ctx.topic, ctx.audience),
      caption: fill(fmt.caption, ctx.topic, ctx.audience),
      hashtags: buildHashtags(ctx, platform),
      format: fmt.name,
      effort: fmt.effort,
      viralPotential: clamp(fmt.baseViral + moodBoost + (seed % 6) - 3, 20, 98),
      brandFitScore: clamp(baseFit + (seed % 8) - 4, 5, 99),
      riskNote: "Variante – Plattform & Hook frei anpassen.",
    });
    guard++;
  }

  return ideas.slice(0, count);
}
