import { prisma } from "@/lib/db";
import { getCurrentUserId } from "@/lib/auth";
import { createCampaign } from "@/lib/services";
import { ok, fail, handleError } from "@/lib/api";

// Erstellt aus einer bestehenden Übersetzung eine 7-Tage-Kampagne.
export async function POST(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const translation = await prisma.trendTranslation.findUnique({ where: { id } });
    if (!translation) return fail("Übersetzung nicht gefunden.", 404);
    if (!translation.nicheProfileId) return fail("Nischenprofil fehlt für diese Übersetzung.", 400);

    const userId = await getCurrentUserId();
    const campaign = await createCampaign(userId, translation.trendId, translation.nicheProfileId);
    return ok({ campaignId: campaign.id });
  } catch (error) {
    return handleError(error);
  }
}
