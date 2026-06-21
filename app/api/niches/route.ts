import { prisma } from "@/lib/db";
import { getCurrentUserId } from "@/lib/auth";
import { nicheSchema } from "@/lib/validations";
import { stringify } from "@/lib/json";
import { slugify } from "@/lib/utils";
import { ok, parseBody, handleError } from "@/lib/api";

export async function GET() {
  const userId = await getCurrentUserId();
  const niches = await prisma.nicheProfile.findMany({
    where: { userId },
    orderBy: { createdAt: "asc" },
  });
  return ok({ niches });
}

export async function POST(req: Request) {
  try {
    const body = await parseBody(req);
    const data = nicheSchema.parse(body);
    const userId = await getCurrentUserId();

    // eindeutigen Slug pro Nutzer sicherstellen
    let slug = slugify(data.name);
    const existing = await prisma.nicheProfile.findFirst({ where: { userId, slug } });
    if (existing) slug = `${slug}-${Date.now().toString(36).slice(-4)}`;

    const niche = await prisma.nicheProfile.create({
      data: {
        userId,
        name: data.name,
        slug,
        audience: data.audience,
        offer: data.offer ?? "",
        tone: data.tone ?? "",
        noGoTopics: stringify(data.noGoTopics ?? []),
        platforms: stringify(data.platforms ?? []),
        ctaStyle: data.ctaStyle ?? "",
        isBusiness: data.isBusiness ?? false,
        isLocal: data.isLocal ?? false,
      },
    });
    return ok({ niche });
  } catch (error) {
    return handleError(error);
  }
}
