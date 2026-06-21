import { Users, Database, Radio, Server, CheckCircle2, Circle, Library } from "lucide-react";
import { prisma } from "@/lib/db";
import { DEMO_USER_EMAIL } from "@/lib/auth";
import { isUnlimited } from "@/lib/plans";
import { TREND_PROVIDERS } from "@/lib/trends/registry";
import { PageHeader } from "@/components/dashboard/page-header";
import { StatCard } from "@/components/dashboard/stat-card";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AdminUsers, type AdminUser } from "@/components/admin/admin-users";
import { AdminDemoTrends, type AdminTrend } from "@/components/admin/admin-demo-trends";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin" };

export default async function AdminPage() {
  const [users, demoTrends, counts] = await Promise.all([
    prisma.user.findMany({ include: { subscription: true }, orderBy: { createdAt: "asc" } }),
    prisma.trend.findMany({ where: { isDemo: true }, orderBy: { popularity: "desc" } }),
    Promise.all([
      prisma.user.count(),
      prisma.trend.count(),
      prisma.trendTranslation.count(),
      prisma.campaign.count(),
      prisma.contentIdea.count(),
    ]),
  ]);

  const [userCount, trendCount, translationCount, campaignCount, ideaCount] = counts;

  const adminUsers: AdminUser[] = users.map((u) => {
    const limit = u.subscription?.translationsLimit ?? 3;
    return {
      id: u.id,
      name: u.name ?? "—",
      email: u.email,
      role: u.role,
      plan: u.subscription?.plan ?? "free",
      used: u.subscription?.translationsUsed ?? 0,
      limit,
      unlimited: isUnlimited(limit),
      isDemo: u.email === DEMO_USER_EMAIL,
    };
  });

  const adminTrends: AdminTrend[] = demoTrends.map((t) => ({
    id: t.id, title: t.title, origin: t.origin, mood: t.mood, riskLevel: t.riskLevel, popularity: t.popularity,
  }));

  const lemonConfigured = Boolean(process.env.LEMON_SQUEEZY_API_KEY);

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader title="Adminbereich" description="Nutzer, Trendbibliothek und Systemstatus verwalten." />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Nutzer" value={userCount} icon={Users} color="#22d3ee" />
        <StatCard label="Trends" value={trendCount} icon={Radio} color="#3b82f6" />
        <StatCard label="Übersetzungen" value={translationCount} icon={Database} color="#ec4899" />
        <StatCard label="Ideen / Kampagnen" value={`${ideaCount} / ${campaignCount}`} icon={Library} color="#fbbf24" />
      </div>

      {/* Systemstatus */}
      <Card className="mt-6">
        <CardHeader className="flex-row items-center gap-2">
          <Server className="size-5 text-cyan" />
          <CardTitle>Systemstatus</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-2">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Trend-Provider</p>
            <div className="space-y-2">
              {TREND_PROVIDERS.map((p) => (
                <div key={p.id} className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-foreground/85">
                    {p.enabled ? <CheckCircle2 className="size-4 text-success" /> : <Circle className="size-4 text-muted-foreground" />}
                    {p.label}
                  </span>
                  <Badge variant={p.enabled ? "success" : "muted"}>{p.enabled ? "aktiv" : "Platzhalter"}</Badge>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Dienste</p>
            <div className="space-y-2 text-sm">
              <Row label="Datenbank (SQLite)" ok />
              <Row label="Generator-Engine" ok />
              <Row label="Lemon Squeezy" ok={lemonConfigured} okLabel="konfiguriert" offLabel="Demo-Modus" />
              <Row label="Externe Social-APIs" ok={false} okLabel="" offLabel="bewusst deaktiviert" />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Nutzer */}
      <section className="mt-8">
        <div className="mb-4 flex items-center gap-2">
          <Users className="size-5 text-electric" />
          <h2 className="text-lg font-semibold text-foreground">Nutzer & Pläne</h2>
        </div>
        <AdminUsers users={adminUsers} />
      </section>

      {/* Demo-Trends */}
      <section className="mt-8">
        <div className="mb-4 flex items-center gap-2">
          <Library className="size-5 text-neon-pink" />
          <h2 className="text-lg font-semibold text-foreground">Demo-Trendbibliothek</h2>
        </div>
        <AdminDemoTrends trends={adminTrends} />
      </section>
    </div>
  );
}

function Row({ label, ok, okLabel = "OK", offLabel = "Aus" }: { label: string; ok: boolean; okLabel?: string; offLabel?: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="flex items-center gap-2 text-foreground/85">
        {ok ? <CheckCircle2 className="size-4 text-success" /> : <Circle className="size-4 text-muted-foreground" />}
        {label}
      </span>
      <Badge variant={ok ? "success" : "muted"}>{ok ? okLabel : offLabel}</Badge>
    </div>
  );
}
