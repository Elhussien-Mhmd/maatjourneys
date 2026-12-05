export interface EgyptPlace {
  name: string;
  sublabel: string;
  lat: number;
  lng: number;
  type?: 'site' | 'route' | 'tour' | 'landmark';
  slug?: string;
}

export const POPULAR_EGYPT_PLACES: EgyptPlace[] = [
  { name: 'Cairo International Airport (CAI)', sublabel: 'Cairo · Airport', lat: 30.1219, lng: 31.4056, type: 'landmark' },
  { name: 'Zamalek / Downtown Cairo', sublabel: 'Cairo · City Center', lat: 30.0609, lng: 31.2197, type: 'landmark' },
  { name: 'Grand Egyptian Museum (GEM)', sublabel: 'Giza · Museum', lat: 29.9947, lng: 31.1197, type: 'landmark' },
  { name: 'Giza Pyramids & Great Sphinx', sublabel: 'Giza · Ancient Site', lat: 29.9792, lng: 31.1342, type: 'site', slug: 'giza-pyramids' },
  { name: 'Saqqara Step Pyramid', sublabel: 'Giza · Ancient Site', lat: 29.8713, lng: 31.2165, type: 'landmark' },
  { name: 'Alexandria Corniche & Bibliotheca', sublabel: 'Alexandria · Coast', lat: 31.2089, lng: 29.9092, type: 'landmark' },
  { name: 'Karnak Temple Complex', sublabel: 'Luxor · East Bank', lat: 25.7188, lng: 32.6573, type: 'site', slug: 'karnak-temple' },
  { name: 'Luxor Temple & Corniche', sublabel: 'Luxor · East Bank', lat: 25.6995, lng: 32.6391, type: 'landmark' },
  { name: 'Valley of the Kings', sublabel: 'Luxor · West Bank', lat: 25.7402, lng: 32.6014, type: 'landmark' },
  { name: 'Luxor International Airport (LXR)', sublabel: 'Luxor · Airport', lat: 25.6710, lng: 32.7066, type: 'landmark' },
  { name: 'Dendera Temple of Hathor', sublabel: 'Qena · Temple', lat: 26.1419, lng: 32.6702, type: 'landmark' },
  { name: 'Edfu Temple of Horus', sublabel: 'Aswan · Temple', lat: 24.9779, lng: 32.8734, type: 'landmark' },
  { name: 'Kom Ombo Temple', sublabel: 'Aswan · Temple', lat: 24.4521, lng: 32.9283, type: 'landmark' },
  { name: 'Philae Temple of Isis', sublabel: 'Aswan · Agilkia Island', lat: 24.0256, lng: 32.8842, type: 'site', slug: 'philae-temple' },
  { name: 'Aswan Corniche & Cataract', sublabel: 'Aswan · Nile', lat: 24.0889, lng: 32.8998, type: 'landmark' },
  { name: 'Aswan International Airport (ASW)', sublabel: 'Aswan · Airport', lat: 23.9644, lng: 32.8200, type: 'landmark' },
  { name: 'Abu Simbel Temples', sublabel: 'Aswan · Lake Nasser', lat: 22.3372, lng: 31.6258, type: 'site', slug: 'abu-simbel' },
  { name: 'Hurghada Marina & Resorts', sublabel: 'Red Sea · Coast', lat: 27.2225, lng: 33.8384, type: 'landmark' },
  { name: 'Sharm El Sheikh (Naama Bay)', sublabel: 'South Sinai · Red Sea', lat: 27.9158, lng: 34.3299, type: 'landmark' },
  { name: 'Siwa Oasis', sublabel: 'Matrouh · Western Desert', lat: 29.2032, lng: 25.5195, type: 'landmark' },
];

export function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export async function searchEgyptPlaces(
  query: string,
  lang = 'en',
  extraLocal: EgyptPlace[] = [],
): Promise<EgyptPlace[]> {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const pool = [...extraLocal, ...POPULAR_EGYPT_PLACES];
  const localMatches = pool
    .filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sublabel.toLowerCase().includes(q),
    )
    .slice(0, 5);

  try {
    const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&countrycodes=eg&limit=5&accept-language=${encodeURIComponent(lang)}&q=${encodeURIComponent(query)}`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) return localMatches;
    const data = (await res.json()) as Array<{
      display_name: string;
      lat: string;
      lon: string;
      type?: string;
    }>;

    const remoteMatches: EgyptPlace[] = data.map((item) => {
      const parts = item.display_name.split(',').map((s) => s.trim());
      return {
        name: parts[0] || item.display_name,
        sublabel: parts.slice(1, 3).join(' · ') || 'Egypt',
        lat: Number(item.lat),
        lng: Number(item.lon),
        type: 'landmark',
      };
    });

    const combined = [...localMatches];
    for (const r of remoteMatches) {
      const duplicate = combined.some(
        (c) => haversineKm(c.lat, c.lng, r.lat, r.lng) < 1.5,
      );
      if (!duplicate) combined.push(r);
    }
    return combined.slice(0, 6);
  } catch {
    return localMatches;
  }
}

export async function reverseGeocodeEgypt(
  lat: number,
  lng: number,
  lang = 'en',
): Promise<string> {
  // Check if very close (< 2km) to a known landmark first
  const nearby = POPULAR_EGYPT_PLACES.find((p) => haversineKm(lat, lng, p.lat, p.lng) < 2);
  if (nearby) return nearby.name;

  try {
    const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}&zoom=14&accept-language=${encodeURIComponent(lang)}`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3000);
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) return `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
    const data = (await res.json()) as { display_name?: string };
    if (!data.display_name) return `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
    return data.display_name.split(',').slice(0, 2).map((s) => s.trim()).join(', ');
  } catch {
    return `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
  }
}

