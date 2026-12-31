export type PaperSize = 'letter' | 'a4';

export interface PaperConfig {
  id: PaperSize;
  shortLabel: string;
  label: string;
  widthPt: number;
  heightPt: number;
  marginPt: number;
}

export type ThemeId =
  | 'ink-saver'
  | 'halloween-classic'
  | 'pastel-playroom'
  | 'spooky-midnight';

export interface ThemeOption {
  id: ThemeId;
  name: string;
  description: string;
  isPro: boolean;
  swatchClasses: [string, string, string];
}

export type BannerAccentId = 'bats' | 'stars' | 'spiders' | 'none';

export type MonsterPresetId =
  | 'classic-frank'
  | 'silly-cyclops'
  | 'friendly-fang'
  | 'space-squish'
  | 'custom';

export type TopperStyle =
  | 'frank-hair'
  | 'monster-horns'
  | 'spiky-mohawk'
  | 'antennae';

export type HeadStyle =
  | 'frank-smile'
  | 'cyclops-grin'
  | 'vampire-fangs'
  | 'goofy-wide';

export type ArmStyle = 'patched-sleeves' | 'striped-sleeves' | 'furry-arms';

export type TorsoStyle = 'patched-jacket' | 'cape-vest' | 'pocket-overalls';

export type LegStyle = 'patched-pants' | 'striped-pants' | 'monster-boots';

export type AccessoryStyle =
  | 'neck-bolts'
  | 'bowtie-bat'
  | 'lightning-bolts'
  | 'stars-candy';

export interface MonsterConfig {
  topper: TopperStyle;
  head: HeadStyle;
  arms: ArmStyle;
  torso: TorsoStyle;
  legs: LegStyle;
  accessories: AccessoryStyle;
}

export type HostTier = 'free' | 'pro';

export interface HostContext {
  tier: HostTier;
  remainingQuota: number;
}

export interface ExportMeta {
  pageSize: PaperSize;
  widthPt: number;
  heightPt: number;
  filename: string;
  isProTheme: boolean;
  requestId?: string;
}

export interface ExportPayload extends ExportMeta {
  requestId: string;
  svgs: string[];
}

export type ExportMode = 'ios' | 'android' | 'iframe' | 'standalone';

export interface ExportResult {
  mode: ExportMode;
  requestId: string;
  pageCount: number;
  totalBytes: number;
  payload: ExportPayload;
}

export type ExportCompleteStatus = 'success' | 'error' | 'cancelled';

export interface ExportCompleteEvent {
  requestId?: string;
  status: ExportCompleteStatus;
  message?: string;
}

export interface ToastNotice {
  id: number;
  title: string;
  detail: string;
  tone: 'success' | 'info' | 'error';
}
