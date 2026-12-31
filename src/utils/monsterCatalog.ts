import type {
  AccessoryStyle,
  ArmStyle,
  BannerAccentId,
  HeadStyle,
  LegStyle,
  MonsterConfig,
  MonsterPresetId,
  ThemeId,
  ThemeOption,
  TopperStyle,
  TorsoStyle,
} from '../types/print';

export interface MonsterPreset {
  id: Exclude<MonsterPresetId, 'custom'>;
  label: string;
  bannerAccent: BannerAccentId;
  parts: MonsterConfig;
}

export const MONSTER_PRESETS: MonsterPreset[] = [
  {
    id: 'classic-frank',
    label: 'Classic Frank',
    bannerAccent: 'bats',
    parts: {
      topper: 'frank-hair',
      head: 'frank-smile',
      arms: 'patched-sleeves',
      torso: 'patched-jacket',
      legs: 'patched-pants',
      accessories: 'neck-bolts',
    },
  },
  {
    id: 'silly-cyclops',
    label: 'Silly Cyclops',
    bannerAccent: 'stars',
    parts: {
      topper: 'monster-horns',
      head: 'cyclops-grin',
      arms: 'furry-arms',
      torso: 'pocket-overalls',
      legs: 'monster-boots',
      accessories: 'lightning-bolts',
    },
  },
  {
    id: 'friendly-fang',
    label: 'Friendly Fang',
    bannerAccent: 'bats',
    parts: {
      topper: 'spiky-mohawk',
      head: 'vampire-fangs',
      arms: 'striped-sleeves',
      torso: 'cape-vest',
      legs: 'striped-pants',
      accessories: 'bowtie-bat',
    },
  },
  {
    id: 'space-squish',
    label: 'Space Squish',
    bannerAccent: 'stars',
    parts: {
      topper: 'antennae',
      head: 'goofy-wide',
      arms: 'furry-arms',
      torso: 'pocket-overalls',
      legs: 'striped-pants',
      accessories: 'stars-candy',
    },
  },
];

export const DEFAULT_MONSTER_CONFIG: MonsterConfig = {
  ...MONSTER_PRESETS[0].parts,
};

export const BANNER_ACCENT_OPTIONS: Array<{ id: BannerAccentId; label: string }> = [
  { id: 'bats', label: 'Bats' },
  { id: 'stars', label: 'Stars' },
  { id: 'spiders', label: 'Spiders' },
  { id: 'none', label: 'None' },
];

export const TOPPER_OPTIONS: Array<{ id: TopperStyle; label: string }> = [
  { id: 'frank-hair', label: 'Jagged Hair' },
  { id: 'monster-horns', label: 'Curved Horns' },
  { id: 'spiky-mohawk', label: 'Spiky Crown' },
  { id: 'antennae', label: 'Silly Antennae' },
];

export const HEAD_OPTIONS: Array<{ id: HeadStyle; label: string }> = [
  { id: 'frank-smile', label: 'Stitched Smile' },
  { id: 'cyclops-grin', label: 'One-Eyed Grin' },
  { id: 'vampire-fangs', label: 'Happy Fangs' },
  { id: 'goofy-wide', label: 'Googly Smile' },
];

export const ARM_OPTIONS: Array<{ id: ArmStyle; label: string }> = [
  { id: 'patched-sleeves', label: 'Patched' },
  { id: 'striped-sleeves', label: 'Striped' },
  { id: 'furry-arms', label: 'Furry Claws' },
];

export const TORSO_OPTIONS: Array<{ id: TorsoStyle; label: string }> = [
  { id: 'patched-jacket', label: 'Patched Jacket' },
  { id: 'cape-vest', label: 'Spooky Vest' },
  { id: 'pocket-overalls', label: 'Overalls' },
];

export const LEG_OPTIONS: Array<{ id: LegStyle; label: string }> = [
  { id: 'patched-pants', label: 'Patched Boots' },
  { id: 'striped-pants', label: 'Striped Sneakers' },
  { id: 'monster-boots', label: 'Monster Feet' },
];

export const ACCESSORY_OPTIONS: Array<{ id: AccessoryStyle; label: string }> = [
  { id: 'neck-bolts', label: 'Neck Bolts' },
  { id: 'bowtie-bat', label: 'Bowtie & Bat' },
  { id: 'lightning-bolts', label: 'Lightning' },
  { id: 'stars-candy', label: 'Star & Candy' },
];

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver (Coloring)',
    description: 'Black-and-white line art ready for kids to color before cutting',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#18181B]', 'bg-[#CBD5E1]'],
  },
  {
    id: 'halloween-classic',
    name: 'Halloween Classic',
    description: 'Bright monster green, royal purple jacket, and pumpkin-orange patches',
    isPro: true,
    swatchClasses: ['bg-[#6A328B]', 'bg-[#8CC63F]', 'bg-[#F59342]'],
  },
  {
    id: 'pastel-playroom',
    name: 'Pastel Playroom',
    description: 'Playful mint monster skin, lavender jacket, and sunny peach accents',
    isPro: true,
    swatchClasses: ['bg-[#7DD3C0]', 'bg-[#7C83D2]', 'bg-[#FDBA74]'],
  },
  {
    id: 'spooky-midnight',
    name: 'Spooky Midnight',
    description: 'Warm pumpkin banner with slate-blue monster and forest-teal outfit',
    isPro: true,
    swatchClasses: ['bg-[#D96B27]', 'bg-[#85B4D4]', 'bg-[#1F5E5B]'],
  },
];

export interface MonsterPalette {
  isColoring: boolean;
  pageBg: string;
  pageBorder: string;
  cutLine: string;
  ink: string;
  mutedText: string;
  nameLine: string;
  bannerFill: string;
  bannerStroke: string;
  bannerDashStroke: string;
  bannerTextFill: string;
  bannerTextOutline: string;
  accentGlyphFill: string;
  accentGlyphStroke: string;
  skin: string;
  skinShade: string;
  hair: string;
  jacket: string;
  shirt: string;
  pants: string;
  patch: string;
  belt: string;
  shoe: string;
  bolt: string;
  eyeIris: string;
  tongue: string;
  glueZoneBg: string;
  glueZoneStroke: string;
  writingMidline: string;
  writingBaseline: string;
}

export const MONSTER_PALETTES: Record<ThemeId, MonsterPalette> = {
  'ink-saver': {
    isColoring: true,
    pageBg: '#FFFFFF',
    pageBorder: '#27272A',
    cutLine: '#3F3F46',
    ink: '#18181B',
    mutedText: '#52525B',
    nameLine: '#3F3F46',
    bannerFill: '#FFFFFF',
    bannerStroke: '#18181B',
    bannerDashStroke: '#71717A',
    bannerTextFill: '#FFFFFF',
    bannerTextOutline: '#18181B',
    accentGlyphFill: '#FFFFFF',
    accentGlyphStroke: '#18181B',
    skin: '#FFFFFF',
    skinShade: '#F4F4F5',
    hair: '#FFFFFF',
    jacket: '#FFFFFF',
    shirt: '#FFFFFF',
    pants: '#FFFFFF',
    patch: '#FFFFFF',
    belt: '#FFFFFF',
    shoe: '#FFFFFF',
    bolt: '#FFFFFF',
    eyeIris: '#E4E4E7',
    tongue: '#F4F4F5',
    glueZoneBg: '#FFFFFF',
    glueZoneStroke: '#71717A',
    writingMidline: '#A1A1AA',
    writingBaseline: '#3F3F46',
  },
  'halloween-classic': {
    isColoring: false,
    pageBg: '#FFFFFF',
    pageBorder: '#18181B',
    cutLine: '#27272A',
    ink: '#141418',
    mutedText: '#475569',
    nameLine: '#27272A',
    bannerFill: '#6A328B',
    bannerStroke: '#6A328B',
    bannerDashStroke: '#F59342',
    bannerTextFill: '#F59342',
    bannerTextOutline: '#141418',
    accentGlyphFill: '#141418',
    accentGlyphStroke: '#141418',
    skin: '#8CC63F',
    skinShade: '#76B02D',
    hair: '#141418',
    jacket: '#6D3B8E',
    shirt: '#A85A8E',
    pants: '#2E1A47',
    patch: '#F59342',
    belt: '#F59342',
    shoe: '#989A9C',
    bolt: '#989A9C',
    eyeIris: '#8CC63F',
    tongue: '#EC6A7D',
    glueZoneBg: '#FAF8FC',
    glueZoneStroke: '#6A328B',
    writingMidline: '#C4B5D0',
    writingBaseline: '#4C3360',
  },
  'pastel-playroom': {
    isColoring: false,
    pageBg: '#FFFFFF',
    pageBorder: '#334155',
    cutLine: '#475569',
    ink: '#1E293B',
    mutedText: '#475569',
    nameLine: '#475569',
    bannerFill: '#6E74C9',
    bannerStroke: '#6E74C9',
    bannerDashStroke: '#FDE047',
    bannerTextFill: '#FEF08A',
    bannerTextOutline: '#1E293B',
    accentGlyphFill: '#4338CA',
    accentGlyphStroke: '#1E293B',
    skin: '#7DD3C0',
    skinShade: '#5BBBA7',
    hair: '#312E81',
    jacket: '#818CF8',
    shirt: '#F472B6',
    pants: '#3B4C7A',
    patch: '#FDBA74',
    belt: '#FDBA74',
    shoe: '#CBD5E1',
    bolt: '#CBD5E1',
    eyeIris: '#6E74C9',
    tongue: '#FB7185',
    glueZoneBg: '#F8FAFF',
    glueZoneStroke: '#6E74C9',
    writingMidline: '#CBD5E1',
    writingBaseline: '#475569',
  },
  'spooky-midnight': {
    isColoring: false,
    pageBg: '#FFFFFF',
    pageBorder: '#1E293B',
    cutLine: '#334155',
    ink: '#161B26',
    mutedText: '#475569',
    nameLine: '#334155',
    bannerFill: '#D96B27',
    bannerStroke: '#D96B27',
    bannerDashStroke: '#FDE68A',
    bannerTextFill: '#FFFBEB',
    bannerTextOutline: '#161B26',
    accentGlyphFill: '#1E293B',
    accentGlyphStroke: '#161B26',
    skin: '#85B4D4',
    skinShade: '#6799BC',
    hair: '#1E293B',
    jacket: '#1F5E5B',
    shirt: '#C95B48',
    pants: '#262B3A',
    patch: '#E9B44C',
    belt: '#E9B44C',
    shoe: '#A3ABB8',
    bolt: '#A3ABB8',
    eyeIris: '#E9B44C',
    tongue: '#E07A5F',
    glueZoneBg: '#FDFBF7',
    glueZoneStroke: '#D96B27',
    writingMidline: '#D6CFC2',
    writingBaseline: '#475569',
  },
};

export function mixMonsterParts(current: MonsterConfig, seedStep: number): MonsterConfig {
  const pickNext = <T extends string>(
    list: Array<{ id: T }>,
    currentVal: T,
    offset: number
  ): T => {
    const idx = Math.abs(seedStep * 7 + offset * 3) % list.length;
    const candidate = list[idx].id;
    if (candidate === currentVal) {
      return list[(idx + 1) % list.length].id;
    }
    return candidate;
  };

  return {
    topper: pickNext(TOPPER_OPTIONS, current.topper, 1),
    head: pickNext(HEAD_OPTIONS, current.head, 2),
    arms: pickNext(ARM_OPTIONS, current.arms, 3),
    torso: pickNext(TORSO_OPTIONS, current.torso, 4),
    legs: pickNext(LEG_OPTIONS, current.legs, 5),
    accessories: pickNext(ACCESSORY_OPTIONS, current.accessories, 6),
  };
}
