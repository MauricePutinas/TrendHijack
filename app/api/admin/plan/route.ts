import { prisma } from "@/lib/db";
import { planUpdateSchema } from "@/lib/validations";
import { getPlan } from "@/lib/plans";
import { ok, parseBody, handleError } from "@/lib/api";

export async function POST(req: Request) {
  try {
    const body = await parseBody(req);
    const { userId, plan } = planUpdateSchema.parse(body);
    const planDef = getPlan(plan);

    await prisma.subscription.upsert({
      where: { userId },
      create: {
        userId,
        plan,
        status: "active",
        translationsLimit: planDef.translationsLimit,
      },
      update: {
        plan,
        status: "active",
        translationsLimit: planDef.translationsLimit,
      },
    });
    return ok();
  } catch (error) {
    return handleError(error);
  }
}
