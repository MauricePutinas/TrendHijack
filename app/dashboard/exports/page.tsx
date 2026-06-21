import Link from "next/link";
import { FileText, FileJson, Braces, FileSpreadsheet, CalendarRange, Download, History } from "lucide-react";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { formatDate } from "@/lib/utils";
import { PageHeader } from "@/components/dashboard/page-header";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";
export const metadata = { title: "Export" };

function ExportLink({ href, icon: Icon, label }: { href: string; icon: typeof FileText; label: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      <Button variant="outline" size="sm"><Icon className="size-4" /> {label}</Button>
    </a>
  );
}

export default async function ExportsPage() {
  const user = await getCurrentUser();
  const [translations, campaigns, logs] = await Promise.all([
    prisma.trendTranslation.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      include: { trend: true },
      take: 12,
    }),
    prisma.campaign.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, take: 12 }),
    prisma.exportLog.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" }, take: 10 }),
  ]);

  return (
    <div className="mx-auto max-w-5xl">
      <PageHeader
        title="Export-Center"
        description="Lade Trend-Reports (Markdown/JSON), Content-Ideen (JSON), Kampagnen & Kalender (CSV) herunter – inkl. Agentur-Export."
      >
        <a href="/api/export?kind=calendar&format=csv" target="_blank" rel="noreferrer">
          <Button variant="outline"><Download className="size-4" /> Kalender (CSV)</Button>
        </a>
      </PageHeader>

      <Card className="mb-6">
        <CardHeader className="flex-row items-center gap-2">
          <FileText className="size-5 text-cyan" />
          <CardTitle>Trend-Reports & Ideen</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {translations.length === 0 && <p className="text-sm text-muted-foreground">Noch keine Übersetzungen vorhanden.</p>}
          {translations.map((t) => (
            <div key={t.id} className="flex flex-col gap-2 rounded-xl border border-border bg-navy-200/40 p-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">{t.trend.title}</p>
                <p className="text-xs text-muted-foreground">{t.nicheName} · Fit {t.brandFitScore}/100</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <ExportLink href={`/api/export?kind=translation&id=${t.id}&format=markdown`} icon={FileText} label=".md" />
                <ExportLink href={`/api/export?kind=translation&id=${t.id}&format=json`} icon={FileJson} label=".json" />
                <ExportLink href={`/api/export?kind=translation&id=${t.id}&format=ideas-json`} icon={Braces} label="Ideen" />
                <Link href={`/dashboard/translate/${t.id}`}>
                  <Button variant="ghost" size="sm">Agentur-Export →</Button>
                </Link>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="mb-6">
        <CardHeader className="flex-row items-center gap-2">
          <CalendarRange className="size-5 text-neon-pink" />
          <CardTitle>Kampagnen (CSV)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {campaigns.length === 0 && <p className="text-sm text-muted-foreground">Noch keine Kampagnen.</p>}
          {campaigns.map((c) => (
            <div key={c.id} className="flex items-center justify-between rounded-xl border border-border bg-navy-200/40 p-3">
              <p className="min-w-0 truncate text-sm font-medium text-foreground">{c.title}</p>
              <ExportLink href={`/api/export?kind=campaign&id=${c.id}&format=csv`} icon={FileSpreadsheet} label="CSV" />
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex-row items-center gap-2">
          <History className="size-5 text-muted-foreground" />
          <CardTitle>Letzte Exporte</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {logs.length === 0 && <p className="text-sm text-muted-foreground">Noch keine Exporte protokolliert.</p>}
          {logs.map((l) => (
            <div key={l.id} className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-2 text-foreground/80">
                <Badge variant="muted">{l.type}</Badge>
                <span className="truncate">{l.filename}</span>
              </span>
              <span className="text-xs text-muted-foreground">{formatDate(l.createdAt, true)}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
