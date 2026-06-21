import { CreditCard, Zap, Info } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { getUsage } from "@/lib/usage";
import { getPlan } from "@/lib/plans";
import { formatDate } from "@/lib/utils";
import { PageHeader } from "@/components/dashboard/page-header";
import { PricingCards } from "@/components/pricing-cards";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";

export const dynamic = "force-dynamic";
export const metadata = { title: "Abo & Nutzung" };

export default async function BillingPage() {
  const user = await getCurrentUser();
  const usage = await getUsage(user.id);
  const plan = getPlan(usage.plan);

  const lemonConfigured = Boolean(process.env.LEMON_SQUEEZY_API_KEY);

  return (
    <div className="mx-auto max-w-6xl">
      <PageHeader title="Abo & Nutzung" description="Verwalte deinen Plan und behalte deine Trend-Übersetzungen im Blick." />

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex-row items-center gap-2">
            <CreditCard className="size-5 text-cyan" />
            <CardTitle>Aktueller Plan</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-3xl font-bold gradient-text">{plan.name}</p>
                <p className="text-sm text-muted-foreground">{plan.tagline} · {plan.priceLabel}{plan.price > 0 ? "/Monat" : ""}</p>
              </div>
              <Badge variant={usage.plan === "free" ? "muted" : "success"}>aktiv</Badge>
            </div>

            {!usage.unlimited ? (
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Trend-Übersetzungen diesen Zeitraum</span>
                  <span className="font-medium text-foreground">{usage.used} / {usage.limit}</span>
                </div>
                <Progress value={usage.percent} />
                <p className="text-xs text-muted-foreground">
                  {Math.max(0, usage.limit - usage.used)} übrig
                  {usage.periodResetAt ? ` · Reset am ${formatDate(usage.periodResetAt)}` : ""}
                </p>
              </div>
            ) : (
              <p className="flex items-center gap-2 text-sm text-success"><Zap className="size-4" /> Unbegrenzte Übersetzungen</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex-row items-center gap-2">
            <Info className="size-5 text-electric" />
            <CardTitle>Lemon Squeezy</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm text-muted-foreground">
            <p>
              Status:{" "}
              <Badge variant={lemonConfigured ? "success" : "warning"}>
                {lemonConfigured ? "konfiguriert" : "Demo-Modus"}
              </Badge>
            </p>
            <p>Checkout läuft über Lemon-Squeezy-Buy-Links (in <code>.env</code> hinterlegen).</p>
            <p>Webhook-Endpunkt:</p>
            <code className="block break-all rounded-lg border border-border bg-navy-300/60 p-2 text-xs text-cyan">
              /api/webhooks/lemon-squeezy
            </code>
          </CardContent>
        </Card>
      </div>

      <div className="mt-10">
        <h2 className="mb-6 text-center text-2xl font-bold tracking-tight">Plan wechseln</h2>
        <PricingCards mode="billing" currentPlan={usage.plan} />
        <p className="mt-6 text-center text-xs text-muted-foreground">
          Hinweis: Im MVP ist die Bezahlung vorbereitet, aber nicht aktiv. Pläne lassen sich im Adminbereich manuell setzen.
        </p>
      </div>
    </div>
  );
}
