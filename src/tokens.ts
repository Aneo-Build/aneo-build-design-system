// Aneo Build design tokens: every colour, size and spacing value our web solutions use.
// Change a value here, release a new version, and every app that updates gets it.
//
// Colours follow Designsystemet (https://designsystemet.no/en/fundamentals/theme/colors).
// They are generated from designsystemet.config.json into colors.generated.ts: each brand colour
// becomes a scale of 16 colours with fixed roles, and Designsystemet's tool guarantees contrast
// between them. We never pick shades by hand. tests/contrast.test.ts checks the guarantees on
// our own backgrounds too, since we override the neutral background and text colours.
import { focus, scales } from './colors.generated.js'

export { focus, scales }
export type ScaleName = keyof typeof scales

const neutral = scales.neutral

/**
 * The everyday colours, all from the neutral scale. For anything coloured, use a scale and a
 * role, e.g. `scales.accent['base-default']` or `scales.danger['text-default']`.
 */
export const colors = {
  /** Page background behind everything (bakgrunn 1). */
  background: neutral['background-default'],
  /** Variation in the background layer. */
  backgroundTinted: neutral['background-tinted'],
  /** Cards, panels, dialogs, inputs (bakgrunn 2). */
  surface: neutral['surface-default'],
  /** A tinted card or panel. */
  surfaceTinted: neutral['surface-tinted'],
  /** Interactive surfaces: hover and pressed. */
  surfaceHover: neutral['surface-hover'],
  surfaceActive: neutral['surface-active'],

  /** Dividers and card edges. Decoration only: never the only sign something is interactive. */
  borderSubtle: neutral['border-subtle'],
  /** Form fields and meaningful frames (at least 3:1). */
  border: neutral['border-default'],
  /** Where extra visibility is needed (at least 3:1 on every background and surface). */
  borderStrong: neutral['border-strong'],

  /** Main text (tekst 1). */
  text: neutral['text-default'],
  /** Secondary text: labels, hints, table headers. */
  textSubtle: neutral['text-subtle'],
  /** Links. */
  link: scales.blue['text-subtle'],

  /** Keyboard focus ring: an inner and an outer ring, visible on any background. */
  focus,
} as const

/**
 * Chart series colours: the original brand colours, in a fixed order. Never cycle or reorder them.
 * The order matters: it keeps colours that colour-blind readers confuse (green and red) apart,
 * so neighbouring series stay distinguishable (checked with the dataviz palette validator).
 * Some brand colours are hard to tell apart by lightness, so charts must keep their secondary
 * cues: 2 px gaps between segments, a legend, and a data table.
 * A chart with more series than this folds the smallest into "Other" (chart.other).
 */
export const chartSeries = [
  scales.accent['base-default'], // green
  scales.blue['base-default'], // blue
  neutral['text-default'], // black
  scales.grey['base-default'], // grey
  scales.yellow['base-default'], // yellow
  scales.coral['base-default'], // red/coral
] as const

export const chart = {
  series: chartSeries,
  /** "Other": a light grey, different from every series colour. */
  other: neutral['border-subtle'],
  grid: neutral['border-subtle'],
  axis: neutral['border-default'],
  tickText: neutral['text-subtle'],
  /** Gap between stacked segments: same as the card background. */
  gap: neutral['surface-default'],
  cursor: neutral['surface-tinted'],
} as const

export const font = {
  family: '"Montserrat", "Helvetica Neue", Arial, sans-serif',
  /** Only two weights: regular for text, medium for emphasis and headings. */
  weightRegular: 400,
  weightMedium: 500,
} as const

/** Text styles in px. Nothing smaller than 12 px. */
export const typeScale = {
  h1: { fontSize: 32, lineHeight: 40 },
  h2: { fontSize: 24, lineHeight: 32 },
  h3: { fontSize: 20, lineHeight: 28 },
  h4: { fontSize: 18, lineHeight: 26 },
  h5: { fontSize: 16, lineHeight: 24 },
  h6: { fontSize: 14, lineHeight: 22 },
  body: { fontSize: 16, lineHeight: 24 },
  bodySmall: { fontSize: 14, lineHeight: 20 },
  caption: { fontSize: 12, lineHeight: 16 },
  /** Large key figures, e.g. "1 446 kWh" on an overview card. */
  figure: { fontSize: 36, lineHeight: 44 },
  figureCompact: { fontSize: 28, lineHeight: 36 },
} as const

/** Spacing steps in px. Use these for padding, margins and gaps; nothing in between. */
export const space = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const

/** Corner radii in px. */
export const radius = {
  /** Chips, tags, badges and cards. */
  sm: 4,
  /** Buttons, inputs, menus. */
  md: 8,
  /** Dialogs only. */
  lg: 12,
  /** Pills and avatars. */
  full: 999,
} as const

export const shadow = {
  /** Cards resting on the page: a soft shadow on all four sides, no border. */
  card: '0 0 0 1px rgba(38, 35, 34, 0.04), 0 1px 6px rgba(38, 35, 34, 0.1)',
  /** Menus, popovers, date pickers. */
  popover: '0 4px 12px rgba(38, 35, 34, 0.12), 0 2px 4px rgba(38, 35, 34, 0.08)',
  /** Dialogs. */
  dialog: '0 12px 32px rgba(38, 35, 34, 0.18)',
} as const

/**
 * Density: how much fits on screen. Same colours, type and spacing steps; different sizes.
 * - compact: Powersite Monitor (many charts and tables per page)
 * - comfortable: Powersite Reports (large charts, simple tables)
 */
export type Density = 'compact' | 'comfortable'

export const densities: Record<
  Density,
  { controlSize: 'small' | 'medium'; cardPadding: number; tableRowHeight: number; gap: number }
> = {
  compact: { controlSize: 'small', cardPadding: space.md, tableRowHeight: 36, gap: space.md },
  comfortable: { controlSize: 'medium', cardPadding: space.lg, tableRowHeight: 48, gap: space.lg },
}
