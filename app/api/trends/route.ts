import { prisma } from "@/lib/db";
import { getCurrentUserId } from "@/lib/auth";
import { trendSchema } from "@/lib/validations";
import { stringify } from "@/lib/json";
import { ok, fail, parseBody, handleError } from "@/lib/api";
import { slugify } from "@/lib/utils";

export async function GET() {
  const trends = await prisma.trend.findMany({ orderBy: { createdAt: "desc" } });
  return ok({ trends });
}

export async function POST(req: Request) {
  try {
    const body = await parseBody(req);
    const data = trendSchema.parse(body);
    const userId = await getCurrentUserId();

    // Pseudo-Metriken fuer das Radar aus den Eingaben ableiten.
    const popularity =
      data.mood === "kontrovers" || data.mood === "provokant" ? 72 : data.mood === "lustig" ? 66 : 55;
    const velocity = data.riskLevel === "hoch" ? 70 : data.riskLevel === "mittel" ? 55 : 42;

    const trend = await prisma.trend.create({
      data: {
        userId,
        title: data.title,
        description: data.description,
        origin: data.origin,
        exampleText: data.exampleText ?? "",
        mood: data.mood,
        riskLevel: data.riskLevel,
        audience: data.audience ?? "",
        niche: data.niche ?? "",
        source: "manual",
        isDemo: false,
        tags: stringify([slugify(data.title)]),
        popularity,
        velocity,
      },
    });
    return ok({ trend });
  } catch (error) {
    return handleError(error);
  }
}
