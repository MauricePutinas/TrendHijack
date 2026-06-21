import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScoreRing } from "@/components/ui/score-ring";
import { PlatformChip } from "@/components/platform-icon";
import { RiskBadge } from "@/components/status-badge";
import { translateTrend } from "@/lib/generators/trendTranslator";
import { DEMO_TRENDS } from "@/lib/demo-trends";
import type { NicheInput } from "@/lib/types";

const EXAMPLE_NICHE: NicheInput = {
  name: "Webdesign",
  audience: "Lokale Firmen & Gründer, die eine bessere Website brauchen",
  offer: "Conversion-starke Websites in 14 Tagen",
  tone: "professionell, nahbar, visuell",
  noGoTopics: ["Billig-Versprechen"],
  platforms: ["instagram", "linkedin", "tiktok"],
  ctaStyle: "Schreib „SITE“ für ein kostenloses Mini-Audit.",
  isBusiness: true,
  isLocal: true,
};

export function DemoExample() {
  const trend = DEMO_TRENDS[1]; // "3 Dinge, die niemand über X sagt"
  const result = translateTrend(
    {
      title: trend.title,
      description: trend.description,
      origin: trend.origin,
      exampleText: trend.exampleText,
      mood: trend.mood,
      riskLevel: trend.riskLevel,
      audience: trend.audience,
      niche: trend.niche,
    },
    EXAMPLE_NICHE
  );
  const tiktok = result.platformContent.find((p) => p.platform === "tiktok")!;
  const ideas = result.ideas.slice(0, 3);

  return (
    <section id="demo" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
      <div className="mb-10 text-center">
        <Badge variant="electric" className="mb-3">Live-Beispiel</Badge>
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          So sieht die Übersetzung aus
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-muted-foreground">
          Trend <span className="text-foreground">„{trend.title}“</span> übersetzt in die Nische{" "}
          <span className="text-cyan">{EXAMPLE_NICHE.name}</span> – berechnet von der echten Engine.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {/* Analyse */}
        <Card className="flex flex-col items-center justify-center gap-3 p-6 text-center">
          <ScoreRing value={result.brandFit.score} label="Markenfit" />
          <RiskBadge level={result.risk.riskLevel} />
          <p className="text-xs text-muted-foreground">{result.summary.slice(0, 150)}…</p>
        </Card>

        {/* TikTok-Skript */}
        <Card className="p-6 lg:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <PlatformChip platform="tiktok" />
            <span className="text-xs text-muted-foreground">Short-Video-Skript</span>
          </div>
          <p className="mb-3 text-sm font-semibold text-foreground">{tiktok.hook}</p>
          <pre className="whitespace-pre-wrap rounded-xl border border-border bg-navy-300/60 p-4 text-xs leading-relaxed text-foreground/80">
            {tiktok.body}
          </pre>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {tiktok.hashtags.map((h) => (
              <span key={h} className="text-xs text-cyan">{h}</span>
            ))}
          </div>
        </Card>
      </div>

      {/* Ideen-Vorschau */}
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {ideas.map((idea) => (
          <Card key={idea.title} className="p-5 card-hover">
            <div className="mb-2 flex items-center justify-between">
              <PlatformChip platform={idea.platform} />
              <span className="text-xs text-muted-foreground">Viral {idea.viralPotential}/100</span>
            </div>
            <p className="text-sm font-semibold text-foreground">{idea.hook}</p>
            <p className="mt-1.5 text-xs text-muted-foreground line-clamp-2">{idea.description}</p>
          </Card>
        ))}
      </div>
      <p className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
        … plus 17 weitere Ideen, alle Plattform-Versionen und eine 7-Tage-Kampagne
        <ArrowRight className="size-4 text-cyan" />
      </p>
    </section>
  );
}
