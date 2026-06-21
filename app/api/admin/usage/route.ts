import { prisma } from "@/lib/db";
import { ok, fail, parseBody, handleError } from "@/lib/api";

export async function POST(req: Request) {
  try {
    const { userId } = await parseBody<{ userId: string }>(req);
    if (!userId) return fail("userId benötigt.", 422);
    // updateMany wirft nicht, wenn kein Datensatz existiert -> sauberer 404.
    const result = await prisma.subscription.updateMany({
      where: { userId },
      data: { translationsUsed: 0 },
    });
    if (result.count === 0) return fail("Keine Subscription für diesen Nutzer gefunden.", 404);
    return ok();
  } catch (error) {
    return handleError(error);
  }
}
