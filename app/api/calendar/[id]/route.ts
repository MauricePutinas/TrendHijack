import { prisma } from "@/lib/db";
import { statusValueSchema } from "@/lib/validations";
import { ok, fail, parseBody, handleError } from "@/lib/api";

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await parseBody<{ status?: string; date?: string; title?: string }>(req);
    const status = body.status ? statusValueSchema.parse(body.status) : undefined;

    let date: Date | undefined;
    if (body.date) {
      date = new Date(body.date);
      if (Number.isNaN(date.getTime())) return fail("Ungültiges Datum.", 422);
    }

    const item = await prisma.calendarItem.update({
      where: { id },
      data: {
        ...(status ? { status } : {}),
        ...(body.title ? { title: body.title } : {}),
        ...(date ? { date } : {}),
      },
    });
    return ok({ item });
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
    await prisma.calendarItem.delete({ where: { id } });
    return ok();
  } catch (error) {
    return handleError(error);
  }
}
