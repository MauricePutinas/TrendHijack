import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, XCircle, ShieldAlert, Lightbulb, Layers } from "lucide-react";
import { prisma } from "@/lib/db";
import { parseObject, parseStringArray } from "@/lib/json";
import { trendToInput, nicheToInput } from "@/lib/services";
import { scoreBrandFit } from "@/lib/generators/brandFitScorer";
import { checkRisk } from "@/lib/generators/riskChecker";
import type { PlatformContent } from "@/lib/types";
import { PageHeader } from "@/components/dashboard/page-header";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScoreRing } from "@/components/ui/score-ring";
import { Progress } from "@/components/ui/progress";
import { RiskBadge, EffortBadge } from "@/components/status-badge";
import { PlatformChip } from "@/components/platform-icon";
import { CopyButton } from "@/components/copy-button";
import { PlatformContentTabs } from "@/components/translate/platform-content";
import { ExportBar } from "@/components/translate/export-bar";

export const dynamic = "force-dynamic";

export default async function TranslationResultPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const translation = await prisma.trendTranslation.findUnique({
    where: { id },
    include: { trend: true, ideas: { orderBy: { viralPotential: "desc" } }, nicheProfile: true },
  });
  if (!translation) notFound();

  const platformContent = parseObject<PlatformContent[]>(translation.platformContent, []);
  const warnings = parseStringArray(translation.warnings);

  // Detail-Signale neu berechnen (falls Nische noch existiert).
  const brandFit = translation.nicheProfile
    ? scoreBrandFit(trendToInput(translation.trend), nicheToInput(translation.nicheProfile))
    : null;
  const risk = translation.nicheProfile
    ? checkRisk(trendToInput(translation.trend), nicheToInput(translation.nicheProfile))
    : null;

  return (
    <div className="mx-auto max-w-6xl">
      <Link href="/dashboard/translate">
        <Button variant="ghost" size="sm" className="mb-4"><ArrowLeft className="size-4" /> Neuer Trend</Button>
      </Link>

      <PageHeader
        title={translation.trend.title}
        description={`Übersetzt für die Nische „${translation.nicheName}“`}
      />

      {/* Analyse-Übersicht */}
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="flex flex-col items-center justify-center gap-3 p-6 text-center">
          <ScoreRing value={translation.brandFitScore} label="Markenfit" size={120} />
          {brandFit && <Badge variant="muted">Bewertung: {brandFit.rating}</Badge>}
        </Card>

        <Card className="p-6 lg:col-span-2">
          <CardTitle className="mb-3">Zusammenfassung</CardTitle>
          <p className="text-sm leading-relaxed text-foreground/85">{translation.summary}</p>
          {brandFit && (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {brandFit.signals.map((s) => (
                <div key={s.label}>
                  <div className="mb-1 flex justify-between text-xs">
                    <span className="text-muted-foreground">{s.label}</span>
                    <span className="text-foreground">{Math.round((s.value / s.max) * 100)}%</span>
                  </div>
                  <Progress value={(s.value / s.max) * 100} className="h-1.5" />
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* Risk & Brand Fit Check */}
      <Card className="mt-6">
        <CardHeader className="flex-row items-center gap-2">
          <ShieldAlert className="size-5 text-warning" />
          <CardTitle>Risk & Brand-Fit-Check</CardTitle>
          <RiskBadge level={translation.riskLevel} />
        </CardHeader>
        <CardContent className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-2">
            {(risk?.checks ?? []).map((c) => (
              <div key={c.label} className="flex items-start gap-2 text-sm">
                {c.passed ? (
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" />
                ) : (
                  <XCircle className="mt-0.5 size-4 shrink-0 text-destructive" />
                )}
                <div>
                  <span className="text-foreground">{c.label}</span>
                  <span className="text-muted-foreground"> — {c.note}</span>
                </div>
              </div>
            ))}
            {!risk && <p className="text-sm text-muted-foreground">Nischenprofil wurde entfernt – Detail-Checks nicht verfügbar.</p>}
          </div>
          <div className="space-y-3">
            <div>
              <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Warnhinweise</p>
              <ul className="space-y-1.5">
                {warnings.map((w, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-foreground/80">
                    <span className="mt-1 size-1.5 shrink-0 rounded-full bg-warning" /> {w}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-cyan/20 bg-cyan/5 p-3 text-sm text-foreground/85">
              <p className="mb-1 font-medium text-cyan">Sichere Alternative</p>
              {translation.safeAlternative}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Export & Aktionen */}
      <Card className="mt-6">
        <CardHeader><CardTitle>Export & Kampagne</CardTitle></CardHeader>
        <CardContent>
          <ExportBar translationId={translation.id} />
        </CardContent>
      </Card>

      {/* Plattform-Content */}
      <Card className="mt-6">
        <CardHeader className="flex-row items-center gap-2">
          <Layers className="size-5 text-electric" />
          <CardTitle>Plattform-Content</CardTitle>
        </CardHeader>
        <CardContent>
          <PlatformContentTabs content={platformContent} />
        </CardContent>
      </Card>

      {/* 20 Content-Ideen */}
      <div className="mt-8">
        <div className="mb-4 flex items-center gap-2">
          <Lightbulb className="size-5 text-warning" />
          <h2 className="text-lg font-semibold text-foreground">{translation.ideas.length} Content-Ideen</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {translation.ideas.map((idea) => (
            <Card key={idea.id} className="flex flex-col p-5 card-hover">
              <div className="mb-2 flex items-center justify-between">
                <PlatformChip platform={idea.platform} />
                <span className="text-xs text-muted-foreground">Viral {idea.viralPotential}</span>
              </div>
              <p className="text-sm font-semibold text-foreground">{idea.hook}</p>
              <p className="mt-1.5 flex-1 text-xs text-muted-foreground line-clamp-3">{idea.description}</p>
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                <Badge variant="muted">{idea.format}</Badge>
                <EffortBadge level={idea.effort} />
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
                <span className="text-xs text-cyan">Fit {idea.brandFitScore}/100</span>
                <CopyButton text={`${idea.hook}\n\n${idea.caption}\n\n${parseStringArray(idea.hashtags).join(" ")}`} label="Idee kopieren" />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
