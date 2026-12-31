import React from 'react';
import type {
  AccessoryStyle,
  ArmStyle,
  BannerAccentId,
  HeadStyle,
  LegStyle,
  TopperStyle,
  TorsoStyle,
} from '../types/print';
import type { MonsterPalette } from '../utils/monsterCatalog';

interface PartProps {
  x: number;
  y: number;
  scale?: number;
  palette: MonsterPalette;
  showCutLines: boolean;
}

const CUT_DASH = '4.2 3.2';

/**
 * Decorative pure-vector silhouettes flanking the tilted banner (bats, stars, or spiders).
 */
export function BannerAccents({
  accent,
  x,
  y,
  palette,
}: {
  accent: BannerAccentId;
  x: number;
  y: number;
  palette: MonsterPalette;
}) {
  if (accent === 'none') {
    return null;
  }

  if (accent === 'bats') {
    return (
      <g>
        {/* Upper bat hovering above top-left of banner */}
        <g transform={`translate(${(x + 12).toFixed(1)}, ${(y - 24).toFixed(1)}) rotate(6)`}>
          <path
            d="M34 15 C28 9 20 8 15 11 C13 7 8 6 2 10 C8 12 10 17 8 22 C13 18 19 18 24 21 C26 19 29 19 31 21 C34 25 36 25 38 21 C40 19 43 19 45 21 C50 18 56 18 61 22 C59 17 61 12 67 10 C61 6 56 7 54 11 C49 8 41 9 35 15 L37 11 L35 13 L33 11 Z"
            fill={palette.accentGlyphFill}
            stroke={palette.accentGlyphStroke}
            strokeWidth={palette.isColoring ? 1.5 : 0.8}
            strokeLinejoin="round"
          />
        </g>
        {/* Smaller bat perched on lower-left banner edge */}
        <g transform={`translate(${(x - 10).toFixed(1)}, ${(y + 22).toFixed(1)}) rotate(-20) scale(0.76)`}>
          <path
            d="M34 15 C28 9 20 8 15 11 C13 7 8 6 2 10 C8 12 10 17 8 22 C13 18 19 18 24 21 C26 19 29 19 31 21 C34 25 36 25 38 21 C40 19 43 19 45 21 C50 18 56 18 61 22 C59 17 61 12 67 10 C61 6 56 7 54 11 C49 8 41 9 35 15 L37 11 L35 13 L33 11 Z"
            fill={palette.accentGlyphFill}
            stroke={palette.accentGlyphStroke}
            strokeWidth={palette.isColoring ? 1.8 : 0.8}
            strokeLinejoin="round"
          />
        </g>
      </g>
    );
  }

  if (accent === 'stars') {
    const starPath =
      'M16 2 L19.8 11 L29.5 11.8 L22 18.2 L24.3 27.8 L16 22.6 L7.7 27.8 L10 18.2 L2.5 11.8 L12.2 11 Z';
    return (
      <g>
        <g transform={`translate(${(x + 14).toFixed(1)}, ${(y - 26).toFixed(1)}) rotate(-12) scale(1.05)`}>
          <path
            d={starPath}
            fill={palette.isColoring ? '#FFFFFF' : palette.patch}
            stroke={palette.ink}
            strokeWidth={1.6}
            strokeLinejoin="round"
          />
        </g>
        <g transform={`translate(${(x - 6).toFixed(1)}, ${(y + 16).toFixed(1)}) rotate(16) scale(0.75)`}>
          <path
            d={starPath}
            fill={palette.isColoring ? '#FFFFFF' : palette.skin}
            stroke={palette.ink}
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
        </g>
      </g>
    );
  }

  // Friendly spiders
  return (
    <g>
      <g transform={`translate(${(x + 18).toFixed(1)}, ${(y - 26).toFixed(1)})`}>
        <line x1={18} y1={-6} x2={18} y2={12} stroke={palette.ink} strokeWidth={1.2} />
        <path
          d="M11 16 L3 12 M10 19 L2 19 M11 22 L4 26 M25 16 L33 12 M26 19 L34 19 M25 22 L32 26"
          fill="none"
          stroke={palette.ink}
          strokeWidth={1.6}
          strokeLinecap="round"
        />
        <circle
          cx={18}
          cy={18}
          r={7.5}
          fill={palette.accentGlyphFill}
          stroke={palette.ink}
          strokeWidth={1.6}
        />
        <circle cx={15.5} cy={17} r={1.8} fill="#FFFFFF" stroke={palette.ink} strokeWidth={0.8} />
        <circle cx={20.5} cy={17} r={1.8} fill="#FFFFFF" stroke={palette.ink} strokeWidth={0.8} />
        <circle cx={15.5} cy={17.2} r={0.8} fill={palette.ink} />
        <circle cx={20.5} cy={17.2} r={0.8} fill={palette.ink} />
      </g>
      <g transform={`translate(${(x - 4).toFixed(1)}, ${(y + 18).toFixed(1)}) scale(0.78)`}>
        <path
          d="M11 16 L3 12 M10 19 L2 19 M11 22 L4 26 M25 16 L33 12 M26 19 L34 19 M25 22 L32 26"
          fill="none"
          stroke={palette.ink}
          strokeWidth={1.8}
          strokeLinecap="round"
        />
        <circle
          cx={18}
          cy={18}
          r={7.5}
          fill={palette.accentGlyphFill}
          stroke={palette.ink}
          strokeWidth={1.8}
        />
        <circle cx={15.5} cy={17} r={1.8} fill="#FFFFFF" stroke={palette.ink} strokeWidth={0.8} />
        <circle cx={20.5} cy={17} r={1.8} fill="#FFFFFF" stroke={palette.ink} strokeWidth={0.8} />
        <circle cx={15.5} cy={17.2} r={0.8} fill={palette.ink} />
        <circle cx={20.5} cy={17.2} r={0.8} fill={palette.ink} />
      </g>
    </g>
  );
}

/**
 * Topper / Hair piece (local box: 0..204 x 0..76)
 */
export function MonsterTopper({
  style,
  x,
  y,
  scale = 1,
  palette,
  showCutLines,
}: PartProps & { style: TopperStyle }) {
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale.toFixed(3)})`}>
      {style === 'frank-hair' ? (
        <>
          {showCutLines ? (
            <path
              d="M7 66 C10 22 44 4 102 4 C160 4 194 22 197 66 C191 69 183 62 175 56 C168 65 159 70 150 68 C144 62 138 58 131 65 C122 72 111 72 103 63 C95 72 82 72 72 64 C63 72 50 72 42 63 C34 69 24 68 18 58 C13 64 10 68 7 66 Z"
              fill="none"
              stroke={palette.cutLine}
              strokeWidth={1.15}
              strokeDasharray={CUT_DASH}
              strokeLinejoin="round"
            />
          ) : null}
          <path
            d="M14 59 C17 26 47 10 102 10 C157 10 187 26 190 59 C182 54 176 48 169 44 C166 53 161 60 153 62 C148 56 144 50 139 46 C135 56 129 63 120 64 C115 58 111 52 107 47 C102 58 95 65 86 65 C82 59 79 52 75 47 C68 58 59 64 50 64 C47 57 44 51 41 46 C34 55 26 60 19 60 C17 58 15 58 14 59 Z"
            fill={palette.hair}
            stroke={palette.ink}
            strokeWidth={2.2}
            strokeLinejoin="round"
          />
        </>
      ) : style === 'monster-horns' ? (
        <>
          {showCutLines ? (
            <path
              d="M18 68 C6 40 16 8 48 4 C64 2 74 14 78 28 C89 22 115 22 126 28 C130 14 140 2 156 4 C188 8 198 40 186 68 C166 72 144 68 128 62 C110 66 94 66 76 62 C60 68 38 72 18 68 Z"
              fill="none"
              stroke={palette.cutLine}
              strokeWidth={1.15}
              strokeDasharray={CUT_DASH}
              strokeLinejoin="round"
            />
          ) : null}
          {/* Connecting fluffy fur brow strip */}
          <path
            d="M46 58 C56 38 74 32 102 32 C130 32 148 38 158 58 C142 54 128 60 114 56 C106 60 98 60 90 56 C76 60 62 54 46 58 Z"
            fill={palette.hair}
            stroke={palette.ink}
            strokeWidth={2.1}
            strokeLinejoin="round"
          />
          {/* Left curved horn */}
          <path
            d="M64 56 C32 56 16 38 24 14 C31 8 43 10 44 16 C40 28 50 38 70 40 Z"
            fill={palette.patch}
            stroke={palette.ink}
            strokeWidth={2.2}
            strokeLinejoin="round"
          />
          <path
            d="M27 25 Q35 28 43 24 M34 39 Q44 41 53 35"
            fill="none"
            stroke={palette.ink}
            strokeWidth={1.7}
            strokeLinecap="round"
          />
          {/* Right curved horn */}
          <path
            d="M140 56 C172 56 188 38 180 14 C173 8 161 10 160 16 C164 28 154 38 134 40 Z"
            fill={palette.patch}
            stroke={palette.ink}
            strokeWidth={2.2}
            strokeLinejoin="round"
          />
          <path
            d="M177 25 Q169 28 161 24 M170 39 Q160 41 151 35"
            fill="none"
            stroke={palette.ink}
            strokeWidth={1.7}
            strokeLinecap="round"
          />
        </>
      ) : style === 'spiky-mohawk' ? (
        <>
          {showCutLines ? (
            <path
              d="M16 64 L34 18 L60 32 L80 6 L102 24 L124 6 L144 32 L170 18 L188 64 C160 72 132 68 102 70 C72 68 44 72 16 64 Z"
              fill="none"
              stroke={palette.cutLine}
              strokeWidth={1.15}
              strokeDasharray={CUT_DASH}
              strokeLinejoin="round"
            />
          ) : null}
          <path
            d="M24 58 L38 26 L62 40 L82 14 L102 34 L122 14 L142 40 L166 26 L180 58 C162 63 142 56 126 62 C112 56 92 56 78 62 C62 56 42 63 24 58 Z"
            fill={palette.hair}
            stroke={palette.ink}
            strokeWidth={2.2}
            strokeLinejoin="round"
          />
          {/* Subtle streak highlight */}
          <path
            d="M84 26 L94 42 M120 26 L110 42"
            fill="none"
            stroke={palette.isColoring ? palette.ink : palette.patch}
            strokeWidth={2.2}
            strokeLinecap="round"
          />
        </>
      ) : (
        /* Silly Antennae */
        <>
          {showCutLines ? (
            <path
              d="M36 66 C34 48 48 40 54 34 C40 28 38 6 56 4 C74 2 80 20 72 32 C84 30 120 30 132 32 C124 20 130 2 148 4 C166 6 164 28 150 34 C156 40 170 48 168 66 C140 72 64 72 36 66 Z"
              fill="none"
              stroke={palette.cutLine}
              strokeWidth={1.15}
              strokeDasharray={CUT_DASH}
              strokeLinejoin="round"
            />
          ) : null}
          {/* Left stalk + bobble */}
          <path
            d="M72 52 Q62 34 58 20"
            fill="none"
            stroke={palette.ink}
            strokeWidth={5.5}
            strokeLinecap="round"
          />
          <path
            d="M72 52 Q62 34 58 20"
            fill="none"
            stroke={palette.skin}
            strokeWidth={2.5}
            strokeLinecap="round"
          />
          <circle
            cx={56}
            cy={18}
            r={11}
            fill={palette.patch}
            stroke={palette.ink}
            strokeWidth={2.2}
          />
          {/* Right stalk + bobble */}
          <path
            d="M132 52 Q142 34 146 20"
            fill="none"
            stroke={palette.ink}
            strokeWidth={5.5}
            strokeLinecap="round"
          />
          <path
            d="M132 52 Q142 34 146 20"
            fill="none"
            stroke={palette.skin}
            strokeWidth={2.5}
            strokeLinecap="round"
          />
          <circle
            cx={148}
            cy={18}
            r={11}
            fill={palette.patch}
            stroke={palette.ink}
            strokeWidth={2.2}
          />
          {/* Center hair tuft base */}
          <path
            d="M44 60 C52 44 74 39 102 39 C130 39 152 44 160 60 C140 65 64 65 44 60 Z"
            fill={palette.skin}
            stroke={palette.ink}
            strokeWidth={2.2}
            strokeLinejoin="round"
          />
          <path
            d="M84 52 Q102 45 120 52"
            fill="none"
            stroke={palette.ink}
            strokeWidth={1.6}
            strokeLinecap="round"
          />
        </>
      )}
    </g>
  );
}

/**
 * Monster Head with Ears & Customizable Facial Expression (local box: 0..216 x 0..176)
 */
export function MonsterHead({
  style,
  x,
  y,
  scale = 1,
  palette,
  showCutLines,
}: PartProps & { style: HeadStyle }) {
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale.toFixed(3)})`}>
      {/* Outer scissor-cut dashed halo wrapping head & ears */}
      {showCutLines ? (
        <path
          d="M27 72 C27 28 54 6 108 6 C162 6 189 28 189 72 C205 68 214 82 211 102 C209 120 198 128 186 124 C178 156 150 172 108 172 C66 172 38 156 30 124 C18 128 7 120 5 102 C2 82 11 68 27 72 Z"
          fill="none"
          stroke={palette.cutLine}
          strokeWidth={1.15}
          strokeDasharray={CUT_DASH}
          strokeLinejoin="round"
        />
      ) : null}

      {/* Left Ear */}
      <path
        d="M36 84 C18 76 8 88 12 104 C15 117 26 122 36 116 Z"
        fill={palette.skin}
        stroke={palette.ink}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      <path
        d="M30 92 C22 90 18 98 22 105 C24 108 27 109 30 107"
        fill="none"
        stroke={palette.ink}
        strokeWidth={1.6}
        strokeLinecap="round"
      />

      {/* Right Ear */}
      <path
        d="M180 84 C198 76 208 88 204 104 C201 117 190 122 180 116 Z"
        fill={palette.skin}
        stroke={palette.ink}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      <path
        d="M186 92 C194 90 198 98 194 105 C192 108 189 109 186 107"
        fill="none"
        stroke={palette.ink}
        strokeWidth={1.6}
        strokeLinecap="round"
      />

      {/* Head Silhouette (Classic boxy-rounded Frankenstein proportions) */}
      <path
        d="M34 62 C34 25 56 12 108 12 C160 12 182 25 182 62 L182 104 C182 145 154 166 108 166 C62 166 34 145 34 104 Z"
        fill={palette.skin}
        stroke={palette.ink}
        strokeWidth={2.4}
        strokeLinejoin="round"
      />

      {style === 'frank-smile' ? (
        <>
          {/* Forehead stitch scar */}
          <path
            d="M35 55 Q108 63 181 55"
            fill="none"
            stroke={palette.ink}
            strokeWidth={1.7}
            strokeLinecap="round"
          />
          {[52, 72, 92, 112, 132, 152, 170].map((sx) => (
            <line
              key={sx}
              x1={sx}
              y1={53.5}
              x2={sx}
              y2={63.5}
              stroke={palette.ink}
              strokeWidth={1.55}
              strokeLinecap="round"
            />
          ))}

          {/* Thick Rectangular Eyebrows */}
          <rect
            x={50}
            y={71}
            width={44}
            height={12}
            rx={3}
            fill={palette.ink}
          />
          <rect
            x={122}
            y={71}
            width={44}
            height={12}
            rx={3}
            fill={palette.ink}
          />

          {/* Left Eye (droopy friendly half-lid) */}
          <circle
            cx={76}
            cy={101}
            r={14.5}
            fill="#FFFFFF"
            stroke={palette.ink}
            strokeWidth={2}
          />
          <circle cx={77} cy={102.5} r={8.2} fill={palette.ink} />
          <circle cx={79.5} cy={99.5} r={2.2} fill="#FFFFFF" />
          {/* Upper eyelid cover */}
          <path
            d="M61.5 96 A14.5 14.5 0 0 1 90.5 96 Z"
            fill={palette.skin}
            stroke={palette.ink}
            strokeWidth={2}
            strokeLinejoin="round"
          />

          {/* Right Eye (droopy friendly half-lid) */}
          <circle
            cx={140}
            cy={101}
            r={14.5}
            fill="#FFFFFF"
            stroke={palette.ink}
            strokeWidth={2}
          />
          <circle cx={139} cy={102.5} r={8.2} fill={palette.ink} />
          <circle cx={141.5} cy={99.5} r={2.2} fill="#FFFFFF" />
          <path
            d="M125.5 96 A14.5 14.5 0 0 1 154.5 96 Z"
            fill={palette.skin}
            stroke={palette.ink}
            strokeWidth={2}
            strokeLinejoin="round"
          />

          {/* Cute Nose Arc */}
          <path
            d="M97 121 Q108 109 119 121"
            fill="none"
            stroke={palette.ink}
            strokeWidth={2.1}
            strokeLinecap="round"
          />

          {/* Friendly Stitched Smile + 3 Quirky Teeth */}
          <path
            d="M72 132 Q108 152 144 132"
            fill="none"
            stroke={palette.ink}
            strokeWidth={2.2}
            strokeLinecap="round"
          />
          <polygon
            points="84,137 92,140 89,149 81,146"
            fill="#FFFFFF"
            stroke={palette.ink}
            strokeWidth={1.7}
            strokeLinejoin="round"
          />
          <polygon
            points="96,141 104,142.5 103,150.5 95,149"
            fill="#FFFFFF"
            stroke={palette.ink}
            strokeWidth={1.7}
            strokeLinejoin="round"
          />
          <polygon
            points="122,141.5 130,139.5 132,148 124,150"
            fill="#FFFFFF"
            stroke={palette.ink}
            strokeWidth={1.7}
            strokeLinejoin="round"
          />
        </>
      ) : style === 'cyclops-grin' ? (
        <>
          {/* Arched eyebrow */}
          <path
            d="M72 44 Q108 26 144 44"
            fill="none"
            stroke={palette.ink}
            strokeWidth={7}
            strokeLinecap="round"
          />
          {/* Giant Single Cyclops Eye */}
          <circle
            cx={108}
            cy={78}
            r={30}
            fill="#FFFFFF"
            stroke={palette.ink}
            strokeWidth={2.4}
          />
          <circle
            cx={108}
            cy={79}
            r={17}
            fill={palette.eyeIris}
            stroke={palette.ink}
            strokeWidth={1.8}
          />
          <circle cx={108} cy={79} r={9.5} fill={palette.ink} />
          <circle cx={114} cy={73} r={4} fill="#FFFFFF" />
          {/* Cute button nose */}
          <ellipse cx={108} cy={116} rx={5.5} ry={3.2} fill={palette.ink} />
          {/* Big Happy Open Grin */}
          <path
            d="M68 125 Q108 156 148 125 Q108 134 68 125 Z"
            fill={palette.ink}
            stroke={palette.ink}
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <rect
            x={94}
            y={128}
            width={11}
            height={9}
            rx={1.5}
            fill="#FFFFFF"
            stroke={palette.ink}
            strokeWidth={1.5}
          />
          <rect
            x={111}
            y={128}
            width={11}
            height={9}
            rx={1.5}
            fill="#FFFFFF"
            stroke={palette.ink}
            strokeWidth={1.5}
          />
        </>
      ) : style === 'vampire-fangs' ? (
        <>
          {/* Widow's peak hairline detail */}
          <path
            d="M52 24 L108 42 L164 24"
            fill="none"
            stroke={palette.ink}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Angled playful eyebrows */}
          <path
            d="M52 68 L90 76"
            fill="none"
            stroke={palette.ink}
            strokeWidth={6}
            strokeLinecap="round"
          />
          <path
            d="M164 68 L126 76"
            fill="none"
            stroke={palette.ink}
            strokeWidth={6}
            strokeLinecap="round"
          />
          {/* Bright Wide Eyes */}
          <circle cx={76} cy={96} r={14} fill="#FFFFFF" stroke={palette.ink} strokeWidth={2.2} />
          <circle cx={78} cy={97} r={7.5} fill={palette.ink} />
          <circle cx={80.5} cy={94} r={2.6} fill="#FFFFFF" />
          <circle cx={140} cy={96} r={14} fill="#FFFFFF" stroke={palette.ink} strokeWidth={2.2} />
          <circle cx={138} cy={97} r={7.5} fill={palette.ink} />
          <circle cx={140.5} cy={94} r={2.6} fill="#FFFFFF" />
          {/* Nose */}
          <path
            d="M101 116 Q108 109 115 116"
            fill="none"
            stroke={palette.ink}
            strokeWidth={2}
            strokeLinecap="round"
          />
          {/* Smile with Cute Fangs */}
          <path
            d="M72 128 Q108 148 144 128"
            fill="none"
            stroke={palette.ink}
            strokeWidth={2.4}
            strokeLinecap="round"
          />
          <polygon
            points="82,133 93,136 86,149"
            fill="#FFFFFF"
            stroke={palette.ink}
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
          <polygon
            points="134,133 123,136 130,149"
            fill="#FFFFFF"
            stroke={palette.ink}
            strokeWidth={1.8}
            strokeLinejoin="round"
          />
        </>
      ) : (
        /* Googly Smile */
        <>
          {/* Wavy playful brows */}
          <path
            d="M52 60 Q72 48 92 60"
            fill="none"
            stroke={palette.ink}
            strokeWidth={4.5}
            strokeLinecap="round"
          />
          <path
            d="M126 56 Q144 46 162 56"
            fill="none"
            stroke={palette.ink}
            strokeWidth={4.5}
            strokeLinecap="round"
          />
          {/* Big Left Eye + Smaller Right Eye */}
          <circle cx={75} cy={90} r={18} fill="#FFFFFF" stroke={palette.ink} strokeWidth={2.2} />
          <circle cx={81} cy={91} r={8.5} fill={palette.ink} />
          <circle cx={83.5} cy={87.5} r={2.8} fill="#FFFFFF" />

          <circle cx={140} cy={92} r={13} fill="#FFFFFF" stroke={palette.ink} strokeWidth={2.2} />
          <circle cx={136} cy={90} r={6.5} fill={palette.ink} />
          <circle cx={138} cy={87.5} r={2.2} fill="#FFFFFF" />

          {/* Cheek freckles */}
          <circle cx={52} cy={118} r={2} fill={palette.ink} />
          <circle cx={59} cy={123} r={2} fill={palette.ink} />
          <circle cx={164} cy={118} r={2} fill={palette.ink} />
          <circle cx={157} cy={123} r={2} fill={palette.ink} />

          {/* Goofy Smile + Tongue */}
          <path
            d="M70 128 Q108 152 146 128"
            fill="none"
            stroke={palette.ink}
            strokeWidth={2.4}
            strokeLinecap="round"
          />
          <path
            d="M100 139 C100 154 118 154 118 139 Z"
            fill={palette.tongue}
            stroke={palette.ink}
            strokeWidth={1.9}
            strokeLinejoin="round"
          />
          <line x1={109} y1={140} x2={109} y2={148} stroke={palette.ink} strokeWidth={1.4} strokeLinecap="round" />
        </>
      )}
    </g>
  );
}

/**
 * Left Arm (Hanging straight down, slight natural tilt — local box: 0..108 x 0..216)
 */
export function MonsterLeftArm({
  style,
  x,
  y,
  scale = 1,
  palette,
  showCutLines,
}: PartProps & { style: ArmStyle }) {
  return (
    <g
      transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(-4, 54, 108) scale(${scale.toFixed(3)})`}
    >
      {/* Continuous dashed scissor-cut outline */}
      {showCutLines ? (
        <path
          d="M12 34 C12 8 34 2 54 2 C74 2 94 12 94 34 L94 152 C94 162 92 172 88 184 C84 198 74 206 62 208 C48 212 34 208 28 198 C16 196 10 184 16 168 L14 152 Z"
          fill="none"
          stroke={palette.cutLine}
          strokeWidth={1.15}
          strokeDasharray={CUT_DASH}
          strokeLinejoin="round"
        />
      ) : null}

      {/* Hand pointing downward */}
      <path
        d="M32 152 L78 152 L82 174 C84 184 78 191 72 189 C70 198 62 202 56 196 C52 204 42 204 39 194 C35 196 30 192 32 182 L27 186 C20 190 14 183 19 175 L30 164 Z"
        fill={palette.skin}
        stroke={palette.ink}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      {/* Finger separation lines */}
      <path
        d="M44 176 L41 193 M56 177 L56 195 M68 175 L71 189"
        fill="none"
        stroke={palette.ink}
        strokeWidth={1.6}
        strokeLinecap="round"
      />

      {style === 'furry-arms' ? (
        <>
          {/* Fluffy monster arm */}
          <path
            d="M22 36 C22 16 38 10 54 10 C70 10 86 16 86 36 L88 58 L83 66 L89 78 L83 88 L88 102 L83 114 L87 132 L85 154 L23 154 L20 130 L25 118 L19 102 L25 90 L19 74 L25 62 Z"
            fill={palette.skin}
            stroke={palette.ink}
            strokeWidth={2.3}
            strokeLinejoin="round"
          />
          {/* Striped wristband */}
          <rect
            x={23}
            y={136}
            width={62}
            height={18}
            rx={4}
            fill={palette.patch}
            stroke={palette.ink}
            strokeWidth={2.1}
          />
          <line x1={24} y1={145} x2={84} y2={145} stroke={palette.ink} strokeWidth={1.6} />
        </>
      ) : (
        <>
          {/* Main Sleeve */}
          <path
            d="M22 36 C22 16 38 10 54 10 C70 10 86 16 86 36 L86 150 C86 155 82 158 76 158 L32 158 C26 158 22 155 22 150 Z"
            fill={palette.jacket}
            stroke={palette.ink}
            strokeWidth={2.3}
            strokeLinejoin="round"
          />

          {style === 'patched-sleeves' ? (
            <>
              {/* Big stitched patch on right side */}
              <polygon
                points="58,72 86,67 86,104 61,109"
                fill={palette.patch}
                stroke={palette.ink}
                strokeWidth={2}
                strokeLinejoin="round"
              />
              <line x1={54} y1={91} x2={65} y2={89} stroke={palette.ink} strokeWidth={1.7} strokeLinecap="round" />
              <line x1={55} y1={97} x2={66} y2={95} stroke={palette.ink} strokeWidth={1.7} strokeLinecap="round" />
              <line x1={74} y1={101} x2={76} y2={112} stroke={palette.ink} strokeWidth={1.7} strokeLinecap="round" />

              {/* Small stitched patch on lower-left */}
              <polygon
                points="22,115 34,116 33,134 22,135"
                fill={palette.patch}
                stroke={palette.ink}
                strokeWidth={2}
                strokeLinejoin="round"
              />
              <line x1={29} y1={122} x2={37} y2={122} stroke={palette.ink} strokeWidth={1.5} strokeLinecap="round" />
              <line x1={29} y1={127} x2={37} y2={127} stroke={palette.ink} strokeWidth={1.5} strokeLinecap="round" />
            </>
          ) : (
            /* Striped Sweater Sleeve */
            <>
              {[42, 72, 102, 130].map((sy) => (
                <rect
                  key={sy}
                  x={22}
                  y={sy}
                  width={64}
                  height={14}
                  fill={palette.patch}
                  stroke={palette.ink}
                  strokeWidth={1.9}
                />
              ))}
            </>
          )}
        </>
      )}
    </g>
  );
}

/**
 * Right Arm (Bent elbow waving hand up — local box: 0..136 x 0..226)
 */
export function MonsterRightArm({
  style,
  x,
  y,
  scale = 1,
  palette,
  showCutLines,
}: PartProps & { style: ArmStyle }) {
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale.toFixed(3)})`}>
      {/* Continuous dashed scissor-cut outline */}
      {showCutLines ? (
        <path
          d="M14 44 C12 22 24 8 42 8 C54 6 66 10 72 22 C84 20 96 32 88 48 L82 60 C88 66 90 78 86 92 L82 114 L122 172 C134 190 124 214 104 220 C86 226 70 218 58 202 L16 146 C10 136 10 122 12 104 L16 66 Z"
          fill="none"
          stroke={palette.cutLine}
          strokeWidth={1.15}
          strokeDasharray={CUT_DASH}
          strokeLinejoin="round"
        />
      ) : null}

      {/* Waving hand pointing up */}
      <path
        d="M26 74 L22 36 C21 26 29 22 34 28 L35 20 C36 13 45 13 46 21 L49 18 C52 12 60 15 59 24 L61 24 C65 18 72 23 68 33 L64 46 L72 37 C79 31 86 38 80 47 L66 68 L64 76 Z"
        fill={palette.skin}
        stroke={palette.ink}
        strokeWidth={2.2}
        strokeLinejoin="round"
      />
      <path
        d="M35 28 L36 46 M47 22 L47 45 M58 26 L56 46"
        fill="none"
        stroke={palette.ink}
        strokeWidth={1.6}
        strokeLinecap="round"
      />

      {style === 'furry-arms' ? (
        <>
          <path
            d="M20 72 C20 66 36 62 56 62 C70 62 78 66 76 78 L72 116 L112 176 C122 192 114 208 100 212 C86 216 74 210 64 196 L24 140 C18 130 17 116 19 96 Z"
            fill={palette.skin}
            stroke={palette.ink}
            strokeWidth={2.3}
            strokeLinejoin="round"
          />
          <rect
            x={20}
            y={64}
            width={56}
            height={17}
            rx={4}
            fill={palette.patch}
            stroke={palette.ink}
            strokeWidth={2.1}
          />
          <line x1={21} y1={72.5} x2={75} y2={72.5} stroke={palette.ink} strokeWidth={1.6} />
        </>
      ) : (
        <>
          {/* Bent Sleeve */}
          <path
            d="M20 72 C20 65 36 61 56 61 C71 61 78 66 76 78 L72 116 L112 176 C122 192 114 208 100 212 C86 216 74 210 64 196 L24 140 C18 130 17 116 19 96 Z"
            fill={palette.jacket}
            stroke={palette.ink}
            strokeWidth={2.3}
            strokeLinejoin="round"
          />

          {style === 'patched-sleeves' ? (
            <>
              {/* Upper-left stitched patch */}
              <polygon
                points="20,76 41,72 41,116 19,120"
                fill={palette.patch}
                stroke={palette.ink}
                strokeWidth={2}
                strokeLinejoin="round"
              />
              <line x1={35} y1={89} x2={47} y2={88} stroke={palette.ink} strokeWidth={1.7} strokeLinecap="round" />
              <line x1={35} y1={95} x2={47} y2={94} stroke={palette.ink} strokeWidth={1.7} strokeLinecap="round" />
              <line x1={28} y1={112} x2={28} y2={124} stroke={palette.ink} strokeWidth={1.7} strokeLinecap="round" />

              {/* Lower-right stitched patch */}
              <polygon
                points="78,162 94,149 108,168 92,180"
                fill={palette.patch}
                stroke={palette.ink}
                strokeWidth={2}
                strokeLinejoin="round"
              />
              <line x1={76} y1={154} x2={86} y2={163} stroke={palette.ink} strokeWidth={1.7} strokeLinecap="round" />
              <line x1={82} y1={174} x2={91} y2={182} stroke={palette.ink} strokeWidth={1.7} strokeLinecap="round" />
            </>
          ) : (
            /* Striped Sweater Sleeve */
            <>
              <polygon points="19,86 75,86 74,100 18,100" fill={palette.patch} stroke={palette.ink} strokeWidth={1.9} />
              <polygon points="22,120 75,114 83,128 30,136" fill={palette.patch} stroke={palette.ink} strokeWidth={1.9} />
              <polygon points="46,162 95,148 103,162 55,176" fill={palette.patch} stroke={palette.ink} strokeWidth={1.9} />
            </>
          )}
        </>
      )}
    </g>
  );
}

/**
 * Pants & Shoes / Monster Legs (local box: 0..244 x 0..286)
 */
export function MonsterLegs({
  style,
  x,
  y,
  scale = 1,
  palette,
  showCutLines,
}: PartProps & { style: LegStyle }) {
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale.toFixed(3)})`}>
      {/* Continuous dashed scissor-cut outline */}
      {showCutLines ? (
        <path
          d="M46 6 L198 6 C214 26 220 56 220 96 L218 206 C230 220 236 244 234 276 L10 276 C8 244 14 220 26 206 L24 96 C24 56 30 26 46 6 Z"
          fill="none"
          stroke={palette.cutLine}
          strokeWidth={1.15}
          strokeDasharray={CUT_DASH}
          strokeLinejoin="round"
        />
      ) : null}

      {style === 'monster-boots' ? (
        <>
          {/* Shorts */}
          <path
            d="M52 14 L192 14 C205 32 212 58 212 96 L212 148 L138 148 L132 104 L112 104 L106 148 L32 148 L32 96 C32 58 39 32 52 14 Z"
            fill={palette.pants}
            stroke={palette.ink}
            strokeWidth={2.4}
            strokeLinejoin="round"
          />
          {/* Shorts patch */}
          <rect
            x={42}
            y={72}
            width={28}
            height={36}
            rx={2}
            fill={palette.patch}
            stroke={palette.ink}
            strokeWidth={2}
          />
          <line x1={38} y1={85} x2={48} y2={85} stroke={palette.ink} strokeWidth={1.6} strokeLinecap="round" />
          <line x1={38} y1={93} x2={48} y2={93} stroke={palette.ink} strokeWidth={1.6} strokeLinecap="round" />
          {/* Monster legs */}
          <rect x={44} y={148} width={54} height={68} fill={palette.skin} stroke={palette.ink} strokeWidth={2.3} />
          <rect x={146} y={148} width={54} height={68} fill={palette.skin} stroke={palette.ink} strokeWidth={2.3} />
          {/* Chunky Monster Feet with Claws */}
          <path
            d="M18 266 C18 228 38 214 70 214 C98 214 114 228 114 266 Z"
            fill={palette.skin}
            stroke={palette.ink}
            strokeWidth={2.4}
            strokeLinejoin="round"
          />
          <path
            d="M130 266 C130 228 146 214 174 214 C206 214 226 228 226 266 Z"
            fill={palette.skin}
            stroke={palette.ink}
            strokeWidth={2.4}
            strokeLinejoin="round"
          />
          {/* Cute Claws */}
          {[32, 54, 78, 152, 174, 198].map((cx) => (
            <path
              key={cx}
              d={`M${cx} 266 C${cx} 252 ${cx + 14} 252 ${cx + 14} 266 Z`}
              fill={palette.patch}
              stroke={palette.ink}
              strokeWidth={1.9}
              strokeLinejoin="round"
            />
          ))}
        </>
      ) : (
        <>
          {/* Full-length Trousers */}
          <path
            d="M52 14 L192 14 C205 32 212 58 212 96 L208 212 L134 212 L134 102 L110 102 L110 212 L36 212 L32 96 C32 58 39 32 52 14 Z"
            fill={palette.pants}
            stroke={palette.ink}
            strokeWidth={2.4}
            strokeLinejoin="round"
          />
          {/* Fly/crotch seam accent */}
          <line x1={102} y1={102} x2={142} y2={102} stroke={palette.ink} strokeWidth={2.2} strokeLinecap="round" />

          {style === 'patched-pants' ? (
            <>
              {/* Left thigh orange patch */}
              <polygon
                points="34,88 64,90 62,136 33,134"
                fill={palette.patch}
                stroke={palette.ink}
                strokeWidth={2}
                strokeLinejoin="round"
              />
              <line x1={43} y1={82} x2={43} y2={95} stroke={palette.ink} strokeWidth={1.7} strokeLinecap="round" />
              <line x1={50} y1={82} x2={50} y2={95} stroke={palette.ink} strokeWidth={1.7} strokeLinecap="round" />
              <line x1={44} y1={129} x2={44} y2={142} stroke={palette.ink} strokeWidth={1.7} strokeLinecap="round" />
              <line x1={51} y1={129} x2={51} y2={142} stroke={palette.ink} strokeWidth={1.7} strokeLinecap="round" />

              {/* Right thigh orange patch */}
              <polygon
                points="182,72 211,74 210,108 180,106"
                fill={palette.patch}
                stroke={palette.ink}
                strokeWidth={2}
                strokeLinejoin="round"
              />
              <line x1={174} y1={84} x2={187} y2={84} stroke={palette.ink} strokeWidth={1.7} strokeLinecap="round" />
              <line x1={174} y1={91} x2={187} y2={91} stroke={palette.ink} strokeWidth={1.7} strokeLinecap="round" />
              <line x1={194} y1={101} x2={194} y2={113} stroke={palette.ink} strokeWidth={1.7} strokeLinecap="round" />
            </>
          ) : (
            /* Striped Trousers */
            <>
              <rect x={34} y={48} width={176} height={16} fill={palette.patch} stroke={palette.ink} strokeWidth={1.9} />
              <rect x={34} y={120} width={76} height={16} fill={palette.patch} stroke={palette.ink} strokeWidth={1.9} />
              <rect x={134} y={120} width={76} height={16} fill={palette.patch} stroke={palette.ink} strokeWidth={1.9} />
              <rect x={35} y={162} width={75} height={16} fill={palette.patch} stroke={palette.ink} strokeWidth={1.9} />
              <rect x={134} y={162} width={75} height={16} fill={palette.patch} stroke={palette.ink} strokeWidth={1.9} />
            </>
          )}

          {/* Rolled Pant Cuffs */}
          <rect
            x={30}
            y={198}
            width={86}
            height={22}
            rx={9}
            fill={palette.pants}
            stroke={palette.ink}
            strokeWidth={2.3}
          />
          <rect
            x={128}
            y={198}
            width={86}
            height={22}
            rx={9}
            fill={palette.pants}
            stroke={palette.ink}
            strokeWidth={2.3}
          />

          {/* Chunky Rounded Boots */}
          <path
            d="M16 266 C16 232 34 216 74 216 C106 216 122 228 122 252 L122 266 Z"
            fill={palette.shoe}
            stroke={palette.ink}
            strokeWidth={2.4}
            strokeLinejoin="round"
          />
          <path
            d="M122 252 C122 228 138 216 170 216 C210 216 228 232 228 266 L122 266 Z"
            fill={palette.shoe}
            stroke={palette.ink}
            strokeWidth={2.4}
            strokeLinejoin="round"
          />
          {/* Boot Sole Line */}
          <line x1={18} y1={259} x2={226} y2={259} stroke={palette.ink} strokeWidth={2} />

          {/* Sneaker Laces for Striped Style */}
          {style === 'striped-pants' ? (
            <>
              <line x1={62} y1={230} x2={86} y2={230} stroke={palette.ink} strokeWidth={2} strokeLinecap="round" />
              <line x1={58} y1={239} x2={84} y2={239} stroke={palette.ink} strokeWidth={2} strokeLinecap="round" />
              <line x1={158} y1={230} x2={182} y2={230} stroke={palette.ink} strokeWidth={2} strokeLinecap="round" />
              <line x1={160} y1={239} x2={186} y2={239} stroke={palette.ink} strokeWidth={2} strokeLinecap="round" />
            </>
          ) : null}
        </>
      )}
    </g>
  );
}

/**
 * Monster Torso / Jacket / Overalls (local box: 0..220 x 0..226)
 */
export function MonsterTorso({
  style,
  x,
  y,
  scale = 1,
  palette,
  showCutLines,
}: PartProps & { style: TorsoStyle }) {
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale.toFixed(3)})`}>
      {/* Continuous dashed scissor-cut outline */}
      {showCutLines ? (
        <path
          d="M52 6 L168 6 C198 12 212 36 214 78 L214 212 C188 220 160 220 138 218 L82 218 C60 220 32 220 6 212 L6 78 C8 36 22 12 52 6 Z"
          fill="none"
          stroke={palette.cutLine}
          strokeWidth={1.15}
          strokeDasharray={CUT_DASH}
          strokeLinejoin="round"
        />
      ) : null}

      {style === 'patched-jacket' ? (
        <>
          {/* Inner Shirt Panel */}
          <path
            d="M56 12 L164 12 L176 208 L44 208 Z"
            fill={palette.shirt}
            stroke={palette.ink}
            strokeWidth={2.2}
            strokeLinejoin="round"
          />

          {/* Orange Waist Belt */}
          <rect
            x={46}
            y={191}
            width={128}
            height={20}
            rx={3}
            fill={palette.belt}
            stroke={palette.ink}
            strokeWidth={2.2}
          />
          <rect
            x={87}
            y={184}
            width={46}
            height={30}
            rx={6}
            fill={palette.belt}
            stroke={palette.ink}
            strokeWidth={2.3}
          />

          {/* Left Jacket Panel with Lapel */}
          <path
            d="M54 14 C24 22 14 44 12 86 L12 204 C28 210 52 212 72 211 L72 62 C68 38 66 20 54 14 Z"
            fill={palette.jacket}
            stroke={palette.ink}
            strokeWidth={2.3}
            strokeLinejoin="round"
          />
          {/* Left Lapel Fold */}
          <path
            d="M54 16 L40 54 L60 66 L44 82 L72 106"
            fill="none"
            stroke={palette.ink}
            strokeWidth={2.1}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Left Hip Pocket + Stitch */}
          <path
            d="M24 142 C34 139 48 140 58 146 L55 162 C44 165 31 163 22 158 Z"
            fill={palette.jacket}
            stroke={palette.ink}
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <line x1={25} y1={149} x2={56} y2={152} stroke={palette.ink} strokeWidth={1.6} />
          <line x1={52} y1={157} x2={61} y2={165} stroke={palette.ink} strokeWidth={1.6} strokeLinecap="round" />

          {/* Left Corner Orange Patch */}
          <polygon
            points="12,175 34,179 31,208 12,204"
            fill={palette.patch}
            stroke={palette.ink}
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <line x1={26} y1={192} x2={37} y2={193} stroke={palette.ink} strokeWidth={1.6} strokeLinecap="round" />

          {/* Right Jacket Panel with Lapel */}
          <path
            d="M166 14 C196 22 206 44 208 86 L208 204 C192 210 168 212 148 211 L148 62 C152 38 154 20 166 14 Z"
            fill={palette.jacket}
            stroke={palette.ink}
            strokeWidth={2.3}
            strokeLinejoin="round"
          />
          {/* Right Lapel Fold */}
          <path
            d="M166 16 L180 54 L160 66 L176 82 L148 106"
            fill="none"
            stroke={palette.ink}
            strokeWidth={2.1}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Right Chest Pocket */}
          <path
            d="M166 86 Q180 90 194 86 L194 106 C194 114 166 114 166 106 Z"
            fill={palette.jacket}
            stroke={palette.ink}
            strokeWidth={2}
            strokeLinejoin="round"
          />
          {/* Right Hip Pocket + Stitches */}
          <path
            d="M196 142 C186 139 172 140 162 146 L165 162 C176 165 189 163 198 158 Z"
            fill={palette.jacket}
            stroke={palette.ink}
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <line x1={164} y1={152} x2={195} y2={149} stroke={palette.ink} strokeWidth={1.6} />
          <line x1={178} y1={158} x2={178} y2={167} stroke={palette.ink} strokeWidth={1.6} strokeLinecap="round" />
          <line x1={184} y1={158} x2={185} y2={167} stroke={palette.ink} strokeWidth={1.6} strokeLinecap="round" />

          {/* Right Corner Orange Patch */}
          <polygon
            points="208,175 186,179 189,208 208,204"
            fill={palette.patch}
            stroke={palette.ink}
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <line x1={183} y1={192} x2={194} y2={193} stroke={palette.ink} strokeWidth={1.6} strokeLinecap="round" />
        </>
      ) : style === 'cape-vest' ? (
        <>
          {/* Crisp Dress Shirt */}
          <path
            d="M48 16 L172 16 C196 24 206 46 206 86 L206 206 L14 206 L14 86 C14 46 24 24 48 16 Z"
            fill={palette.shirt}
            stroke={palette.ink}
            strokeWidth={2.3}
            strokeLinejoin="round"
          />
          {/* Scalloped Monster Vest */}
          <path
            d="M46 16 L84 16 L110 86 L136 16 L174 16 C194 26 204 48 204 86 L204 206 C188 198 172 206 156 206 C140 198 124 206 110 206 C96 206 80 198 64 206 C48 206 32 198 16 206 L16 86 C16 48 26 26 46 16 Z"
            fill={palette.jacket}
            stroke={palette.ink}
            strokeWidth={2.3}
            strokeLinejoin="round"
          />
          {/* Center V-seam & Buttons */}
          <line x1={110} y1={86} x2={110} y2={204} stroke={palette.ink} strokeWidth={2.1} />
          {[110, 142, 174].map((by) => (
            <circle
              key={by}
              cx={96}
              cy={by}
              r={6.5}
              fill={palette.patch}
              stroke={palette.ink}
              strokeWidth={1.9}
            />
          ))}
          {/* High Collar Flaps */}
          <polygon
            points="66,14 110,64 82,76 48,30"
            fill={palette.patch}
            stroke={palette.ink}
            strokeWidth={2}
            strokeLinejoin="round"
          />
          <polygon
            points="154,14 110,64 138,76 172,30"
            fill={palette.patch}
            stroke={palette.ink}
            strokeWidth={2}
            strokeLinejoin="round"
          />
        </>
      ) : (
        /* Pocket Overalls */
        <>
          {/* Striped Undershirt */}
          <path
            d="M46 16 L174 16 C196 24 206 46 206 86 L206 206 L14 206 L14 86 C14 46 24 24 46 16 Z"
            fill={palette.shirt}
            stroke={palette.ink}
            strokeWidth={2.3}
            strokeLinejoin="round"
          />
          <line x1={18} y1={52} x2={202} y2={52} stroke={palette.ink} strokeWidth={1.8} />
          <line x1={15} y1={82} x2={205} y2={82} stroke={palette.ink} strokeWidth={1.8} />
          <line x1={15} y1={112} x2={205} y2={112} stroke={palette.ink} strokeWidth={1.8} />

          {/* Overalls Bib + Straps */}
          <path
            d="M48 16 L76 16 L76 74 L144 74 L144 16 L172 16 L172 126 L206 126 L206 206 L14 206 L14 126 L48 126 Z"
            fill={palette.jacket}
            stroke={palette.ink}
            strokeWidth={2.3}
            strokeLinejoin="round"
          />
          {/* Big Overall Buttons */}
          <circle cx={62} cy={88} r={8.5} fill={palette.patch} stroke={palette.ink} strokeWidth={2} />
          <circle cx={158} cy={88} r={8.5} fill={palette.patch} stroke={palette.ink} strokeWidth={2} />
          {/* Big Center Stitched Pocket */}
          <path
            d="M78 112 L142 112 L142 152 C142 166 78 166 78 152 Z"
            fill={palette.patch}
            stroke={palette.ink}
            strokeWidth={2.1}
            strokeLinejoin="round"
          />
          <line x1={82} y1={124} x2={138} y2={124} stroke={palette.ink} strokeWidth={1.5} strokeDasharray="4 3" />
          {/* Waist seam */}
          <line x1={15} y1={182} x2={205} y2={182} stroke={palette.ink} strokeWidth={2} />
        </>
      )}
    </g>
  );
}

/**
 * Bottom Side Accessories — 2 individual small cut-out pieces (local box: 0..204 x 0..56)
 */
export function MonsterAccessories({
  style,
  x,
  y,
  scale = 1,
  palette,
  showCutLines,
}: PartProps & { style: AccessoryStyle }) {
  return (
    <g transform={`translate(${x.toFixed(1)}, ${y.toFixed(1)}) scale(${scale.toFixed(3)})`}>
      {style === 'neck-bolts' ? (
        <>
          {/* Left Neck Bolt */}
          {showCutLines ? (
            <path
              d="M4 12 C4 2 22 2 24 12 L52 14 C60 15 62 41 52 42 L24 44 C22 54 4 54 4 44 Z"
              fill="none"
              stroke={palette.cutLine}
              strokeWidth={1.15}
              strokeDasharray={CUT_DASH}
              strokeLinejoin="round"
            />
          ) : null}
          <path
            d="M10 12 C10 8 18 8 18 12 L18 20 L48 18 C54 18 54 38 48 38 L18 36 L18 44 C18 48 10 48 10 44 Z"
            fill={palette.bolt}
            stroke={palette.ink}
            strokeWidth={2.2}
            strokeLinejoin="round"
          />

          {/* Right Neck Bolt */}
          {showCutLines ? (
            <path
              d="M200 12 C200 2 182 2 180 12 L152 14 C144 15 142 41 152 42 L180 44 C182 54 200 54 200 44 Z"
              fill="none"
              stroke={palette.cutLine}
              strokeWidth={1.15}
              strokeDasharray={CUT_DASH}
              strokeLinejoin="round"
            />
          ) : null}
          <path
            d="M194 12 C194 8 186 8 186 12 L186 20 L156 18 C150 18 150 38 156 38 L186 36 L186 44 C186 48 194 48 194 44 Z"
            fill={palette.bolt}
            stroke={palette.ink}
            strokeWidth={2.2}
            strokeLinejoin="round"
          />
        </>
      ) : style === 'bowtie-bat' ? (
        <>
          {/* Left: Bowtie */}
          {showCutLines ? (
            <rect
              x={2}
              y={4}
              width={86}
              height={48}
              rx={16}
              fill="none"
              stroke={palette.cutLine}
              strokeWidth={1.15}
              strokeDasharray={CUT_DASH}
            />
          ) : null}
          <polygon
            points="12,12 44,26 12,44"
            fill={palette.patch}
            stroke={palette.ink}
            strokeWidth={2.2}
            strokeLinejoin="round"
          />
          <polygon
            points="78,12 46,26 78,44"
            fill={palette.patch}
            stroke={palette.ink}
            strokeWidth={2.2}
            strokeLinejoin="round"
          />
          <circle cx={45} cy={28} r={9} fill={palette.jacket} stroke={palette.ink} strokeWidth={2.2} />

          {/* Right: Buddy Bat */}
          {showCutLines ? (
            <rect
              x={116}
              y={4}
              width={86}
              height={48}
              rx={16}
              fill="none"
              stroke={palette.cutLine}
              strokeWidth={1.15}
              strokeDasharray={CUT_DASH}
            />
          ) : null}
          <g transform="translate(124, 10) scale(1.02)">
            <path
              d="M34 15 C28 9 20 8 15 11 C13 7 8 6 2 10 C8 12 10 17 8 22 C13 18 19 18 24 21 C26 19 29 19 31 21 C34 25 36 25 38 21 C40 19 43 19 45 21 C50 18 56 18 61 22 C59 17 61 12 67 10 C61 6 56 7 54 11 C49 8 41 9 35 15 L37 11 L35 13 L33 11 Z"
              fill={palette.isColoring ? '#FFFFFF' : palette.jacket}
              stroke={palette.ink}
              strokeWidth={2}
              strokeLinejoin="round"
            />
            <circle cx={32} cy={17} r={1.8} fill="#FFFFFF" stroke={palette.ink} strokeWidth={0.8} />
            <circle cx={38} cy={17} r={1.8} fill="#FFFFFF" stroke={palette.ink} strokeWidth={0.8} />
          </g>
        </>
      ) : style === 'lightning-bolts' ? (
        <>
          {/* Left Lightning Bolt */}
          {showCutLines ? (
            <rect
              x={8}
              y={2}
              width={64}
              height={52}
              rx={14}
              fill="none"
              stroke={palette.cutLine}
              strokeWidth={1.15}
              strokeDasharray={CUT_DASH}
            />
          ) : null}
          <polygon
            points="44,8 22,30 37,30 30,48 58,24 43,24"
            fill={palette.patch}
            stroke={palette.ink}
            strokeWidth={2.2}
            strokeLinejoin="round"
          />

          {/* Right Lightning Bolt */}
          {showCutLines ? (
            <rect
              x={132}
              y={2}
              width={64}
              height={52}
              rx={14}
              fill="none"
              stroke={palette.cutLine}
              strokeWidth={1.15}
              strokeDasharray={CUT_DASH}
            />
          ) : null}
          <polygon
            points="160,8 182,30 167,30 174,48 146,24 161,24"
            fill={palette.patch}
            stroke={palette.ink}
            strokeWidth={2.2}
            strokeLinejoin="round"
          />
        </>
      ) : (
        /* Stars & Candy */
        <>
          {/* Left: Craft Star */}
          {showCutLines ? (
            <circle
              cx={42}
              cy={28}
              r={26}
              fill="none"
              stroke={palette.cutLine}
              strokeWidth={1.15}
              strokeDasharray={CUT_DASH}
            />
          ) : null}
          <polygon
            points="42,7 48,20 62,21 51,30 54,44 42,37 30,44 33,30 22,21 36,20"
            fill={palette.patch}
            stroke={palette.ink}
            strokeWidth={2.2}
            strokeLinejoin="round"
          />

          {/* Right: Wrapped Candy */}
          {showCutLines ? (
            <rect
              x={116}
              y={4}
              width={84}
              height={48}
              rx={16}
              fill="none"
              stroke={palette.cutLine}
              strokeWidth={1.15}
              strokeDasharray={CUT_DASH}
            />
          ) : null}
          <polygon
            points="124,14 142,28 124,42"
            fill={palette.shirt}
            stroke={palette.ink}
            strokeWidth={2.1}
            strokeLinejoin="round"
          />
          <polygon
            points="192,14 174,28 192,42"
            fill={palette.shirt}
            stroke={palette.ink}
            strokeWidth={2.1}
            strokeLinejoin="round"
          />
          <ellipse
            cx={158}
            cy={28}
            rx={19}
            ry={14}
            fill={palette.patch}
            stroke={palette.ink}
            strokeWidth={2.2}
          />
          <path
            d="M150 16 Q156 28 150 40 M162 15 Q168 28 162 41"
            fill="none"
            stroke={palette.ink}
            strokeWidth={1.8}
            strokeLinecap="round"
          />
        </>
      )}
    </g>
  );
}
