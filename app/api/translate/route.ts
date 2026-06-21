import { getCurrentUserId } from "@/lib/auth";
import { translateSchema } from "@/lib/validations";
import { reserveTranslation, releaseTranslation } from "@/lib/usage";
import { createTranslation } from "@/lib/services";
import { ok, fail, parseBody, handleError } from "@/lib/api";

export async function POST(req: Request) {
  try {
    const body = await parseBody(req);
    const { trendId, nicheProfileId } = translateSchema.parse(body);
    const userId = await getCurrentUserId();

    // Usage-Limit atomar reservieren (verhindert Race Conditions / Limit-Umgehung).
    const reserved = await reserveTranslation(userId);
    if (!reserved) {
      return fail("Limit erreicht. Bitte Plan upgraden, um weitere Trends zu übersetzen.", 402);
    }

    try {
      const { translation } = await createTranslation(userId, trendId, nicheProfileId);
      return ok({ translationId: translation.id });
    } catch (innerError) {
      // Bei Fehler die Reservierung zuruecknehmen, damit der Zaehler konsistent bleibt.
      await releaseTranslation(userId);
      throw innerError;
    }
  } catch (error) {
    return handleError(error);
  }
}
