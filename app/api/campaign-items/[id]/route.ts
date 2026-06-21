import { prisma } from "@/lib/db";
import { statusValueSchema } from "@/lib/validations";
import { ok, parseBody, handleError } from "@/lib/api";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await parseBody<{ status?: string }>(req);
    const status = body.status ? statusValueSchema.parse(body.status) : undefined;
    const item = await prisma.campaignItem.update({
      where: { id },
      data: { ...(status ? { status } : {}) },
    });
    return ok({ item });
  } catch (error) {
    return handleError(error);
  }
}
