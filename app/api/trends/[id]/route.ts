import { prisma } from "@/lib/db";
import { ok, fail, handleError } from "@/lib/api";

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const trend = await prisma.trend.findUnique({ where: { id } });
    if (!trend) return fail("Trend nicht gefunden.", 404);
    if (trend.isDemo) return fail("Demo-Trends können hier nicht gelöscht werden (siehe Admin).", 400);
    await prisma.trend.delete({ where: { id } });
    return ok();
  } catch (error) {
    return handleError(error);
  }
}
