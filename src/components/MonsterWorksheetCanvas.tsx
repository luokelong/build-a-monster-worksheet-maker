import React from 'react';
import type {
  BannerAccentId,
  HostTier,
  MonsterConfig,
  PaperConfig,
  ThemeId,
} from '../types/print';
import {
  MONSTER_PALETTES,
  THEME_OPTIONS,
  type MonsterPalette,
} from '../utils/monsterCatalog';
import {
  BannerAccents,
  MonsterAccessories,
  MonsterHead,
  MonsterLeftArm,
  MonsterLegs,
  MonsterRightArm,
  MonsterTopper,
  MonsterTorso,
} from './MonsterPartsSvg';

export interface MonsterWorksheetCanvasProps {
  bannerTitle: string;
  bannerAccent: BannerAccentId;
  showNameDate: boolean;
  showCutLines: boolean;
  showPageBorder: boolean;
  monster: MonsterConfig;
  includeGlueMat: boolean;
  matTitle: string;
  storyPrompt: string;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

const FONT_SANS = '"Helvetica", Arial, sans-serif';

function clampText(text: string, maxChars: number): string {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) {
    return cleaned;
  }
  return `${cleaned.slice(0, maxChars - 1).trimEnd()}…`;
}

function fitFontSize(
  text: string,
  maxWidth: number,
  idealSize: number,
  minSize: number,
  charWidthRatio = 0.62
): number {
  if (!text) return idealSize;
  const estimated = text.length * idealSize * charWidthRatio;
  if (estimated <= maxWidth) {
    return idealSize;
  }
  const scaled = maxWidth / Math.max(1, text.length * charWidthRatio);
  return Math.max(minSize, Number(scaled.toFixed(1)));
}

function PlayfulBanner({
  title,
  accent,
  centerX,
  centerY,
  width,
  palette,
}: {
  title: string;
  accent: BannerAccentId;
  centerX: number;
  centerY: number;
  width: number;
  palette: MonsterPalette;
}) {
  const height = 70;
  const left = centerX - width / 2;
  const top = centerY - height / 2;
  const fontSize = fitFontSize(title, width - 48, 41, 21, 0.59);
  const textY = centerY + fontSize * 0.34;

  return (
    <g>
      <g transform={`rotate(-3.2, ${centerX.toFixed(1)}, ${centerY.toFixed(1)})`}>
        {/* Outer Banner Pill */}
        <rect
          x={left}
          y={top}
          width={width}
          height={height}
          rx={13}
          ry={13}
          fill={palette.bannerFill}
          stroke={palette.bannerStroke}
          strokeWidth={palette.isColoring ? 2.2 : 1.5}
        />
        {/* Inner Dashed Stitch Border */}
        <rect
          x={left + 4.5}
          y={top + 4.5}
          width={width - 9}
          height={height - 9}
          rx={9.5}
          ry={9.5}
          fill="none"
          stroke={palette.bannerDashStroke}
          strokeWidth={2}
          strokeDasharray="5.5 3.5"
        />
        {/* Outlined Playful Display Title (Layer 1: Stroke Outline) */}
        <text
          x={centerX}
          y={textY}
          fill="none"
          stroke={palette.bannerTextOutline}
          strokeWidth={palette.isColoring ? 3.2 : 5.4}
          strokeLinejoin="round"
          strokeLinecap="round"
          fontFamily={FONT_SANS}
          fontSize={fontSize}
          fontWeight={700}
          letterSpacing={1}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {title}
        </text>
        {/* Outlined Playful Display Title (Layer 2: Crisp Inner Fill) */}
        <text
          x={centerX}
          y={textY}
          fill={palette.bannerTextFill}
          fontFamily={FONT_SANS}
          fontSize={fontSize}
          fontWeight={700}
          letterSpacing={1}
          textAnchor="middle"
          dominantBaseline="alphabetic"
        >
          {title}
        </text>
      </g>

      {/* Banner Accents perched cleanly at top-left and lower-left */}
      <BannerAccents
        accent={accent}
        x={left - 2}
        y={centerY - 12}
        palette={palette}
      />
    </g>
  );
}

function NameDateHeader({
  widthPt,
  palette,
}: {
  widthPt: number;
  palette: MonsterPalette;
}) {
  const y = 58;
  return (
    <g>
      <text
        x={56}
        y={y}
        fill={palette.ink}
        fontFamily={FONT_SANS}
        fontSize={11}
        fontWeight={600}
        dominantBaseline="alphabetic"
      >
        Name:
      </text>
      <line
        x1={100}
        y1={y + 1.5}
        x2={widthPt - 220}
        y2={y + 1.5}
        stroke={palette.nameLine}
        strokeWidth={1.15}
        strokeDasharray="3.8 2.6"
      />
      <text
        x={widthPt - 204}
        y={y}
        fill={palette.ink}
        fontFamily={FONT_SANS}
        fontSize={11}
        fontWeight={600}
        dominantBaseline="alphabetic"
      >
        Date:
      </text>
      <line
        x1={widthPt - 168}
        y1={y + 1.5}
        x2={widthPt - 56}
        y2={y + 1.5}
        stroke={palette.nameLine}
        strokeWidth={1.15}
        strokeDasharray="3.8 2.6"
      />
    </g>
  );
}

export function MonsterWorksheetCanvas({
  bannerTitle,
  bannerAccent,
  showNameDate,
  showCutLines,
  showPageBorder,
  monster,
  includeGlueMat,
  matTitle,
  storyPrompt,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: MonsterWorksheetCanvasProps) {
  const palette = MONSTER_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt } = paper;
  const centerX = widthPt / 2;
  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  const displayBannerTitle = clampText(bannerTitle || 'Make A Monster!', 32);
  const displayMatTitle = clampText(matTitle || 'My Monster!', 32);
  const displayStoryPrompt = clampText(storyPrompt || 'My monster loves to:', 48);

  const pageKinds: Array<'cutout' | 'glue-mat'> = includeGlueMat
    ? ['cutout', 'glue-mat']
    : ['cutout'];
  const pageCount = pageKinds.length;

  const borderInset = 26;
  const footerY = heightPt - 36;
  const bannerWidth = widthPt - 122;
  const bannerCenterY = showNameDate ? 122 : 96;

  // Page 1 Cut-out Stage transform (design stage: 530 x 566)
  const stageDesignW = 530;
  const stageDesignH = 566;
  const stageTopY = showNameDate ? 174 : 150;
  const stageBottomY = footerY - 14;
  const stageAvailW = widthPt - 72;
  const stageAvailH = Math.max(460, stageBottomY - stageTopY);
  const stageScale = Math.min(stageAvailW / stageDesignW, stageAvailH / stageDesignH);
  const stageOffsetX = (widthPt - stageDesignW * stageScale) / 2;
  const stageOffsetY = stageTopY + (stageAvailH - stageDesignH * stageScale) / 2;

  // Page 2 Glue Mat & Story Layout
  const matZoneLeft = 52;
  const matZoneWidth = widthPt - 104;
  const matZoneTop = showNameDate ? 178 : 154;
  const storySectionHeight = 148;
  const storyTopY = footerY - 18 - storySectionHeight;
  const matZoneHeight = Math.max(300, storyTopY - 18 - matZoneTop);
  const bracketLen = 22;

  return (
    <>
      {pageKinds.map((pageKind, pageIndex) => {
        const isGlueMat = pageKind === 'glue-mat';
        const pageNumber = pageIndex + 1;

        return (
          <div
            key={`${paper.id}-${pageKind}`}
            className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
          >
            <svg
              ref={(el) => onRegisterSvg(pageIndex, el)}
              xmlns="http://www.w3.org/2000/svg"
              width={widthPt}
              height={heightPt}
              viewBox={`0 0 ${widthPt} ${heightPt}`}
              preserveAspectRatio="xMidYMid meet"
              className="w-full h-auto block"
              role="img"
              aria-label={`${isGlueMat ? displayMatTitle : displayBannerTitle} - ${isGlueMat ? 'Glue Mat and Story Sheet' : 'Cut-Out Monster Pieces'} (Page ${pageNumber} of ${pageCount})`}
            >
              {/* Crisp White Printable Sheet Background */}
              <rect
                x={0}
                y={0}
                width={widthPt}
                height={heightPt}
                fill={palette.pageBg}
              />

              {/* Optional Outer Dashed Craft Border */}
              {showPageBorder ? (
                <rect
                  x={borderInset}
                  y={borderInset}
                  width={widthPt - borderInset * 2}
                  height={heightPt - borderInset * 2}
                  rx={4}
                  ry={4}
                  fill="none"
                  stroke={palette.pageBorder}
                  strokeWidth={1.6}
                  strokeDasharray="6.5 4"
                />
              ) : null}

              {/* Optional Student Name & Date Header */}
              {showNameDate ? (
                <NameDateHeader widthPt={widthPt} palette={palette} />
              ) : null}

              {/* Playful Tilted Banner */}
              <PlayfulBanner
                title={isGlueMat ? displayMatTitle : displayBannerTitle}
                accent={bannerAccent}
                centerX={centerX}
                centerY={bannerCenterY}
                width={bannerWidth}
                palette={palette}
              />

              {!isGlueMat ? (
                /* PAGE 1: Cut-Out Monster Pieces */
                <g
                  transform={`translate(${stageOffsetX.toFixed(2)}, ${stageOffsetY.toFixed(2)}) scale(${stageScale.toFixed(4)})`}
                >
                  {/* Upper-Left: Straight Hanging Arm */}
                  <MonsterLeftArm
                    style={monster.arms}
                    x={16}
                    y={24}
                    scale={0.96}
                    palette={palette}
                    showCutLines={showCutLines}
                  />

                  {/* Upper-Middle: Bent Waving Arm */}
                  <MonsterRightArm
                    style={monster.arms}
                    x={144}
                    y={22}
                    scale={0.96}
                    palette={palette}
                    showCutLines={showCutLines}
                  />

                  {/* Upper-Right: Topper / Hair */}
                  <MonsterTopper
                    style={monster.topper}
                    x={304}
                    y={2}
                    scale={1}
                    palette={palette}
                    showCutLines={showCutLines}
                  />

                  {/* Middle-Right: Head & Expression */}
                  <MonsterHead
                    style={monster.head}
                    x={298}
                    y={86}
                    scale={0.98}
                    palette={palette}
                    showCutLines={showCutLines}
                  />

                  {/* Lower-Left: Pants & Boots / Monster Feet */}
                  <MonsterLegs
                    style={monster.legs}
                    x={18}
                    y={266}
                    scale={1}
                    palette={palette}
                    showCutLines={showCutLines}
                  />

                  {/* Lower-Right: Jacket / Vest / Overalls */}
                  <MonsterTorso
                    style={monster.torso}
                    x={298}
                    y={272}
                    scale={0.98}
                    palette={palette}
                    showCutLines={showCutLines}
                  />

                  {/* Bottom-Right: Side Accessories (Bolts, Bowtie, Lightning, Stars) */}
                  <MonsterAccessories
                    style={monster.accessories}
                    x={306}
                    y={506}
                    scale={0.98}
                    palette={palette}
                    showCutLines={showCutLines}
                  />
                </g>
              ) : (
                /* PAGE 2: Monster Assembly Glue Mat & Story Sheet */
                <g>
                  {/* Open Airy Glue Zone */}
                  <rect
                    x={matZoneLeft}
                    y={matZoneTop}
                    width={matZoneWidth}
                    height={matZoneHeight}
                    rx={12}
                    ry={12}
                    fill={palette.glueZoneBg}
                    stroke={palette.glueZoneStroke}
                    strokeWidth={1.1}
                    strokeDasharray="5 4"
                  />

                  {/* Minimalist Corner Alignment Brackets */}
                  <path
                    d={`M${matZoneLeft + 10} ${matZoneTop + 10 + bracketLen} L${matZoneLeft + 10} ${matZoneTop + 10} L${matZoneLeft + 10 + bracketLen} ${matZoneTop + 10}`}
                    fill="none"
                    stroke={palette.glueZoneStroke}
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d={`M${matZoneLeft + matZoneWidth - 10 - bracketLen} ${matZoneTop + 10} L${matZoneLeft + matZoneWidth - 10} ${matZoneTop + 10} L${matZoneLeft + matZoneWidth - 10} ${matZoneTop + 10 + bracketLen}`}
                    fill="none"
                    stroke={palette.glueZoneStroke}
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d={`M${matZoneLeft + 10} ${matZoneTop + matZoneHeight - 10 - bracketLen} L${matZoneLeft + 10} ${matZoneTop + matZoneHeight - 10} L${matZoneLeft + 10 + bracketLen} ${matZoneTop + matZoneHeight - 10}`}
                    fill="none"
                    stroke={palette.glueZoneStroke}
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d={`M${matZoneLeft + matZoneWidth - 10 - bracketLen} ${matZoneTop + matZoneHeight - 10} L${matZoneLeft + matZoneWidth - 10} ${matZoneTop + matZoneHeight - 10} L${matZoneLeft + matZoneWidth - 10} ${matZoneTop + matZoneHeight - 10 - bracketLen}`}
                    fill="none"
                    stroke={palette.glueZoneStroke}
                    strokeWidth={2}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  <text
                    x={centerX}
                    y={matZoneTop + 26}
                    fill={palette.mutedText}
                    fontFamily={FONT_SANS}
                    fontSize={10}
                    fontWeight={400}
                    textAnchor="middle"
                    dominantBaseline="alphabetic"
                  >
                    Cut out your monster parts from Page 1 and glue them together here!
                  </text>

                  {/* Story & Bio Section with Primary Handwriting Lines */}
                  <text
                    x={matZoneLeft + 2}
                    y={storyTopY + 20}
                    fill={palette.ink}
                    fontFamily={FONT_SANS}
                    fontSize={12}
                    fontWeight={700}
                    dominantBaseline="alphabetic"
                  >
                    My monster&apos;s name is:
                  </text>
                  <line
                    x1={matZoneLeft + 146}
                    y1={storyTopY + 22}
                    x2={matZoneLeft + matZoneWidth - 2}
                    y2={storyTopY + 22}
                    stroke={palette.writingBaseline}
                    strokeWidth={1.2}
                  />

                  <text
                    x={matZoneLeft + 2}
                    y={storyTopY + 52}
                    fill={palette.ink}
                    fontFamily={FONT_SANS}
                    fontSize={12}
                    fontWeight={700}
                    dominantBaseline="alphabetic"
                  >
                    {displayStoryPrompt}
                  </text>

                  {/* Two Primary-Grade Handwriting Strips */}
                  {[storyTopY + 90, storyTopY + 132].map((baselineY) => (
                    <g key={baselineY}>
                      <line
                        x1={matZoneLeft + 2}
                        y1={baselineY - 24}
                        x2={matZoneLeft + matZoneWidth - 2}
                        y2={baselineY - 24}
                        stroke={palette.writingMidline}
                        strokeWidth={0.7}
                      />
                      <line
                        x1={matZoneLeft + 2}
                        y1={baselineY - 12}
                        x2={matZoneLeft + matZoneWidth - 2}
                        y2={baselineY - 12}
                        stroke={palette.writingMidline}
                        strokeWidth={0.85}
                        strokeDasharray="4 3"
                      />
                      <line
                        x1={matZoneLeft + 2}
                        y1={baselineY}
                        x2={matZoneLeft + matZoneWidth - 2}
                        y2={baselineY}
                        stroke={palette.writingBaseline}
                        strokeWidth={1.2}
                      />
                    </g>
                  ))}
                </g>
              )}

              {/* Conditional Centered Free-Tier Watermark (NEVER on Pro themes or Pro tier) */}
              {showFreeWatermark ? (
                <text
                  x={centerX}
                  y={footerY}
                  fill="#8C95A4"
                  fontFamily={FONT_SANS}
                  fontSize={8}
                  fontWeight={400}
                  letterSpacing={0.4}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  PrintReadyTool.com
                </text>
              ) : null}

              {/* Right-aligned Page Indicator when Page 2 Glue Mat is enabled */}
              {pageCount > 1 ? (
                <text
                  x={widthPt - 44}
                  y={footerY}
                  fill={palette.mutedText}
                  fontFamily={FONT_SANS}
                  fontSize={8}
                  fontWeight={600}
                  textAnchor="end"
                  dominantBaseline="alphabetic"
                >
                  {isGlueMat
                    ? `Glue Mat · Page ${pageNumber} of ${pageCount}`
                    : `Cut-Out Sheet · Page ${pageNumber} of ${pageCount}`}
                </text>
              ) : null}
            </svg>
          </div>
        );
      })}
    </>
  );
}
