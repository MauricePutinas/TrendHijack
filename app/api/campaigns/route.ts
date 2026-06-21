import { getCurrentUserId } from "@/lib/auth";
import { campaignSchema } from "@/lib/validations";
import { createCampaign } from "@/lib/services";
import { ok, parseBody, handleError } from "@/lib/api";

export async function POST(req: Request) {
  try {
    const body = await parseBody(req);
    const { trendId, nicheProfileId, title } = campaignSchema.parse(body);
    const userId = await getCurrentUserId();
    const campaign = await createCampaign(userId, trendId, nicheProfileId, title);
    return ok({ campaignId: campaign.id });
  } catch (error) {
    return handleError(error);
  }
}
