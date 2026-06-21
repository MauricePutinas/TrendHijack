// Abo-Pläne & Usage-Limits (Lemon Squeezy vorbereitet).

export type PlanId = "free" | "starter" | "pro" | "agency";

export interface Plan {
  id: PlanId;
  name: string;
  price: number; // EUR / Monat
  priceLabel: string;
  translationsLimit: number; // Trend-Übersetzungen pro Monat (-1 = unbegrenzt)
  tagline: string;
  features: string[];
  highlight?: boolean;
  /** ENV-Variable mit dem Lemon-Squeezy-Checkout-Link. */
  checkoutEnv?: string;
  cta: string;
}

export const PLANS: Record<PlanId, Plan> = {
  free: {
    id: "free",
    name: "Free",
    price: 0,
    priceLabel: "0 €",
    translationsLimit: 3,
    tagline: "Zum Ausprobieren",
    cta: "Aktiv",
    features: [
      "3 Trend-Übersetzungen / Monat",
      "Demo-Trendbibliothek",
      "1 Nischenprofil",
      "Markdown- & JSON-Export",
    ],
  },
  starter: {
    id: "starter",
    name: "Starter",
    price: 9,
    priceLabel: "9 €",
    translationsLimit: 30,
    tagline: "Für Creator & Solo-Selbstständige",
    cta: "Starter wählen",
    checkoutEnv: "NEXT_PUBLIC_LEMON_SQUEEZY_STARTER_CHECKOUT_URL",
    features: [
      "30 Trend-Übersetzungen / Monat",
      "Alle Plattform-Formate",
      "3 Nischenprofile",
      "7-Tage-Kampagnen-Generator",
      "CSV-, Markdown- & JSON-Export",
    ],
  },
  pro: {
    id: "pro",
    name: "Pro",
    price: 19,
    priceLabel: "19 €",
    translationsLimit: 200,
    tagline: "Für aktive Creator & kleine Firmen",
    highlight: true,
    cta: "Pro wählen",
    checkoutEnv: "NEXT_PUBLIC_LEMON_SQUEEZY_PRO_CHECKOUT_URL",
    features: [
      "200 Trend-Übersetzungen / Monat",
      "Unbegrenzte Nischenprofile",
      "Content-Kalender & Planung",
      "Risk- & Brand-Fit-Check",
      "Agentur-Export (Markdown)",
      "Priorisierte Demo-Trends",
    ],
  },
  agency: {
    id: "agency",
    name: "Agency",
    price: 59,
    priceLabel: "59 €",
    translationsLimit: -1,
    tagline: "Für Agenturen & Teams",
    cta: "Agency wählen",
    checkoutEnv: "NEXT_PUBLIC_LEMON_SQUEEZY_AGENCY_CHECKOUT_URL",
    features: [
      "Unbegrenzte Trend-Übersetzungen",
      "Mehrere Kundenprofile (Platzhalter)",
      "White-Label-Agentur-Export",
      "Alle Plattformen & Kampagnen",
      "Vorrangiger Support",
    ],
  },
};

export const PLAN_LIST: Plan[] = [PLANS.free, PLANS.starter, PLANS.pro, PLANS.agency];

export function getPlan(id: string | null | undefined): Plan {
  if (id && id in PLANS) return PLANS[id as PlanId];
  return PLANS.free;
}

/** Limit eines Plans (für Subscription-Defaults). */
export function planLimit(id: string | null | undefined): number {
  return getPlan(id).translationsLimit;
}

export function isUnlimited(limit: number): boolean {
  return limit < 0;
}

export function getCheckoutUrl(plan: Plan): string | null {
  if (!plan.checkoutEnv) return null;
  const url = process.env[plan.checkoutEnv];
  return url && url.length > 0 ? url : null;
}
