// Vereinfachte "Auth" fuer das MVP: ein fester Demo-Nutzer.
// (Kein echtes Login – im MVP bewusst weggelassen. Spaeter z.B. NextAuth.)

import { prisma } from "./db";
import { PLANS } from "./plans";

export const DEMO_USER_EMAIL = "demo@trendhijack.app";

/** Holt den Demo-Nutzer und legt ihn (inkl. Subscription) bei Bedarf an. */
export async function getCurrentUser() {
  let user = await prisma.user.findUnique({
    where: { email: DEMO_USER_EMAIL },
    include: { subscription: true },
  });

  if (!user) {
    user = await prisma.user.create({
      data: {
        email: DEMO_USER_EMAIL,
        name: "Demo Creator",
        role: "admin",
        subscription: {
          create: {
            plan: "free",
            status: "active",
            translationsUsed: 0,
            translationsLimit: PLANS.free.translationsLimit,
          },
        },
      },
      include: { subscription: true },
    });
  } else if (!user.subscription) {
    await prisma.subscription.create({
      data: {
        userId: user.id,
        plan: "free",
        translationsLimit: PLANS.free.translationsLimit,
      },
    });
    user = await prisma.user.findUnique({
      where: { id: user.id },
      include: { subscription: true },
    });
  }

  return user!;
}

export async function getCurrentUserId(): Promise<string> {
  const user = await getCurrentUser();
  return user.id;
}
