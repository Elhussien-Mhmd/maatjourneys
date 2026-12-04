# Maat Journeys (`maatjourneys.com`)

**Honest routes, timeless temples.**  
An open-source, static, multilingual Egypt travel platform built with **Astro**, **Tailwind CSS**, and **Leaflet (OpenStreetMap)** — hosted free on **GitHub Pages** with direct **WhatsApp click-to-chat** booking and offline PWA support.

## Supported Languages (10)
`en` (English) · `ar` (العربية, RTL) · `fr` (Français) · `de` (Deutsch) · `es` (Español) · `it` (Italiano) · `ru` (Русский) · `zh` (中文) · `ja` (日本語) · `pt` (Português)

## Features
- **10-language static routing** (`/<lang>/...`) with automatic browser language detection, `hreflang` tags, and full Arabic RTL support.
- **Governorate-to-governorate routes** with instant browser price calculation (`USD`, `EUR`, `EGP`), vehicle selection, and pre-filled multilingual WhatsApp booking links (`wa.me`).
- **Temples & sacred sites catalog** with opening hours, ticket prices, dress code, history, and OpenStreetMap maps (no API key required).
- **Offline-ready PWA** (`public/sw.js` + `public/manifest.json`) with a localStorage itinerary builder & shareable links, plus an offline Egypt emergency directory.
- **PR-friendly JSON content** in `content/` validated automatically by Astro Content Collections in CI.

## Local Development
```bash
npm install
npm run dev
```

## Build & Check
```bash
npm run check
npm run build
npm run preview
```

## Contributing
See [CONTRIBUTING.md](./CONTRIBUTING.md) to add a new route, temple, tour, provider, or translation.

