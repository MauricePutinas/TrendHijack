// Usage-Tracking & Limits fuer Trend-Übersetzungen.
import { prisma } from "./db";
import { getPlan, isUnlimited } from "./plans";

export interface UsageInfo {
  plan: string;
  planName: string;
  used: number;
  limit: number;
  remaining: number;
  unlimited: boolean;
  percent: number;
  periodResetAt: Date | null;
}

const PERIOD_DAYS = 30;

/** Monatliches Reset, falls die Periode abgelaufen ist. */
async function ensurePeriod(userId: string) {
  const sub = await prisma.subscription.findUnique({ where: { userId } });
  if (!sub) return null;
  const now = new Date();
  if (sub.periodResetAt && sub.periodResetAt <= now) {
    const next = new Date(now);
    next.setDate(next.getDate() + PERIOD_DAYS);
    return prisma.subscription.update({
      where: { userId },
      data: { translationsUsed: 0, periodResetAt: next },
    });
  }
  if (!sub.periodResetAt) {
    const next = new Date(now);
    next.setDate(next.getDate() + PERIOD_DAYS);
    return prisma.subscription.update({
      where: { userId },
      data: { periodResetAt: next },
    });
  }
  return sub;
}

export async function getUsage(userId: string): Promise<UsageInfo> {
  const sub = (await ensurePeriod(userId)) ?? (await prisma.subscription.findUnique({ where: { userId } }));
  const planId = sub?.plan ?? "free";
  const plan = getPlan(planId);
  const limit = sub?.translationsLimit ?? plan.translationsLimit;
  const used = sub?.translationsUsed ?? 0;
  const unlimited = isUnlimited(limit);
  const remaining = unlimited ? Infinity : Math.max(0, limit - used);
  const percent = unlimited ? 0 : Math.min(100, Math.round((used / Math.max(1, limit)) * 100));
  return {
    plan: planId,
    planName: plan.name,
    used,
    limit,
    remaining,
    unlimited,
    percent,
    periodResetAt: sub?.periodResetAt ?? null,
  };
}

export async function canTranslate(userId: string): Promise<boolean> {
  const usage = await getUsage(userId);
  return usage.unlimited || usage.remaining > 0;
}

/** Zaehler erhoehen (nach erfolgreicher Übersetzung). */
export async function incrementUsage(userId: string): Promise<void> {
  await prisma.subscription.update({
    where: { userId },
    data: { translationsUsed: { increment: 1 } },
  });
}

/**
 * Atomar eine Übersetzung "reservieren" (Limit-sicher gegen Race Conditions).
 * Erhoeht den Zaehler nur, wenn das Limit noch nicht erreicht ist.
 * Gibt false zurueck, wenn das Limit erreicht ist.
 */
export async function reserveTranslation(userId: string): Promise<boolean> {
  await ensurePeriod(userId);
  const sub = await prisma.subscription.findUnique({ where: { userId } });
  if (!sub) return false;

  if (isUnlimited(sub.translationsLimit)) {
    await prisma.subscription.update({
      where: { userId },
      data: { translationsUsed: { increment: 1 } },
    });
    return true;
  }

  // Atomar: nur erhoehen, wenn used < limit. updateMany wertet die Bedingung
  // gegen den aktuellen Zeilenwert aus -> keine Check-then-act-Luecke.
  const result = await prisma.subscription.updateMany({
    where: { userId, translationsUsed: { lt: sub.translationsLimit } },
    data: { translationsUsed: { increment: 1 } },
  });
  return result.count > 0;
}

/** Reservierung zuruecknehmen (z. B. wenn die Übersetzung fehlschlaegt). */
export async function releaseTranslation(userId: string): Promise<void> {
  await prisma.subscription.updateMany({
    where: { userId, translationsUsed: { gt: 0 } },
    data: { translationsUsed: { decrement: 1 } },
  });
}
