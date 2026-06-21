import { prisma } from "@/lib/db";
import { adminTrendPatchSchema } from "@/lib/validations";
import { stringify } from "@/lib/json";
import { ok, parseBody, handleError } from "@/lib/api";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await parseBody(req);
    // Validierung gegen Enums & Wertebereiche (ohne Defaults -> keine Overwrites).
    const data = adminTrendPatchSchema.parse(body);

    const trend = await prisma.trend.update({
      where: { id },
      data: {
        ...(data.title !== undefined ? { title: data.title } : {}),
        ...(data.description !== undefined ? { description: data.description } : {}),
        ...(data.origin !== undefined ? { origin: data.origin } : {}),
        ...(data.mood !== undefined ? { mood: data.mood } : {}),
        ...(data.riskLevel !== undefined ? { riskLevel: data.riskLevel } : {}),
        ...(data.audience !== undefined ? { audience: data.audience } : {}),
        ...(data.exampleText !== undefined ? { exampleText: data.exampleText } : {}),
        ...(data.popularity !== undefined ? { popularity: data.popularity } : {}),
        ...(data.velocity !== undefined ? { velocity: data.velocity } : {}),
        ...(data.tags !== undefined ? { tags: stringify(data.tags) } : {}),
      },
    });
    return ok({ trend });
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
    await prisma.trend.delete({ where: { id } });
    return ok();
  } catch (error) {
    return handleError(error);
  }
}
