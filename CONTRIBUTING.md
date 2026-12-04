# Contributing to Maat Journeys

Thank you for helping travelers explore Egypt transparently! All data lives in JSON files under `content/` and `src/locales/`, validated automatically when you open a pull request.

## 1. Add a New Governorate Route
Create a JSON file in `content/routes/<from>-<to>.json` (for example, `content/routes/aswan-abu-simbel.json`). Match the schema in `src/content.config.ts` (`slug`, `from`, `to`, `summary`, `distanceKm`, `durationHours`, `pricing`, `coordinates`, `highlights`, `providerIds`).

## 2. Add a Temple or Archaeological Site
Create a JSON file in `content/sites/<slug>.json` with localized `name`, `governorate`, `era`, `summary`, `history`, `hours`, `ticketPrice`, `dressCode`, `bestTime`, and `lat`/`lng`.

## 3. Add a Verified Local Provider
Create `content/providers/<id>.json`. **Important:** Provider WhatsApp and phone numbers are public in this repository — only submit numbers with the provider's explicit consent.

## 4. Improve Translations
- UI strings live in `src/locales/<lang>.json`.
- Content entries accept optional keys for all 10 supported locales (`en`, `ar`, `fr`, `de`, `es`, `it`, `ru`, `zh`, `ja`, `pt`) and fall back gracefully to `en`.

## 5. Validate Before Opening a PR
```bash
npm run check && npm run build
```

