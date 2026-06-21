import Link from "next/link";
import { CalendarRange, Calendar } from "lucide-react";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { formatDate } from "@/lib/utils";
import { PageHeader } from "@/components/dashboard/page-header";
import { CampaignCreate } from "@/components/campaigns/campaign-create";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { StatusBadge } from "@/components/status-badge";
import { PlatformChip } from "@/components/platform-icon";

export const dynamic = "force-dynamic";
export const metadata = { title: "Kampagnen" };

export default async function CampaignsPage() {
  const user = await getCurrentUser();
  const [campaigns, trends, niches] = await Promise.all([
    prisma.campaign.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      include: { items: { orderBy: { day: "asc" } } },
    }),
    prisma.trend.findMany({ orderBy: [{ isDemo: "asc" }, { popularity: "desc" }] }),
    prisma.nicheProfile.findMany({ where: { userId: user.id }, orderBy: { createdAt: "asc" } }),
  ]);

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader
        title="Trend-Kampagnen"
        description="Aus einem Trend entsteht eine komplette 7-Tage-Kampagne – von Teaser bis Angebot."
      />

      <Card className="mb-8">
        <CardHeader className="flex-row items-center gap-2">
          <CalendarRange className="size-5 text-neon-pink" />
          <CardTitle>Neue Kampagne</CardTitle>
        </CardHeader>
        <CardContent>
          <CampaignCreate
            trends={trends.map((t) => ({ id: t.id, label: t.title }))}
            niches={niches.map((n) => ({ id: n.id, label: n.name }))}
          />
        </CardContent>
      </Card>

      <h2 className="mb-4 text-lg font-semibold text-foreground">Deine Kampagnen ({campaigns.length})</h2>
      {campaigns.length === 0 ? (
        <Card className="p-8 text-center text-sm text-muted-foreground">Noch keine Kampagnen erstellt.</Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {campaigns.map((c) => {
            const platforms = Array.from(new Set(c.items.map((i) => i.platform))).slice(0, 5);
            return (
              <Link key={c.id} href={`/dashboard/campaigns/${c.id}`}>
                <Card className="p-5 card-hover">
                  <div className="mb-2 flex items-start justify-between gap-2">
                    <p className="min-w-0 font-semibold text-foreground line-clamp-2">{c.title}</p>
                    <StatusBadge status={c.status} />
                  </div>
                  <p className="mb-3 text-xs text-muted-foreground">{c.nicheName} · {formatDate(c.createdAt)}</p>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {platforms.map((p) => <PlatformChip key={p} platform={p} />)}
                  </div>
                  <div className="mt-3 flex items-center gap-1.5 border-t border-border pt-3 text-xs text-muted-foreground">
                    <Calendar className="size-3.5" /> {c.items.length} Tage geplant
                  </div>
                </Card>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
