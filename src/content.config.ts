import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const localizedString = z
  .object({
    en: z.string(),
    ar: z.string().optional(),
    fr: z.string().optional(),
    de: z.string().optional(),
    es: z.string().optional(),
    it: z.string().optional(),
    ru: z.string().optional(),
    zh: z.string().optional(),
    ja: z.string().optional(),
    pt: z.string().optional(),
  })
  .strict();

const routes = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './content/routes' }),
  schema: z.object({
    slug: z.string(),
    from: localizedString,
    to: localizedString,
    summary: localizedString,
    distanceKm: z.number().positive(),
    durationHours: z.string(),
    pricing: z.object({
      sedan: z.number().positive(),
      minivan: z.number().positive(),
      minibus: z.number().positive(),
    }),
    coordinates: z.object({
      from: z.tuple([z.number(), z.number()]),
      to: z.tuple([z.number(), z.number()]),
    }),
    highlights: z.array(localizedString),
    providerIds: z.array(z.string()).min(1),
    image: z.string().optional(),
  }),
});

const sites = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './content/sites' }),
  schema: z.object({
    slug: z.string(),
    name: localizedString,
    governorate: localizedString,
    era: localizedString,
    summary: localizedString,
    history: localizedString,
    hours: localizedString,
    ticketPrice: localizedString,
    dressCode: localizedString,
    bestTime: localizedString,
    lat: z.number(),
    lng: z.number(),
    image: z.string(),
    accentColor: z.string().optional(),
  }),
});

const tours = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './content/tours' }),
  schema: z.object({
    slug: z.string(),
    title: localizedString,
    summary: localizedString,
    duration: localizedString,
    startCity: localizedString,
    basePriceUsd: z.number().positive(),
    highlights: z.array(localizedString),
    includes: z.array(localizedString),
    providerId: z.string(),
    lat: z.number(),
    lng: z.number(),
    image: z.string(),
  }),
});

const providers = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './content/providers' }),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    city: localizedString,
    whatsapp: z.string(),
    phone: z.string(),
    telegram: z.string().optional(),
    languages: z.array(z.string()),
    verified: z.boolean(),
    rating: z.number().min(1).max(5),
    vehicles: z.array(z.enum(['sedan', 'minivan', 'minibus'])),
    bio: localizedString,
  }),
});

export const collections = { routes, sites, tours, providers };

