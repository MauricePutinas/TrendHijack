import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Wand2, CheckCircle2, XCircle, ShieldAlert } from "lucide-react";
import { prisma } from "@/lib/db";
import { checkRisk } from "@/lib/generators/riskChecker";
import { trendToInput } from "@/lib/services";
import { formatDate } from "@/lib/utils";
import { MOODS } from "@/lib/constants";
import { mapOriginToPlatform } from "@/lib/origin";
import { PageHeader } from "@/components/dashboard/page-header";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PlatformChip } from "@/components/platform-icon";
import { RiskBadge } from "@/components/status-badge";

export const dynamic = "force-dynamic";

export default async function TrendDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const trend = await prisma.trend.findUnique({
    where: { id },
    include: { translations: { include: { nicheProfile: true }, orderBy: { createdAt: "desc" } } },
  });
  if (!trend) notFound();

  const risk = checkRisk(trendToInput(trend));
  const mood = MOODS.find((m) => m.id === trend.mood);
  const platform = mapOriginToPlatform(trend.origin);

  return (
    <div className="mx-auto max-w-5xl">
      <Link href="/dashboard/trends">
        <Button variant="ghost" size="sm" className="mb-4"><ArrowLeft className="size-4" /> Zurück</Button>
      </Link>

      <PageHeader title={trend.title} description={trend.description}>
        <Link href={`/dashboard/translate?trend=${trend.id}`}>
          <Button><Wand2 className="size-4" /> Übersetzen</Button>
        </Link>
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader><CardTitle>Trend-Details</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {platform ? <PlatformChip platform={platform} /> : <Badge variant="muted">{trend.origin}</Badge>}
                {mood && <Badge variant="muted">{mood.label}</Badge>}
                <RiskBadge level={trend.riskLevel} />
                {trend.isDemo && <Badge variant="electric">Demo</Badge>}
              </div>
              {trend.exampleText && (
                <div>
                  <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">Beispiel</p>
                  <p className="rounded-xl border border-border bg-navy-300/50 p-3 text-sm text-foreground/80">{trend.exampleText}</p>
                </div>
              )}
              <div className="grid gap-4 sm:grid-cols-2">
                <Info label="Zielgruppe" value={trend.audience || "—"} />
                <Info label="Nische" value={trend.niche || "—"} />
                <Info label="Ursprung" value={trend.origin} />
                <Info label="Erstellt" value={formatDate(trend.createdAt)} />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Bisherige Übersetzungen ({trend.translations.length})</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {trend.translations.length === 0 && (
                <p className="text-sm text-muted-foreground">Noch nicht übersetzt. Starte oben mit „Übersetzen“.</p>
              )}
              {trend.translations.map((t) => (
                <Link key={t.id} href={`/dashboard/translate/${t.id}`}
                  className="flex items-center justify-between rounded-lg border border-border bg-navy-200/40 px-3 py-2.5 text-sm transition-colors hover:border-cyan/40">
                  <span className="text-foreground">{t.nicheName}</span>
                  <span className="flex items-center gap-2 text-xs">
                    <span className="text-cyan">Fit {t.brandFitScore}</span>
                    <RiskBadge level={t.riskLevel} />
                  </span>
                </Link>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Risiko-Vorschau */}
        <Card className="h-fit">
          <CardHeader className="flex-row items-center gap-2">
            <ShieldAlert className="size-5 text-warning" />
            <CardTitle>Risiko-Vorschau</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <RiskBadge level={risk.riskLevel} />
            <div className="space-y-2">
              {risk.checks.map((c) => (
                <div key={c.label} className="flex items-start gap-2 text-sm">
                  {c.passed ? (
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" />
                  ) : (
                    <XCircle className="mt-0.5 size-4 shrink-0 text-destructive" />
                  )}
                  <span className="text-foreground/80">{c.label}</span>
                </div>
              ))}
            </div>
            <div className="rounded-xl border border-cyan/20 bg-cyan/5 p-3 text-xs text-foreground/80">
              <p className="mb-1 font-medium text-cyan">Sichere Alternative</p>
              {risk.safeAlternative}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-0.5 text-sm text-foreground">{value}</p>
    </div>
  );
}
