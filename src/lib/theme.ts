/**
 * Centralized Theme & Typography Configuration for Maat Journeys.
 *
 * Change DEFAULT_THEME below — or edit tokens in src/styles/theme.css —
 * to update colors, fonts, and temple motifs across the entire site.
 */

export type ThemeId = 'karnak-gold' | 'nile-night' | 'aswan-sandstone';

export const DEFAULT_THEME: ThemeId = 'karnak-gold';

export interface ThemePreset {
  id: ThemeId;
  label: string;
  swatch: string;
  accent: string;
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'karnak-gold',
    label: 'Karnak Papyrus',
    swatch: '#F6EFE2',
    accent: '#C59332',
  },
  {
    id: 'nile-night',
    label: 'Nile Obsidian',
    swatch: '#0C1A2A',
    accent: '#E0B454',
  },
  {
    id: 'aswan-sandstone',
    label: 'Aswan Sandstone',
    swatch: '#F8EFE8',
    accent: '#7D3322',
  },
];

export const GOOGLE_FONTS_URL =
  'https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Cinzel:wght@500;600;700;800&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Outfit:wght@400;500;600;700&display=swap';

