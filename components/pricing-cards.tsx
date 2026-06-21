import Link from "next/link";
import { Check, Sparkles } from "lucide-react";
import { PLAN_LIST, getCheckoutUrl, type Plan } from "@/lib/plans";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface PricingCardsProps {
  currentPlan?: string;
  mode?: "landing" | "billing";
}

function ctaFor(plan: Plan, mode: "landing" | "billing", currentPlan?: string) {
  const isCurrent = currentPlan === plan.id;
  if (isCurrent) {
    return { label: "Aktueller Plan", href: null as string | null, disabled: true };
  }
  if (plan.id === "free") {
    return { label: mode === "landing" ? "Kostenlos testen" : "Free aktivieren", href: "/dashboard", disabled: false };
  }
  const url = getCheckoutUrl(plan);
  return {
    label: plan.cta,
    href: url ?? "/dashboard/billing",
    disabled: false,
    placeholder: !url,
  };
}

export function PricingCards({ currentPlan, mode = "landing" }: PricingCardsProps) {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
      {PLAN_LIST.map((plan) => {
        const cta = ctaFor(plan, mode, currentPlan);
        const isCurrent = currentPlan === plan.id;
        return (
          <Card
            key={plan.id}
            className={cn(
              "relative flex flex-col p-6",
              plan.highlight && "border-cyan/50 shadow-glow",
              isCurrent && "border-success/50"
            )}
          >
            {plan.highlight && (
              <Badge variant="default" className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Sparkles className="size-3" /> Beliebt
              </Badge>
            )}
            <div className="mb-4">
              <h3 className="text-lg font-bold text-foreground">{plan.name}</h3>
              <p className="text-xs text-muted-foreground">{plan.tagline}</p>
            </div>
            <div className="mb-5 flex items-baseline gap-1">
              <span className="text-3xl font-bold gradient-text">{plan.priceLabel}</span>
              {plan.price > 0 && <span className="text-sm text-muted-foreground">/Monat</span>}
            </div>
            <ul className="mb-6 flex-1 space-y-2.5">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm text-foreground/80">
                  <Check className="mt-0.5 size-4 shrink-0 text-cyan" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            {cta.href ? (
              <Link
                href={cta.href}
                className={cn(
                  "inline-flex h-10 items-center justify-center rounded-xl px-4 text-sm font-semibold transition-all",
                  plan.highlight
                    ? "bg-cyan text-primary-foreground btn-glow hover:bg-cyan/90"
                    : "border border-border text-foreground hover:border-cyan/50 hover:bg-card/60"
                )}
              >
                {cta.label}
              </Link>
            ) : (
              <span className="inline-flex h-10 items-center justify-center rounded-xl border border-success/40 bg-success/10 px-4 text-sm font-semibold text-success">
                {cta.label}
              </span>
            )}
            {"placeholder" in cta && cta.placeholder && (
              <p className="mt-2 text-center text-[10px] text-muted-foreground">
                Checkout-Link in <code>.env</code> hinterlegen
              </p>
            )}
          </Card>
        );
      })}
    </div>
  );
}
