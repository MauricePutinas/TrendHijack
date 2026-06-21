import crypto from "node:crypto";
import { prisma } from "@/lib/db";
import { getPlan, type PlanId } from "@/lib/plans";

export const runtime = "nodejs";

// ──────────────────────────────────────────────────────────────
// Lemon-Squeezy-Webhook (vorbereitet).
// Im MVP optional: Ohne LEMON_SQUEEZY_WEBHOOK_SECRET wird die Signatur
// nicht erzwungen (Demo-Modus). In Produktion IMMER Secret setzen!
// ──────────────────────────────────────────────────────────────

function planFromVariant(variantName: string | undefined, price: number | undefined): PlanId {
  const v = (variantName ?? "").toLowerCase();
  if (v.includes("agency") || v.includes("agentur")) return "agency";
  if (v.includes("pro")) return "pro";
  if (v.includes("starter")) return "starter";
  // Fallback ueber Preis (in Cent)
  if (price && price >= 5000) return "agency";
  if (price && price >= 1500) return "pro";
  if (price && price >= 500) return "starter";
  return "free";
}

function mapStatus(status: string | undefined): string {
  switch (status) {
    case "active":
    case "on_trial":
    case "paused":
    case "cancelled":
    case "expired":
      return status;
    default:
      return "active";
  }
}

export async function POST(req: Request) {
  const secret = process.env.LEMON_SQUEEZY_WEBHOOK_SECRET ?? "";
  const raw = await req.text();
  const signature = req.headers.get("x-signature") ?? "";

  // Signatur prüfen (nur wenn Secret gesetzt ist).
  if (secret) {
    try {
      const digest = crypto.createHmac("sha256", secret).update(raw).digest("hex");
      const a = Buffer.from(signature, "utf8");
      const b = Buffer.from(digest, "utf8");
      if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
        return new Response(JSON.stringify({ ok: false, error: "invalid signature" }), {
          status: 401,
          headers: { "Content-Type": "application/json" },
        });
      }
    } catch {
      return new Response(JSON.stringify({ ok: false, error: "signature check failed" }), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      });
    }
  }

  let event: any;
  try {
    event = JSON.parse(raw);
  } catch {
    return new Response(JSON.stringify({ ok: false, error: "invalid json" }), { status: 400 });
  }

  const eventName: string = event?.meta?.event_name ?? "";
  const customData = event?.meta?.custom_data ?? {};
  const attrs = event?.data?.attributes ?? {};

  // Nutzer ermitteln: custom_data.user_id oder E-Mail-Match.
  const userId: string | undefined = customData.user_id;
  const email: string | undefined = attrs.user_email;

  try {
    let targetUserId = userId;
    if (!targetUserId && email) {
      const user = await prisma.user.findUnique({ where: { email } });
      targetUserId = user?.id;
    }

    if (targetUserId && eventName.startsWith("subscription")) {
      const plan = planFromVariant(attrs.variant_name, attrs.first_subscription_item?.price);
      const planDef = getPlan(plan);
      const status = eventName.includes("cancelled")
        ? "cancelled"
        : eventName.includes("expired")
          ? "expired"
          : mapStatus(attrs.status);

      await prisma.subscription.upsert({
        where: { userId: targetUserId },
        create: {
          userId: targetUserId,
          plan,
          status,
          translationsLimit: planDef.translationsLimit,
          lemonSubscriptionId: event?.data?.id ? String(event.data.id) : null,
          lemonCustomerId: attrs.customer_id ? String(attrs.customer_id) : null,
          lemonVariantId: attrs.variant_id ? String(attrs.variant_id) : null,
        },
        update: {
          plan,
          status,
          translationsLimit: planDef.translationsLimit,
          lemonSubscriptionId: event?.data?.id ? String(event.data.id) : undefined,
          lemonCustomerId: attrs.customer_id ? String(attrs.customer_id) : undefined,
          lemonVariantId: attrs.variant_id ? String(attrs.variant_id) : undefined,
        },
      });
    }

    return new Response(JSON.stringify({ ok: true, received: eventName || "unknown" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({ ok: false, error: error instanceof Error ? error.message : "error" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}
