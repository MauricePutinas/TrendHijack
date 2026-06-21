import { prisma } from "@/lib/db";
import { ok, parseBody, handleError } from "@/lib/api";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await parseBody<{ status?: string; title?: string }>(req);
    const campaign = await prisma.campaign.update({
      where: { id },
      data: {
        ...(body.status ? { status: body.status } : {}),
        ...(body.title ? { title: body.title } : {}),
      },
    });
    return ok({ campaign });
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
    await prisma.campaign.delete({ where: { id } });
    return ok();
  } catch (error) {
    return handleError(error);
  }
}
