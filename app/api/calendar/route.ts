import { prisma } from "@/lib/db";
import { getCurrentUserId } from "@/lib/auth";
import { calendarItemSchema } from "@/lib/validations";
import { ok, parseBody, handleError } from "@/lib/api";

export async function GET() {
  const userId = await getCurrentUserId();
  const items = await prisma.calendarItem.findMany({
    where: { userId },
    orderBy: { date: "asc" },
  });
  return ok({ items });
}

export async function POST(req: Request) {
  try {
    const body = await parseBody(req);
    const data = calendarItemSchema.parse(body);
    const userId = await getCurrentUserId();
    const item = await prisma.calendarItem.create({
      data: {
        userId,
        title: data.title,
        platform: data.platform ?? "",
        contentType: data.contentType ?? "custom",
        refId: data.refId,
        campaignId: data.campaignId,
        hook: data.hook ?? "",
        caption: data.caption ?? "",
        notes: data.notes ?? "",
        status: data.status ?? "idee",
        date: new Date(data.date),
      },
    });
    return ok({ item });
  } catch (error) {
    return handleError(error);
  }
}
