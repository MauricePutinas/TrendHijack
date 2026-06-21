import Link from "next/link";
import { Plus, Radar, Library, User } from "lucide-react";
import { prisma } from "@/lib/db";
import { PageHeader } from "@/components/dashboard/page-header";
import { TrendRadarBoard } from "@/components/dashboard/trend-radar";
import { TrendCard, type TrendCardData } from "@/components/trends/trend-card";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";
export const metadata = { title: "Trends & Radar" };

export default async function TrendsPage() {
  const trends = await prisma.trend.findMany({ orderBy: [{ popularity: "desc" }, { createdAt: "desc" }] });

  const demoTrends = trends.filter((t) => t.isDemo);
  const ownTrends = trends.filter((t) => !t.isDemo);

  const toCard = (t: (typeof trends)[number]): TrendCardData => ({
    id: t.id,
    title: t.title,
    description: t.description,
    origin: t.origin,
    mood: t.mood,
    riskLevel: t.riskLevel,
    popularity: t.popularity,
    velocity: t.velocity,
    isDemo: t.isDemo,
  });

  const radar = trends.slice(0, 14).map((t) => ({
    id: t.id, title: t.title, popularity: t.popularity, velocity: t.velocity,
    origin: t.origin, riskLevel: t.riskLevel,
  }));

  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader title="Trends & Radar" description="Wähle einen Demo-Trend oder trage einen eigenen ein. Übersetze ihn dann auf deine Nische.">
        <Link href="/dashboard/trends/new">
          <Button><Plus className="size-4" /> Trend eintragen</Button>
        </Link>
      </PageHeader>

      <Card className="mb-8">
        <CardHeader className="flex-row items-center gap-2">
          <Radar className="size-5 text-cyan" />
          <CardTitle>Trend-Radar</CardTitle>
        </CardHeader>
        <CardContent>
          <TrendRadarBoard trends={radar} />
        </CardContent>
      </Card>

      <section className="mb-8">
        <div className="mb-4 flex items-center gap-2">
          <Library className="size-5 text-electric" />
          <h2 className="text-lg font-semibold text-foreground">Demo-Trendbibliothek</h2>
          <span className="text-sm text-muted-foreground">({demoTrends.length})</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {demoTrends.map((t) => <TrendCard key={t.id} trend={toCard(t)} />)}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center gap-2">
          <User className="size-5 text-neon-pink" />
          <h2 className="text-lg font-semibold text-foreground">Eigene Trends</h2>
          <span className="text-sm text-muted-foreground">({ownTrends.length})</span>
        </div>
        {ownTrends.length === 0 ? (
          <Card className="flex flex-col items-center justify-center gap-3 p-10 text-center">
            <p className="text-sm text-muted-foreground">Noch keine eigenen Trends eingetragen.</p>
            <Link href="/dashboard/trends/new">
              <Button variant="outline"><Plus className="size-4" /> Ersten Trend eintragen</Button>
            </Link>
          </Card>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ownTrends.map((t) => <TrendCard key={t.id} trend={toCard(t)} />)}
          </div>
        )}
      </section>
    </div>
  );
}
