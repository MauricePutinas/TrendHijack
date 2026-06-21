import Link from "next/link";
import { Radar, Wand2, CalendarRange, Calendar, ArrowRight, Lightbulb, Plus } from "lucide-react";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { getUsage } from "@/lib/usage";
import { getPlan } from "@/lib/plans";
import { formatDate } from "@/lib/utils";
import { PageHeader } from "@/components/dashboard/page-header";
import { StatCard } from "@/components/dashboard/stat-card";
import { TrendRadarBoard } from "@/components/dashboard/trend-radar";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { PlatformChip } from "@/components/platform-icon";
import { StatusBadge } from "@/components/status-badge";

export const dynamic = "force-dynamic";

export default async function DashboardOverview() {
  const user = await getCurrentUser();
  const usage = await getUsage(user.id);
  const plan = getPlan(usage.plan);

  const [trends, translations, campaigns, ideaCount, plannedCount, recentIdeas] = await Promise.all([
    prisma.trend.findMany({ orderBy: { popularity: "desc" }, take: 12 }),
    prisma.trendTranslation.findMany({
      orderBy: { createdAt: "desc" },
      take: 4,
      include: { trend: true },
    }),
    prisma.campaign.findMany({ orderBy: { createdAt: "desc" }, take: 4, include: { items: true } }),
    prisma.contentIdea.count(),
    prisma.calendarItem.count({ where: { status: { in: ["geplant", "entwurf"] } } }),
    prisma.contentIdea.findMany({ orderBy: { createdAt: "desc" }, take: 6 }),
  ]);

  const trendCount = await prisma.trend.count();
  const campaignCount = await prisma.campaign.count();

  const radarTrends = trends.map((t) => ({
    id: t.id,
    title: t.title,
    popularity: t.popularity,
    velocity: t.velocity,
    origin: t.origin,
    riskLevel: t.riskLevel,
  }));

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title={`Willkommen zurück, ${user.name?.split(" ")[0] ?? "Creator"} 👋`}
        description="Dein Trend-Radar auf einen Blick. Wähle einen Trend und mach in Sekunden Content daraus."
      >
        <Link href="/dashboard/trends/new">
          <Button variant="outline"><Plus className="size-4" /> Trend eintragen</Button>
        </Link>
        <Link href="/dashboard/translate">
          <Button><Wand2 className="size-4" /> Trend übersetzen</Button>
        </Link>
      </PageHeader>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Trends im Radar" value={trendCount} icon={Radar} hint="Demo + eigene" color="#22d3ee" />
        <StatCard label="Übersetzungen" value={usage.used} icon={Wand2} hint={usage.unlimited ? "unbegrenzt" : `von ${usage.limit}`} color="#3b82f6" />
        <StatCard label="Kampagnen" value={campaignCount} icon={CalendarRange} hint="7-Tage-Pläne" color="#ec4899" />
        <StatCard label="Content-Ideen" value={ideaCount} icon={Lightbulb} hint={`${plannedCount} geplant`} color="#fbbf24" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* Radar */}
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center justify-between">
            <div>
              <CardTitle>Trend-Radar</CardTitle>
              <p className="text-sm text-muted-foreground">Nähe zum Zentrum = höhere Reichweite. Farbe = Risiko.</p>
            </div>
            <Badge variant="default"><Radar className="size-3" /> Live</Badge>
          </CardHeader>
          <CardContent>
            <TrendRadarBoard trends={radarTrends} />
          </CardContent>
        </Card>

        {/* Abo-Status */}
        <div className="space-y-6">
          <Card>
            <CardHeader><CardTitle>Abo-Status</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold gradient-text">{plan.name}</span>
                <Badge variant={usage.plan === "free" ? "muted" : "success"}>aktiv</Badge>
              </div>
              {!usage.unlimited ? (
                <div>
                  <div className="mb-1.5 flex justify-between text-sm">
                    <span className="text-muted-foreground">Übersetzungen</span>
                    <span className="font-medium text-foreground">{usage.used} / {usage.limit}</span>
                  </div>
                  <Progress value={usage.percent} />
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">Unbegrenzte Übersetzungen.</p>
              )}
              {usage.periodResetAt && (
                <p className="text-xs text-muted-foreground">Reset am {formatDate(usage.periodResetAt)}</p>
              )}
              <Link href="/dashboard/billing">
                <Button variant="outline" className="w-full">Plan & Nutzung <ArrowRight className="size-4" /></Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader><CardTitle>Letzte Übersetzungen</CardTitle></CardHeader>
            <CardContent className="space-y-2">
              {translations.length === 0 && (
                <p className="text-sm text-muted-foreground">Noch keine Übersetzungen.</p>
              )}
              {translations.map((t) => (
                <Link
                  key={t.id}
                  href={`/dashboard/translate/${t.id}`}
                  className="flex items-center justify-between rounded-lg border border-border bg-navy-200/40 px-3 py-2 text-sm transition-colors hover:border-cyan/40"
                >
                  <span className="min-w-0 truncate text-foreground">{t.trend.title}</span>
                  <span className="ml-2 shrink-0 text-xs text-cyan">{t.brandFitScore}/100</span>
                </Link>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Generierte Content-Ideen */}
      <div className="mt-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">Zuletzt generierte Content-Ideen</h2>
          <Link href="/dashboard/translate" className="text-sm text-cyan hover:underline">Mehr erstellen →</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {recentIdeas.length === 0 && (
            <Card className="p-6 text-sm text-muted-foreground">Noch keine Ideen – übersetze deinen ersten Trend.</Card>
          )}
          {recentIdeas.map((idea) => (
            <Card key={idea.id} className="p-5 card-hover">
              <div className="mb-2 flex items-center justify-between">
                <PlatformChip platform={idea.platform} />
                <span className="text-xs text-muted-foreground">Viral {idea.viralPotential}</span>
              </div>
              <p className="text-sm font-semibold text-foreground line-clamp-2">{idea.hook}</p>
              <p className="mt-1.5 text-xs text-muted-foreground line-clamp-2">{idea.description}</p>
            </Card>
          ))}
        </div>
      </div>

      {/* Kampagnen */}
      <div className="mt-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">Trend-Kampagnen</h2>
          <Link href="/dashboard/campaigns" className="text-sm text-cyan hover:underline">Alle Kampagnen →</Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {campaigns.length === 0 && (
            <Card className="p-6 text-sm text-muted-foreground">Noch keine Kampagnen erstellt.</Card>
          )}
          {campaigns.map((c) => (
            <Link key={c.id} href={`/dashboard/campaigns/${c.id}`}>
              <Card className="p-5 card-hover">
                <div className="mb-2 flex items-center justify-between gap-2">
                  <p className="min-w-0 truncate font-semibold text-foreground">{c.title}</p>
                  <StatusBadge status={c.status} />
                </div>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Calendar className="size-3" /> {c.items.length} Tage</span>
                  <span>·</span>
                  <span>{c.nicheName}</span>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
