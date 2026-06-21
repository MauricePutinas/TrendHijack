// CSV-Export-Helfer.
import type { CalendarExportItem, CampaignExportItem, ReportData } from "./types";

/** Einen Wert CSV-sicher escapen (RFC 4180, Semikolon-Trenner fuer DE/Excel). */
function esc(value: unknown): string {
  const s = String(value ?? "").replace(/\r?\n/g, " ");
  if (/[";]/.test(s)) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export function toCsv(headers: string[], rows: (string | number)[][]): string {
  const head = headers.map(esc).join(";");
  const body = rows.map((r) => r.map(esc).join(";")).join("\n");
  // BOM, damit Excel UTF-8 korrekt erkennt.
  return "﻿" + head + "\n" + body + "\n";
}

export function campaignToCsv(title: string, items: CampaignExportItem[]): string {
  const headers = ["Tag", "Typ", "Plattform", "Hook", "Content", "Caption", "CTA", "Status"];
  const rows = items
    .slice()
    .sort((a, b) => a.day - b.day)
    .map((i) => [i.day, i.type, i.platform, i.hook, i.content, i.caption, i.cta, i.status]);
  return toCsv(headers, rows);
}

export function calendarToCsv(items: CalendarExportItem[]): string {
  const headers = ["Datum", "Titel", "Plattform", "Status", "Hook", "Caption", "Notizen"];
  const rows = items
    .slice()
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((i) => [i.date, i.title, i.platform, i.status, i.hook, i.caption, i.notes]);
  return toCsv(headers, rows);
}

export function ideasToCsv(data: ReportData): string {
  const headers = ["Titel", "Plattform", "Hook", "Format", "Aufwand", "Viral-Potenzial", "Markenfit"];
  const rows = data.ideas.map((i) => [
    i.title, i.platform, i.hook, i.format, i.effort, i.viralPotential, i.brandFitScore,
  ]);
  return toCsv(headers, rows);
}
