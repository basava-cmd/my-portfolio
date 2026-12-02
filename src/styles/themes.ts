export type ThemeId =
  | 'sunset-bloom'
  | 'lavender-dream'
  | 'emerald-luxe'
  | 'skywave'
  | 'butter-pop';

export interface ThemePreset {
  id: ThemeId;
  name: string;
  shortLabel: string;
  description: string;
  swatchPrimary: string;
  swatchBg: string;
  swatchSecondary: string;
  swatchTertiary: string;
  isDark: boolean;
  threeColors: {
    wireHex: number;
    nodeHex: number;
    glowHex: number;
  };
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'sunset-bloom',
    name: 'Sunset Bloom',
    shortLabel: 'Sunset',
    description: 'Warm cream, peach, coral & vibrant orange',
    swatchPrimary: '#EA580C',
    swatchBg: '#FFF8F1',
    swatchSecondary: '#FDBA74',
    swatchTertiary: '#FB7185',
    isDark: false,
    threeColors: {
      wireHex: 0xfb923c,
      nodeHex: 0xea580c,
      glowHex: 0xfb7185,
    },
  },
  {
    id: 'lavender-dream',
    name: 'Lavender Dream',
    shortLabel: 'Lavender',
    description: 'Light lavender, expressive violet, pink & white',
    swatchPrimary: '#7C3AED',
    swatchBg: '#FAF7FF',
    swatchSecondary: '#C4B5FD',
    swatchTertiary: '#EC4899',
    isDark: false,
    threeColors: {
      wireHex: 0xa78bfa,
      nodeHex: 0x7c3aed,
      glowHex: 0xec4899,
    },
  },
  {
    id: 'emerald-luxe',
    name: 'Emerald Luxe',
    shortLabel: 'Emerald',
    description: 'Crisp ivory, deep emerald green & champagne',
    swatchPrimary: '#047857',
    swatchBg: '#FAF7F0',
    swatchSecondary: '#D6C396',
    swatchTertiary: '#10B981',
    isDark: false,
    threeColors: {
      wireHex: 0x34d399,
      nodeHex: 0x047857,
      glowHex: 0xb48a3e,
    },
  },
  {
    id: 'skywave',
    name: 'Skywave',
    shortLabel: 'Skywave',
    description: 'Airy sky blue, vivid cyan, silver & white',
    swatchPrimary: '#0284C7',
    swatchBg: '#F7FBFF',
    swatchSecondary: '#7DD3FC',
    swatchTertiary: '#06B6D4',
    isDark: false,
    threeColors: {
      wireHex: 0x38bdf8,
      nodeHex: 0x0284c7,
      glowHex: 0x06b6d4,
    },
  },
  {
    id: 'butter-pop',
    name: 'Butter Pop',
    shortLabel: 'Butter',
    description: 'Butter yellow, warm peach, berry pink & cream',
    swatchPrimary: '#E11D48',
    swatchBg: '#FFFDF2',
    swatchSecondary: '#FDE047',
    swatchTertiary: '#FB923C',
    isDark: false,
    threeColors: {
      wireHex: 0xf59e0b,
      nodeHex: 0xe11d48,
      glowHex: 0xf97316,
    },
  },
];

export const THEME_STORAGE_KEY = 'basavaraj_portfolio_theme_v2';

export function isValidThemeId(value: string | null): value is ThemeId {
  return THEME_PRESETS.some((t) => t.id === value);
}

export function getThemePreset(id: ThemeId): ThemePreset {
  return THEME_PRESETS.find((t) => t.id === id) ?? THEME_PRESETS[0];
}
