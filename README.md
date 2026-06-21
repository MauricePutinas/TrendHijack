<div align="center">

# 📡 TrendHijack Radar

### Verwandle Social-Media-Trends in verwertbare Content-Ideen für deine Nische.

Trends sehen alle. Aber kaum jemand weiß, wie er sie für die **eigene Nische** nutzt.
**TrendHijack Radar** übersetzt jeden Trend in fertige Hooks, Skripte, Captions, Hashtags,
Plattform-Versionen und komplette 7-Tage-Kampagnen – maßgeschneidert.

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-149eca?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwindcss)
![Prisma](https://img.shields.io/badge/Prisma-6-2d3748?logo=prisma)
![SQLite](https://img.shields.io/badge/SQLite-local-003b57?logo=sqlite)
![License](https://img.shields.io/badge/license-MIT-22d3ee)

**TikTok · Instagram Reels · LinkedIn · X/Twitter · YouTube Shorts · Snapchat**

<br/>

![TrendHijack Radar – Walkthrough](.github/assets/demo.gif)

</div>

---

## 🎯 Das Problem

Ein Format geht viral – und tausende Creator springen drauf. Generisch, austauschbar,
ohne Bezug zur eigenen Nische. Die eigentliche Arbeit liegt in der **Übersetzung**: einen
Trend auf das eigene Thema, die Zielgruppe und das Angebot zu übertragen. Genau hier
scheitern die meisten.

**TrendHijack Radar löst das in 3 Schritten:**

| 1️⃣ Trend rein | 2️⃣ Nische wählen | 3️⃣ Content raus |
| :-- | :-- | :-- |
| Manuell eintragen oder aus der Demo-Trendbibliothek wählen. | Zielgruppe, Angebot, Tonalität, No-Gos, Plattformen. | 20 Ideen, alle Plattform-Versionen, Risk- & Brand-Fit-Check und eine 7-Tage-Kampagne. |

> Die gesamte Engine ist **regelbasiert und deterministisch** – keine externen APIs, keine
> automatischen Posts, keine versteckten Kosten. Nachvollziehbar und offline lauffähig.

---

## ✨ Features

### 🧭 Trend-Radar & Eingabe
- **Trend-Radar-Board** – Trends visuell nach Reichweite (Nähe zum Zentrum) und Risiko (Farbe)
- **Manuelle Trend-Eingabe** – Name, Beschreibung, Ursprung, Beispieltext, Stimmung, Risiko, Zielgruppe, Nische
- **Demo-Trendbibliothek** – 10 bewährte Formate (POV, „3 Dinge…", Hot Take, Mythos vs. Realität, Before/After, Tool der Woche, Red/Green Flag, Storytime, Mini Case Study, „Ich habe X getestet…")

### 🪄 Trend-Übersetzer (Herzstück)
Aus **Trend + Nische** generiert die App auf Knopfdruck:
- **20 Content-Ideen** mit Plattform-Empfehlung, Aufwand & Viral-Potenzial
- **Hook · Kurzbeschreibung · Caption · Hashtags** pro Idee
- **Plattform-Versionen**: Short-Video-Skript, LinkedIn-Post, X/Twitter-Thread, Instagram-Story, Snapchat-Spotlight, YouTube-Short
- **Copy-Button** für jeden einzelnen Text

### 🛡️ Risk & Brand-Fit-Check
- **Markenfit-Score 0–100** (Stimmung, Plattform, Zielgruppe, Themen-Relevanz, Sicherheit)
- **Regelbasierter Risiko-Check**: zu kontrovers? zu privat? unseriös? B2B-tauglich? lokal-tauglich?
- **Warnhinweise** + **sichere Alternative** für jeden Trend

### 📅 Kampagnen & Kalender
- **7-Tage-Kampagnen-Generator** – Teaser → Meinung → Reel → Story → LinkedIn-Post → Case Study → CTA/Angebot
- Pro Tag: Plattform, Hook, Content, Caption, CTA & Status
- **Content-Kalender** als Status-Board (Idee → Entwurf → Geplant → Veröffentlicht)
- Kampagnen direkt **in den Kalender übernehmen**

### 🎯 Nischen-Profile
Speichere mehrere Profile (KI-Automatisierung, Webdesign, Fitness, Handwerk, Immobilien, Coaching, Beauty, Restaurant … oder eigene) mit Zielgruppe, Angebot, Tonalität, No-Go-Themen, bevorzugten Plattformen und CTA-Stil. Jede Übersetzung wird darauf zugeschnitten.

### 📤 Export
- **Trend-Report** als Markdown · **Content-Ideen** als JSON · **Kampagnen/Kalender** als CSV
- **Agentur-Export**: strukturierter Report mit Kunde, Nische, Trend, Empfehlung, Risiken & Content-Vorschlägen
- Export-Center mit Verlauf

### 💳 Monetarisierung (Lemon Squeezy – vorbereitet)
- Pläne: **Free** · **Starter** (9 €) · **Pro** (19 €) · **Agency** (59 €)
- Usage-Limits pro Plan, monatliches Reset, Pricing-Cards, Checkout-Links
- Signaturgeprüfter Webhook unter `/api/webhooks/lemon-squeezy`

### 🛠️ Adminbereich
Nutzerliste, Pläne manuell setzen, Nutzung zurücksetzen, Demo-Trends anlegen/löschen, Systemstatus (Provider, Dienste).

---

## 📸 Screenshots

### Landingpage & Dashboard

| Landingpage | Dashboard mit Trend-Radar |
| :--: | :--: |
| ![Landingpage](.github/assets/01-landing.png) | ![Dashboard](.github/assets/02-dashboard.png) |

### 🪄 Trend-Übersetzer — aus **einem** Trend werden 20 Ideen + alle Plattform-Versionen

![Trend-Übersetzer](.github/assets/03-translator.png)

### 📅 7-Tage-Kampagne (Teaser → CTA)

![7-Tage-Kampagne](.github/assets/04-campaign.png)

### Content-Kalender · Trends & Radar · Abo & Nutzung

| Content-Kalender | Trends & Radar | Abo & Nutzung |
| :--: | :--: | :--: |
| ![Kalender](.github/assets/06-calendar.png) | ![Trends](.github/assets/05-trends-radar.png) | ![Billing](.github/assets/07-billing.png) |

---

## 🧱 Tech-Stack

| Bereich | Technologie |
| --- | --- |
| Framework | **Next.js 15** (App Router) + **React 19** |
| Sprache | **TypeScript** |
| Styling | **Tailwind CSS** – dunkles Premium-Radar-Theme (Dark Navy · Cyan · Electric Blue · Neon Pink) |
| Datenbank | **Prisma ORM** + **SQLite** (lokal) |
| Validierung | **Zod** (alle API-Routen) |
| Icons | lucide-react |
| Zahlung | **Lemon Squeezy** (vorbereitet) |

---

## 🚀 Quickstart

```bash
# 1. Abhängigkeiten installieren (führt prisma generate aus)
npm install

# 2. Umgebungsvariablen anlegen
cp .env.example .env

# 3. Datenbank + Demo-Daten
npm run setup            # = prisma db push + seed

# 4. App starten
npm run dev              # http://localhost:3000
```

**Demo-Daten:** 3 Nutzer · 5 Nischenprofile · 10 Demo-Trends · 3 Kampagnen · 60 Content-Ideen.

> ℹ️ Im MVP gibt es bewusst **kein echtes Login** – die App arbeitet mit einem festen
> Demo-Nutzer, der bei Bedarf automatisch angelegt wird.

---

## 📁 Projektstruktur

```
app/
  page.tsx                     # Landingpage
  dashboard/                   # Übersicht, Trends, Übersetzer, Kampagnen,
                               # Kalender, Nischen, Export, Billing, Admin
  api/                         # Route-Handler (trends, translate, campaigns,
                               # calendar, niches, export, admin, webhooks)
  datenschutz / impressum      # Rechtliche Platzhalterseiten
components/                    # UI-Primitives + Feature-Komponenten
lib/
  generators/                  # ❤️ Generatorlogik (s. u.)
  trends/providers/            # Provider-Struktur für spätere echte Trendquellen
  export/                      # Markdown-, CSV-, JSON-Export
  plans.ts · usage.ts          # Pläne & Usage-Limits (Lemon Squeezy)
prisma/
  schema.prisma                # 10 Modelle
  seed.ts                      # Demo-Daten
```

### Generatorlogik (`lib/generators/`)
| Datei | Aufgabe |
| --- | --- |
| `trendTranslator.ts` | Orchestriert den gesamten Übersetzungs-Prozess |
| `contentIdeaGenerator.ts` | Erzeugt 20 Content-Ideen (10 Formate × Plattformen) |
| `campaignGenerator.ts` | Baut die 7-Tage-Kampagne (Teaser → CTA) |
| `riskChecker.ts` | Regelbasierter Risiko- & Seriositäts-Check |
| `brandFitScorer.ts` | Markenfit-Score 0–100 |
| `platformContentAdapter.ts` | Adaptiert Content je Plattform (Hook, Skript, Caption …) |

---

## 🔌 Spätere Trend-APIs anbinden

Die App ist auf echte Trendquellen vorbereitet – **ohne** im MVP externe APIs aufzurufen.

```
lib/trends/providers/
  manualProvider.ts                 ✅ aktiv (manuelle Eingabe)
  demoProvider.ts                   ✅ aktiv (Demo-Bibliothek)
  tiktokProvider.placeholder.ts     ⏳ Platzhalter
  instagramProvider.placeholder.ts  ⏳ Platzhalter
  xProvider.placeholder.ts          ⏳ Platzhalter
  linkedinProvider.placeholder.ts   ⏳ Platzhalter
```

So bindest du eine echte Quelle an: im Platzhalter `enabled: true` setzen, `fetchTrends()`
implementieren und die API-Antwort auf `RawTrend[]` mappen, dann den API-Key als
Umgebungsvariable ergänzen. **Rate-Limits, Caching und Plattformregeln beachten.**

---

## 💳 Lemon Squeezy aktivieren

1. Produkte/Varianten in Lemon Squeezy anlegen (Starter 9 € / Pro 19 € / Agency 59 €).
2. Werte in `.env` eintragen:
   ```env
   LEMON_SQUEEZY_API_KEY="..."
   LEMON_SQUEEZY_WEBHOOK_SECRET="..."
   LEMON_SQUEEZY_STORE_ID="..."
   NEXT_PUBLIC_LEMON_SQUEEZY_STARTER_CHECKOUT_URL="https://...checkout..."
   NEXT_PUBLIC_LEMON_SQUEEZY_PRO_CHECKOUT_URL="https://...checkout..."
   NEXT_PUBLIC_LEMON_SQUEEZY_AGENCY_CHECKOUT_URL="https://...checkout..."
   ```
3. Webhook in Lemon Squeezy auf `https://DEINE-DOMAIN/api/webhooks/lemon-squeezy` zeigen lassen.
   Der Endpunkt verifiziert die Signatur und aktualisiert Plan & Status automatisch.

---

## 📦 NPM-Skripte

| Skript | Beschreibung |
| --- | --- |
| `npm run dev` | Entwicklungsserver |
| `npm run build` | Production-Build (inkl. `prisma generate`) |
| `npm run start` | Production-Server |
| `npm run typecheck` | TypeScript prüfen |
| `npm run setup` | DB pushen + seeden |
| `npm run db:push` / `db:seed` / `db:reset` | Datenbank-Befehle |

---

## ☁️ Deployment

1. **Datenbank:** SQLite eignet sich für lokal/Single-Instance. Für Produktion empfiehlt sich
   PostgreSQL – in `prisma/schema.prisma` den `provider` auf `postgresql` ändern und
   `DATABASE_URL` setzen.
2. **Hosting:** z. B. Vercel, Railway oder eigener Node-Server (Build: `npm run build`,
   Start: `npm run start`). Umgebungsvariablen aus `.env.example` hinterlegen.
3. **Migrationen:** in Produktion `prisma migrate deploy` statt `db push`.

---

## 🛡️ Sicherheit & Datenschutz

- Keine API-Keys im Code – ausschließlich über `.env` (`.env.example` als Vorlage)
- Eingabevalidierung mit **Zod** in allen API-Routen, atomare Usage-Limits
- **Keine** echten externen Social-Media-APIs · **keine** automatischen Posts
- Webhook mit **HMAC-Signaturprüfung**
- Datenschutz- & Impressum-Platzhalter enthalten
- Nutzer müssen die Regeln der jeweiligen Plattform selbst beachten

---

## 📋 Lizenz

MIT. Demo-/MVP-Projekt – die generierten Inhalte sind Vorschläge. Für die Veröffentlichung
und die Einhaltung der Plattform-Richtlinien bist du selbst verantwortlich.

<div align="center">

**Made with 📡 by TrendHijack Radar**

</div>
