import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, Loader2, Lock, Shuffle } from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import { MonsterWorksheetCanvas } from './components/MonsterWorksheetCanvas';
import type {
  AccessoryStyle,
  ArmStyle,
  BannerAccentId,
  HeadStyle,
  HostContext,
  HostTier,
  LegStyle,
  MonsterConfig,
  MonsterPresetId,
  PaperSize,
  ThemeId,
  ToastNotice,
  TopperStyle,
  TorsoStyle,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  EXPORT_FALLBACK_TIMEOUT_MS,
  PAPER_CONFIGS,
  createExportRequestId,
  exportSvgStream,
  formatBytes,
  hasReceivedHostInit,
  isStandaloneWindow,
  subscribeExportComplete,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';
import {
  ACCESSORY_OPTIONS,
  ARM_OPTIONS,
  BANNER_ACCENT_OPTIONS,
  DEFAULT_MONSTER_CONFIG,
  HEAD_OPTIONS,
  LEG_OPTIONS,
  MONSTER_PRESETS,
  THEME_OPTIONS,
  TOPPER_OPTIONS,
  TORSO_OPTIONS,
  mixMonsterParts,
} from './utils/monsterCatalog';

interface WorksheetFormState extends Record<string, unknown> {
  bannerTitle: string;
  bannerAccent: BannerAccentId;
  showNameDate: boolean;
  showCutLines: boolean;
  showPageBorder: boolean;
  presetId: MonsterPresetId;
  topper: TopperStyle;
  head: HeadStyle;
  arms: ArmStyle;
  torso: TorsoStyle;
  legs: LegStyle;
  accessories: AccessoryStyle;
  includeGlueMat: boolean;
  matTitle: string;
  storyPrompt: string;
  paperSize: PaperSize;
  themeId: ThemeId;
}

const TOOL_TITLE = 'Build A Monster Worksheet Maker';
const TOOL_SUBTITLE = 'Customize monster parts, banner title, glue mat & print themes';
const TOOL_SLUG = 'build-a-monster-worksheet-maker';
const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);

const DEFAULT_FORM_STATE: WorksheetFormState = {
  bannerTitle: 'Make A Monster!',
  bannerAccent: 'bats',
  showNameDate: true,
  showCutLines: true,
  showPageBorder: true,
  presetId: 'classic-frank',
  topper: DEFAULT_MONSTER_CONFIG.topper,
  head: DEFAULT_MONSTER_CONFIG.head,
  arms: DEFAULT_MONSTER_CONFIG.arms,
  torso: DEFAULT_MONSTER_CONFIG.torso,
  legs: DEFAULT_MONSTER_CONFIG.legs,
  accessories: DEFAULT_MONSTER_CONFIG.accessories,
  includeGlueMat: false,
  matTitle: 'My Monster!',
  storyPrompt: 'My monster loves to:',
  paperSize: 'letter',
  themeId: 'ink-saver',
};

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((o) => o.id));
const VALID_ACCENT_IDS = new Set<BannerAccentId>(BANNER_ACCENT_OPTIONS.map((o) => o.id));
const VALID_PRESET_IDS = new Set<MonsterPresetId>([
  ...MONSTER_PRESETS.map((p) => p.id),
  'custom',
]);
const VALID_TOPPERS = new Set<TopperStyle>(TOPPER_OPTIONS.map((o) => o.id));
const VALID_HEADS = new Set<HeadStyle>(HEAD_OPTIONS.map((o) => o.id));
const VALID_ARMS = new Set<ArmStyle>(ARM_OPTIONS.map((o) => o.id));
const VALID_TORSOS = new Set<TorsoStyle>(TORSO_OPTIONS.map((o) => o.id));
const VALID_LEGS = new Set<LegStyle>(LEG_OPTIONS.map((o) => o.id));
const VALID_ACCESSORIES = new Set<AccessoryStyle>(ACCESSORY_OPTIONS.map((o) => o.id));

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: WorksheetFormState
): WorksheetFormState {
  const bannerTitle =
    typeof raw.bannerTitle === 'string'
      ? raw.bannerTitle.slice(0, 32)
      : defaults.bannerTitle;
  const bannerAccent: BannerAccentId =
    typeof raw.bannerAccent === 'string' &&
    VALID_ACCENT_IDS.has(raw.bannerAccent as BannerAccentId)
      ? (raw.bannerAccent as BannerAccentId)
      : defaults.bannerAccent;
  const showNameDate =
    typeof raw.showNameDate === 'boolean' ? raw.showNameDate : defaults.showNameDate;
  const showCutLines =
    typeof raw.showCutLines === 'boolean' ? raw.showCutLines : defaults.showCutLines;
  const showPageBorder =
    typeof raw.showPageBorder === 'boolean'
      ? raw.showPageBorder
      : defaults.showPageBorder;
  const presetId: MonsterPresetId =
    typeof raw.presetId === 'string' &&
    VALID_PRESET_IDS.has(raw.presetId as MonsterPresetId)
      ? (raw.presetId as MonsterPresetId)
      : defaults.presetId;
  const topper: TopperStyle =
    typeof raw.topper === 'string' && VALID_TOPPERS.has(raw.topper as TopperStyle)
      ? (raw.topper as TopperStyle)
      : defaults.topper;
  const head: HeadStyle =
    typeof raw.head === 'string' && VALID_HEADS.has(raw.head as HeadStyle)
      ? (raw.head as HeadStyle)
      : defaults.head;
  const arms: ArmStyle =
    typeof raw.arms === 'string' && VALID_ARMS.has(raw.arms as ArmStyle)
      ? (raw.arms as ArmStyle)
      : defaults.arms;
  const torso: TorsoStyle =
    typeof raw.torso === 'string' && VALID_TORSOS.has(raw.torso as TorsoStyle)
      ? (raw.torso as TorsoStyle)
      : defaults.torso;
  const legs: LegStyle =
    typeof raw.legs === 'string' && VALID_LEGS.has(raw.legs as LegStyle)
      ? (raw.legs as LegStyle)
      : defaults.legs;
  const accessories: AccessoryStyle =
    typeof raw.accessories === 'string' &&
    VALID_ACCESSORIES.has(raw.accessories as AccessoryStyle)
      ? (raw.accessories as AccessoryStyle)
      : defaults.accessories;
  const includeGlueMat =
    typeof raw.includeGlueMat === 'boolean'
      ? raw.includeGlueMat
      : defaults.includeGlueMat;
  const matTitle =
    typeof raw.matTitle === 'string' ? raw.matTitle.slice(0, 32) : defaults.matTitle;
  const storyPrompt =
    typeof raw.storyPrompt === 'string'
      ? raw.storyPrompt.slice(0, 48)
      : defaults.storyPrompt;
  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;
  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  return {
    bannerTitle,
    bannerAccent,
    showNameDate,
    showCutLines,
    showPageBorder,
    presetId,
    topper,
    head,
    arms,
    torso,
    legs,
    accessories,
    includeGlueMat,
    matTitle,
    storyPrompt,
    paperSize,
    themeId,
  };
}

function toSafeFilename(rawTitle: string): string {
  const slug = rawTitle
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `${slug || TOOL_SLUG}.pdf`;
}

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );
  const {
    bannerTitle,
    bannerAccent,
    showNameDate,
    showCutLines,
    showPageBorder,
    presetId,
    topper,
    head,
    arms,
    torso,
    legs,
    accessories,
    includeGlueMat,
    matTitle,
    storyPrompt,
    paperSize,
    themeId,
  } = formState;

  const pageCount = includeGlueMat ? 2 : 1;
  const mixCounterRef = useRef(1);

  const updateFormField = useCallback(
    <K extends keyof WorksheetFormState>(field: K, value: WorksheetFormState[K]) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const updateMonsterPart = useCallback(
    <K extends keyof MonsterConfig>(partKey: K, value: MonsterConfig[K]) => {
      setFormState((prev) => ({
        ...prev,
        presetId: 'custom',
        [partKey]: value,
      }));
    },
    [setFormState]
  );

  const handleSelectPreset = useCallback(
    (targetId: Exclude<MonsterPresetId, 'custom'>) => {
      const preset = MONSTER_PRESETS.find((item) => item.id === targetId);
      if (!preset) return;
      setFormState((prev) => ({
        ...prev,
        presetId: preset.id,
        bannerAccent: preset.bannerAccent,
        ...preset.parts,
      }));
    },
    [setFormState]
  );

  const handleMixParts = useCallback(() => {
    mixCounterRef.current += 1;
    const step = mixCounterRef.current;
    setFormState((prev) => {
      const mixed = mixMonsterParts(
        {
          topper: prev.topper,
          head: prev.head,
          arms: prev.arms,
          torso: prev.torso,
          legs: prev.legs,
          accessories: prev.accessories,
        },
        step
      );
      return {
        ...prev,
        presetId: 'custom',
        ...mixed,
      };
    });
  }, [setFormState]);

  const monsterConfig: MonsterConfig = useMemo(
    () => ({
      topper,
      head,
      arms,
      torso,
      legs,
      accessories,
    }),
    [topper, head, arms, torso, legs, accessories]
  );

  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);
  const isExportingRef = useRef(false);
  const activeExportRef = useRef<{
    requestId: string;
    filename: string;
    pageCount: number;
    paperLabel: string;
  } | null>(null);
  const exportTimerRef = useRef<number | null>(null);
  const exportRafRef = useRef<number | null>(null);
  const afterPrintCleanupRef = useRef<(() => void) | null>(null);

  const clearExportPending = useCallback(() => {
    if (exportTimerRef.current !== null) {
      window.clearTimeout(exportTimerRef.current);
      exportTimerRef.current = null;
    }
    if (exportRafRef.current !== null) {
      window.cancelAnimationFrame(exportRafRef.current);
      exportRafRef.current = null;
    }
    if (afterPrintCleanupRef.current) {
      afterPrintCleanupRef.current();
      afterPrintCleanupRef.current = null;
    }
  }, []);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      clearExportPending();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearExportPending]);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const finishExport = useCallback(
    (notice?: Omit<ToastNotice, 'id'>) => {
      clearExportPending();
      activeExportRef.current = null;
      isExportingRef.current = false;
      setIsExporting(false);
      if (notice) {
        showToast(notice);
      }
    },
    [clearExportPending, showToast]
  );

  useEffect(() => {
    return subscribeExportComplete((event) => {
      if (!isExportingRef.current) {
        return;
      }
      const active = activeExportRef.current;
      if (event.requestId && active?.requestId && event.requestId !== active.requestId) {
        return;
      }

      if (event.status === 'error') {
        finishExport({
          tone: 'error',
          title: 'PDF export failed',
          detail:
            event.message ?? 'Unable to generate your vector PDF. Please try again.',
        });
        return;
      }

      if (event.status === 'cancelled') {
        finishExport(
          event.message
            ? {
                tone: 'info',
                title: 'Export cancelled',
                detail: event.message,
              }
            : undefined
        );
        return;
      }

      const pageWord = active?.pageCount === 1 ? 'page' : 'pages';
      finishExport({
        tone: 'success',
        title: 'Vector PDF downloaded',
        detail:
          event.message ??
          (active
            ? `${active.filename} · ${active.pageCount} ${pageWord} · ${active.paperLabel}`
            : 'Your vector PDF is ready.'),
      });
    });
  }, [finishExport]);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleReset = useCallback(() => {
    setFormState(DEFAULT_FORM_STATE);
    showToast({
      tone: 'info',
      title: 'Workspace reset',
      detail: 'Restored Classic Frank cut-out pieces, US Letter, and Ink Saver (Coloring) theme.',
    });
  }, [setFormState, showToast]);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';

  const handleExport = () => {
    if (isExportingRef.current) {
      return;
    }

    const requestId = createExportRequestId();
    const filename = toSafeFilename(bannerTitle);
    const activePaper = paper;
    const isProTheme = activeTheme.isPro;

    isExportingRef.current = true;
    setIsExporting(true);
    activeExportRef.current = {
      requestId,
      filename,
      pageCount,
      paperLabel: activePaper.shortLabel,
    };

    exportRafRef.current = window.requestAnimationFrame(() => {
      exportRafRef.current = window.requestAnimationFrame(() => {
        exportRafRef.current = null;
        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        let result;
        try {
          const activeRefs = svgRefs.current.slice(0, pageCount);
          result = exportSvgStream(activeRefs, {
            pageSize: activePaper.id,
            widthPt: activePaper.widthPt,
            heightPt: activePaper.heightPt,
            filename,
            isProTheme,
            requestId,
          });
        } catch {
          finishExport({
            tone: 'error',
            title: 'PDF export failed',
            detail: 'Unable to serialize vector sheets for export. Please try again.',
          });
          return;
        }

        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        if (result.pageCount === 0) {
          finishExport({
            tone: 'error',
            title: 'No printable vector sheets found',
            detail: 'Unable to serialize SVG stream from the preview stage.',
          });
          return;
        }

        const sizeLabel = formatBytes(result.totalBytes);
        const proFlag = isProTheme ? 'Pro theme' : 'Free theme';
        const pageWord = result.pageCount === 1 ? 'page' : 'pages';

        const shouldUseDevPdfDownload =
          import.meta.env.DEV &&
          (result.mode === 'standalone' ||
            (result.mode === 'iframe' && !hasReceivedHostInit()));

        if (import.meta.env.DEV && shouldUseDevPdfDownload) {
          void (async () => {
            try {
              const { exportDevVectorPdf } = await import('./utils/devPdfExport');
              const pdfResult = await exportDevVectorPdf(result.payload);
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'success',
                title: 'Vector PDF downloaded',
                detail: `${pdfResult.filename} · ${pdfResult.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${formatBytes(pdfResult.pdfBytes)}`,
              });
            } catch {
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'error',
                title: 'PDF export failed',
                detail: 'Unable to compile your vector PDF in dev mode. Please try again.',
              });
            }
          })();
          return;
        }

        if (result.mode === 'standalone') {
          const completeStandalone = () => {
            finishExport({
              tone: 'success',
              title: 'Vector SVG stream generated',
              detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${proFlag} · ${sizeLabel}`,
            });
          };

          const handleAfterPrint = () => {
            completeStandalone();
          };
          window.addEventListener('afterprint', handleAfterPrint, { once: true });
          afterPrintCleanupRef.current = () => {
            window.removeEventListener('afterprint', handleAfterPrint);
          };

          if (typeof window.print === 'function') {
            window.print();
          }

          exportTimerRef.current = window.setTimeout(() => {
            completeStandalone();
          }, 500);
          return;
        }

        const bridgeTitle =
          result.mode === 'iframe'
            ? 'Sent to PrintReady host'
            : result.mode === 'android'
              ? 'Sent to Android print bridge'
              : 'Sent to iOS print bridge';

        exportTimerRef.current = window.setTimeout(() => {
          finishExport({
            tone: 'info',
            title: bridgeTitle,
            detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${sizeLabel}`,
          });
        }, EXPORT_FALLBACK_TIMEOUT_MS);
      });
    });
  };

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      disabled={isExporting}
      aria-busy={isExporting}
      className="w-full lg:w-auto lg:min-w-[204px] min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 disabled:bg-slate-900/75 disabled:text-white/90 disabled:hover:bg-slate-900/75 disabled:cursor-not-allowed shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {isExporting ? (
        <Loader2 className="w-4 h-4 text-slate-200 shrink-0 animate-spin" aria-hidden="true" />
      ) : showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">
        {isExporting ? 'Generating PDF...' : 'Download Vector PDF'}
      </span>
    </button>
  );

  const selectClassName =
    'w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors cursor-pointer';

  const controls = (
    <>
      {/* 1. Worksheet Header */}
      <section aria-labelledby="section-header" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-header" className="text-xs font-semibold text-slate-900">
            1. Worksheet Header
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="banner-title" className="text-xs font-medium text-slate-700">
              Banner Title
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {bannerTitle.length}/32
            </span>
          </div>
          <input
            id="banner-title"
            type="text"
            value={bannerTitle}
            maxLength={32}
            onChange={(e) => updateFormField('bannerTitle', e.target.value)}
            placeholder="Make A Monster!"
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">Banner Accents</span>
          <div
            role="group"
            aria-label="Banner accents"
            className="grid grid-cols-4 gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl"
          >
            {BANNER_ACCENT_OPTIONS.map((option) => {
              const isSelected = bannerAccent === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => updateFormField('bannerAccent', option.id)}
                  className={`min-h-[32px] px-2 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2 pt-0.5">
          <label className="flex items-center justify-between gap-3 py-0.5 cursor-pointer select-none">
            <span className="text-xs font-medium text-slate-700">
              Show Student Name &amp; Date line
            </span>
            <input
              type="checkbox"
              checked={showNameDate}
              onChange={(e) => updateFormField('showNameDate', e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 accent-slate-900 cursor-pointer"
            />
          </label>

          <label className="flex items-center justify-between gap-3 py-0.5 cursor-pointer select-none">
            <span className="text-xs font-medium text-slate-700">
              Show dashed scissor cut lines
            </span>
            <input
              type="checkbox"
              checked={showCutLines}
              onChange={(e) => updateFormField('showCutLines', e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 accent-slate-900 cursor-pointer"
            />
          </label>

          <label className="flex items-center justify-between gap-3 py-0.5 cursor-pointer select-none">
            <span className="text-xs font-medium text-slate-700">
              Show dashed page border
            </span>
            <input
              type="checkbox"
              checked={showPageBorder}
              onChange={(e) => updateFormField('showPageBorder', e.target.checked)}
              className="w-4 h-4 rounded border-slate-300 accent-slate-900 cursor-pointer"
            />
          </label>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Monster Parts & Presets */}
      <section aria-labelledby="section-parts" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-parts" className="text-xs font-semibold text-slate-900">
            2. Monster Parts &amp; Presets
          </h2>
          <button
            type="button"
            onClick={handleMixParts}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 hover:text-slate-950 bg-slate-100 hover:bg-slate-200/80 px-2.5 py-1 rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
          >
            <Shuffle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Mix Parts</span>
          </button>
        </div>

        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">Character Presets</span>
          <div
            role="group"
            aria-label="Monster character presets"
            className="grid grid-cols-2 gap-1.5"
          >
            {MONSTER_PRESETS.map((preset) => {
              const isSelected = presetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelectPreset(preset.id)}
                  className={`min-h-[34px] px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors truncate cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'border-slate-900 bg-slate-900 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <label htmlFor="part-topper" className="text-xs font-medium text-slate-700 block">
              Hair / Topper
            </label>
            <select
              id="part-topper"
              value={topper}
              onChange={(e) => updateMonsterPart('topper', e.target.value as TopperStyle)}
              className={selectClassName}
            >
              {TOPPER_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="part-head" className="text-xs font-medium text-slate-700 block">
              Head &amp; Face
            </label>
            <select
              id="part-head"
              value={head}
              onChange={(e) => updateMonsterPart('head', e.target.value as HeadStyle)}
              className={selectClassName}
            >
              {HEAD_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="part-arms" className="text-xs font-medium text-slate-700 block">
              Arms &amp; Hands
            </label>
            <select
              id="part-arms"
              value={arms}
              onChange={(e) => updateMonsterPart('arms', e.target.value as ArmStyle)}
              className={selectClassName}
            >
              {ARM_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="part-torso" className="text-xs font-medium text-slate-700 block">
              Jacket / Torso
            </label>
            <select
              id="part-torso"
              value={torso}
              onChange={(e) => updateMonsterPart('torso', e.target.value as TorsoStyle)}
              className={selectClassName}
            >
              {TORSO_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="part-legs" className="text-xs font-medium text-slate-700 block">
              Legs &amp; Shoes
            </label>
            <select
              id="part-legs"
              value={legs}
              onChange={(e) => updateMonsterPart('legs', e.target.value as LegStyle)}
              className={selectClassName}
            >
              {LEG_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="part-accessories" className="text-xs font-medium text-slate-700 block">
              Side Pieces
            </label>
            <select
              id="part-accessories"
              value={accessories}
              onChange={(e) =>
                updateMonsterPart('accessories', e.target.value as AccessoryStyle)
              }
              className={selectClassName}
            >
              {ACCESSORY_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Glue Mat & Story (Page 2) */}
      <section aria-labelledby="section-mat" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-mat" className="text-xs font-semibold text-slate-900">
            3. Glue Mat &amp; Story (Page 2)
          </h2>
          <span className="text-[11px] text-slate-500 font-tabular whitespace-nowrap">
            {pageCount === 2 ? '2 pages' : '1 page'}
          </span>
        </div>

        <label className="flex items-center justify-between gap-3 py-0.5 cursor-pointer select-none">
          <div className="min-w-0">
            <span className="text-xs font-medium text-slate-700 block">
              Include Glue Mat &amp; Story Sheet
            </span>
            <span className="text-[11px] text-slate-500 block">
              Adds Page 2 with open paste frame and primary writing lines
            </span>
          </div>
          <input
            type="checkbox"
            checked={includeGlueMat}
            onChange={(e) => updateFormField('includeGlueMat', e.target.checked)}
            className="w-4 h-4 rounded border-slate-300 accent-slate-900 shrink-0 cursor-pointer"
          />
        </label>

        {includeGlueMat ? (
          <div className="space-y-3 pt-1">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="mat-title" className="text-xs font-medium text-slate-700">
                  Page 2 Banner Title
                </label>
                <span className="text-[11px] text-slate-400 font-mono font-tabular">
                  {matTitle.length}/32
                </span>
              </div>
              <input
                id="mat-title"
                type="text"
                value={matTitle}
                maxLength={32}
                onChange={(e) => updateFormField('matTitle', e.target.value)}
                placeholder="My Monster!"
                className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="story-prompt" className="text-xs font-medium text-slate-700">
                  Story Writing Prompt
                </label>
                <span className="text-[11px] text-slate-400 font-mono font-tabular">
                  {storyPrompt.length}/48
                </span>
              </div>
              <input
                id="story-prompt"
                type="text"
                value={storyPrompt}
                maxLength={48}
                onChange={(e) => updateFormField('storyPrompt', e.target.value)}
                placeholder="My monster loves to:"
                className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
              />
            </div>
          </div>
        ) : null}
      </section>

      <div className="border-t border-slate-100" />

      {/* 4. Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            4. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">Live preview</span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/15 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Craft Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 28–65 lb (105–175 gsm) matte paper or light cardstock
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Disable &ldquo;Fit to Page&rdquo; in your PDF viewer so cut-out parts fit cleanly inside
          the Page 2 glue mat without awkward scaling.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. Color First, Then Cut
          </strong>
          With Ink Saver (Coloring), have kids color every piece with crayons or colored pencils
          before cutting along the dashed scissor guides.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Sturdier Classroom Crafts
          </strong>
          Print on 65 lb white cardstock for durable puppets and bulletin-board monsters, or regular
          copy paper for quick glue-stick notebooks.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle={TOOL_TITLE}
      toolSubtitle={TOOL_SUBTITLE}
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <MonsterWorksheetCanvas
          bannerTitle={bannerTitle}
          bannerAccent={bannerAccent}
          showNameDate={showNameDate}
          showCutLines={showCutLines}
          showPageBorder={showPageBorder}
          monster={monsterConfig}
          includeGlueMat={includeGlueMat}
          matTitle={matTitle}
          storyPrompt={storyPrompt}
          paper={paper}
          themeId={themeId}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}
