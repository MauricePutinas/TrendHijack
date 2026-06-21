import { NextResponse } from "next/server";
import { ZodError } from "zod";

export function ok(data: Record<string, unknown> = {}) {
  return NextResponse.json({ ok: true, ...data });
}

export function fail(message: string, status = 400) {
  return NextResponse.json({ ok: false, error: message }, { status });
}

export async function parseBody<T = Record<string, unknown>>(req: Request): Promise<T> {
  try {
    return (await req.json()) as T;
  } catch {
    return {} as T;
  }
}

/** Einheitliches Error-Handling fuer Route-Handler. */
export function handleError(error: unknown) {
  if (error instanceof ZodError) {
    const first = error.errors[0];
    return fail(first ? `${first.path.join(".")}: ${first.message}` : "Ungültige Eingabe.", 422);
  }
  if (error instanceof Error) {
    return fail(error.message, 400);
  }
  return fail("Unbekannter Fehler.", 500);
}
