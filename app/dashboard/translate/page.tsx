import Link from "next/link";
import { Wand2, Clock } from "lucide-react";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { getUsage } from "@/lib/usage";
import { PageHeader } from "@/components/dashboard/page-header";
import { TranslateStudio } from "@/components/translate/translate-studio";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { RiskBadge } from "@/components/status-badge";

export const dynamic = "force-dynamic";
export const metadata = { title: "Trend übersetzen" };

export default async function TranslatePage({
  searchParams,
}: {
  searchParams: Promise<{ trend?: string }>;
}) {
  const { trend: preselected } = await searchParams;
  const user = await getCurrentUser();
  const usage = await getUsage(user.id);

  const [trends, niches, recent] = await Promise.all([
    prisma.trend.findMany({ orderBy: [{ isDemo: "asc" }, { popularity: "desc" }] }),
    prisma.nicheProfile.findMany({ where: { userId: user.id }, orderBy: { createdAt: "asc" } }),
    prisma.trendTranslation.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 6,
      include: { trend: true },
    }),
  ]);

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title="Trend-Übersetzer"
        description="Wähle einen Trend und deine Nische – die Engine erzeugt Hooks, Skripte, Captions, Hashtags, alle Plattform-Versionen und 20 Content-Ideen."
      />

      <TranslateStudio
        trends={trends.map((t) => ({ id: t.id, label: t.title, meta: t.isDemo ? "Demo" : t.origin }))}
        niches={niches.map((n) => ({ id: n.id, label: n.name }))}
        preselectedTrendId={preselected}
        remaining={usage.unlimited ? null : usage.remaining}
      />

      <div className="mt-8">
        <div className="mb-3 flex items-center gap-2">
          <Clock className="size-4 text-muted-foreground" />
          <h2 className="text-lg font-semibold text-foreground">Zuletzt übersetzt</h2>
        </div>
        {recent.length === 0 ? (
          <Card className="p-6 text-sm text-muted-foreground">
            Noch keine Übersetzungen. Wähle oben einen Trend und leg los.
          </Card>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2">
            {recent.map((t) => (
              <Link key={t.id} href={`/dashboard/translate/${t.id}`}>
                <Card className="p-4 card-hover">
                  <div className="flex items-center justify-between gap-2">
                    <p className="min-w-0 truncate text-sm font-medium text-foreground">{t.trend.title}</p>
                    <span className="shrink-0 text-xs text-cyan">{t.brandFitScore}/100</span>
                  </div>
                  <div className="mt-2 flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">{t.nicheName}</span>
                    <RiskBadge level={t.riskLevel} />
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
