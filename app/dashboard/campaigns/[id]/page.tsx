import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Download, Target } from "lucide-react";
import { prisma } from "@/lib/db";
import { CAMPAIGN_DAYS } from "@/lib/constants";
import { PageHeader } from "@/components/dashboard/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { StatusBadge } from "@/components/status-badge";
import { PlatformChip } from "@/components/platform-icon";
import { CopyButton } from "@/components/copy-button";
import { StatusSelect } from "@/components/status-select";
import { DeleteButton } from "@/components/delete-button";
import { CampaignToCalendar } from "@/components/campaigns/campaign-to-calendar";

export const dynamic = "force-dynamic";

export default async function CampaignDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const campaign = await prisma.campaign.findUnique({
    where: { id },
    include: { items: { orderBy: { day: "asc" } }, trend: true },
  });
  if (!campaign) notFound();

  return (
    <div className="mx-auto max-w-5xl">
      <Link href="/dashboard/campaigns">
        <Button variant="ghost" size="sm" className="mb-4"><ArrowLeft className="size-4" /> Alle Kampagnen</Button>
      </Link>

      <PageHeader title={campaign.title} description={campaign.goal}>
        <CampaignToCalendar
          items={campaign.items.map((i) => ({
            day: i.day, title: `${i.type}: ${campaign.nicheName}`, platform: i.platform, hook: i.hook, caption: i.caption,
          }))}
        />
        <a href={`/api/export?kind=campaign&id=${campaign.id}&format=csv`} target="_blank" rel="noreferrer">
          <Button variant="outline" size="sm"><Download className="size-4" /> CSV</Button>
        </a>
        <DeleteButton endpoint={`/api/campaigns/${campaign.id}`} redirectTo="/dashboard/campaigns" label="Löschen" confirmText="Kampagne löschen?" />
      </PageHeader>

      <div className="mb-6 flex flex-wrap items-center gap-3">
        <StatusBadge status={campaign.status} />
        <Badge variant="muted">{campaign.nicheName}</Badge>
        {campaign.trend && (
          <Link href={`/dashboard/trends/${campaign.trend.id}`} className="text-sm text-cyan hover:underline">
            Trend: {campaign.trend.title}
          </Link>
        )}
      </div>

      <div className="relative space-y-4 border-l border-border pl-6">
        {campaign.items.map((item) => {
          const meta = CAMPAIGN_DAYS.find((d) => d.day === item.day);
          return (
            <div key={item.id} className="relative">
              <span className="absolute -left-[31px] top-4 flex size-6 items-center justify-center rounded-full border border-cyan/40 bg-navy-200 text-xs font-bold text-cyan">
                {item.day}
              </span>
              <Card className="p-5">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Badge variant="default"><Target className="size-3" /> Tag {item.day}</Badge>
                    <span className="text-sm font-medium text-foreground">{meta?.label ?? item.type}</span>
                    <PlatformChip platform={item.platform} />
                  </div>
                  <StatusSelect id={item.id} status={item.status} endpoint="/api/campaign-items" />
                </div>

                <div className="space-y-3">
                  <Row label="Hook" value={item.hook} />
                  <div>
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Content</p>
                      <CopyButton text={item.content} />
                    </div>
                    <pre className="mt-1.5 whitespace-pre-wrap rounded-xl border border-border bg-navy-300/50 p-3 text-sm text-foreground/85">{item.content}</pre>
                  </div>
                  <Row label="Caption" value={item.caption} />
                  <Row label="CTA" value={item.cta} />
                </div>
              </Card>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
        <CopyButton text={value} />
      </div>
      <p className="mt-1.5 rounded-xl border border-border bg-navy-300/40 p-3 text-sm text-foreground/85">{value}</p>
    </div>
  );
}
