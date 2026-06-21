import { prisma } from "@/lib/db";
import { nicheSchema } from "@/lib/validations";
import { stringify } from "@/lib/json";
import { ok, fail, parseBody, handleError } from "@/lib/api";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await parseBody(req);
    const data = nicheSchema.partial().parse(body);

    const niche = await prisma.nicheProfile.update({
      where: { id },
      data: {
        ...(data.name !== undefined ? { name: data.name } : {}),
        ...(data.audience !== undefined ? { audience: data.audience } : {}),
        ...(data.offer !== undefined ? { offer: data.offer } : {}),
        ...(data.tone !== undefined ? { tone: data.tone } : {}),
        ...(data.noGoTopics !== undefined ? { noGoTopics: stringify(data.noGoTopics) } : {}),
        ...(data.platforms !== undefined ? { platforms: stringify(data.platforms) } : {}),
        ...(data.ctaStyle !== undefined ? { ctaStyle: data.ctaStyle } : {}),
        ...(data.isBusiness !== undefined ? { isBusiness: data.isBusiness } : {}),
        ...(data.isLocal !== undefined ? { isLocal: data.isLocal } : {}),
      },
    });
    return ok({ niche });
  } catch (error) {
    return handleError(error);
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.nicheProfile.delete({ where: { id } });
    return ok();
  } catch (error) {
    return handleError(error);
  }
}
