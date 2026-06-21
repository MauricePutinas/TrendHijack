import { prisma } from "@/lib/db";
import { DEMO_USER_EMAIL } from "@/lib/auth";
import { ok, fail, handleError } from "@/lib/api";

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const user = await prisma.user.findUnique({ where: { id } });
    if (!user) return fail("Nutzer nicht gefunden.", 404);
    if (user.email === DEMO_USER_EMAIL) return fail("Der Demo-Nutzer kann nicht gelöscht werden.", 400);
    await prisma.user.delete({ where: { id } });
    return ok();
  } catch (error) {
    return handleError(error);
  }
}
