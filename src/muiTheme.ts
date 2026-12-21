// MUI theme settings built from the tokens. The package returns the settings, not a finished
// theme, so each app builds the theme with its own MUI version (Monitor: v5, Reports: v9):
//
//   import { createTheme } from '@mui/material/styles'
//   import { aneoThemeOptions } from '@aneo-build/design-system'
//   const theme = createTheme(aneoThemeOptions({ density: 'compact' }))
//
// Only settings that work the same in MUI 5 to 9 are used. scripts/check-mui-versions.mjs
// builds a theme with both versions to prove it.
import {
  colors,
  densities,
  scales,
  type ScaleName,
  font,
  radius,
  shadow,
  space,
  typeScale,
  type Density,
} from './tokens.js'

const px = (value: number) => `${value}px`

/** Which Designsystemet scale each MUI colour uses. */
const scaleFor: Record<string, ScaleName> = {
  primary: 'accent',
  secondary: 'blue',
  success: 'success',
  warning: 'warning',
  error: 'danger',
  info: 'info',
}

/** An MUI palette colour from a Designsystemet scale. */
function paletteColor(name: ScaleName) {
  const s = scales[name]
  return {
    main: s['base-default'],
    light: s['surface-tinted'],
    dark: s['text-subtle'],
    contrastText: s['base-contrast-default'],
  }
}

type OwnerState = { variant?: string; color?: string; severity?: string }

/**
 * Buttons the Designsystemet way: solid buttons use the base colours with base-contrast text;
 * outlined and text buttons use the scale's text and border colours, which are readable on
 * every background (MUI would otherwise use the base colour as text, which is too light).
 */
function buttonColors({ variant = 'text', color = 'primary' }: OwnerState) {
  const name = scaleFor[color]
  if (!name) return {}
  const s = scales[name]
  if (variant === 'contained') {
    return {
      backgroundColor: s['base-default'],
      color: s['base-contrast-default'],
      '&:hover': { backgroundColor: s['base-hover'] },
      '&:active': { backgroundColor: s['base-active'] },
    }
  }
  return {
    color: s['text-subtle'],
    ...(variant === 'outlined' ? { borderColor: s['border-default'] } : {}),
    '&:hover': {
      backgroundColor: s['surface-hover'],
      ...(variant === 'outlined' ? { borderColor: s['border-strong'] } : {}),
    },
    '&:active': { backgroundColor: s['surface-active'] },
  }
}

/** Messages (alerts) the Designsystemet way: tinted surface, readable text, base-coloured icon. */
function alertColors({ variant = 'standard', severity = 'success' }: OwnerState) {
  if (variant !== 'standard') return {}
  const s = scales[scaleFor[severity] ?? 'info']
  return {
    backgroundColor: s['surface-tinted'],
    color: s['text-default'],
    border: `1px solid ${s['border-subtle']}`,
    '& .MuiAlert-icon': { color: s['base-default'] },
  }
}

type S = string
/** The 25 shadow levels MUI expects (level 0 = none). */
type ShadowLevels = ['none', S, S, S, S, S, S, S, S, S, S, S, S, S, S, S, S, S, S, S, S, S, S, S, S]

/** MUI expects 25 shadow levels. We use three; the rest reuse the nearest one. */
function shadowLevels(): ShadowLevels {
  return Array.from({ length: 25 }, (_, level) => {
    if (level === 0) return 'none'
    if (level <= 2) return shadow.card
    if (level <= 12) return shadow.popover
    return shadow.dialog
  }) as ShadowLevels
}

function text(
  style: { fontSize: number; lineHeight: number },
  weight: number = font.weightRegular,
) {
  return {
    fontSize: px(style.fontSize),
    lineHeight: px(style.lineHeight),
    fontWeight: weight,
    letterSpacing: 0,
  }
}

export interface AneoThemeOptionsInput {
  density: Density
}

/**
 * Settings for MUI's createTheme(). Typed loosely on purpose (no MUI types are imported),
 * so the package works with every MUI version from 5 to 9.
 */
export function aneoThemeOptions({ density }: AneoThemeOptionsInput) {
  const d = densities[density]
  const size = d.controlSize

  return {
    palette: {
      mode: 'light' as const,
      primary: paletteColor('accent'),
      secondary: paletteColor('blue'),
      success: paletteColor('success'),
      warning: paletteColor('warning'),
      error: paletteColor('danger'),
      info: paletteColor('info'),
      background: { default: colors.background, paper: colors.surface },
      text: { primary: colors.text, secondary: colors.textSubtle, disabled: colors.border },
      divider: colors.borderSubtle,
      action: { hover: colors.surfaceTinted, selected: scales.accent['surface-tinted'] },
    },

    typography: {
      fontFamily: font.family,
      fontWeightLight: font.weightRegular,
      fontWeightRegular: font.weightRegular,
      fontWeightMedium: font.weightMedium,
      // "Bold" anywhere (including <b> and fontWeight: 'bold' in MUI) becomes medium.
      fontWeightBold: font.weightMedium,
      h1: text(typeScale.h1, font.weightMedium),
      h2: text(typeScale.h2, font.weightMedium),
      h3: text(typeScale.h3, font.weightMedium),
      h4: text(typeScale.h4, font.weightMedium),
      h5: text(typeScale.h5, font.weightMedium),
      h6: text(typeScale.h6, font.weightMedium),
      subtitle1: text(typeScale.body, font.weightMedium),
      subtitle2: text(typeScale.bodySmall, font.weightMedium),
      body1: text(density === 'compact' ? typeScale.bodySmall : typeScale.body),
      body2: text(typeScale.bodySmall),
      caption: text(typeScale.caption),
      overline: {
        ...text(typeScale.caption, font.weightMedium),
        textTransform: 'uppercase' as const,
        letterSpacing: '0.06em',
      },
      button: { ...text(typeScale.bodySmall, font.weightMedium), textTransform: 'none' as const },
    },

    // MUI's spacing unit stays 8 px, as Monitor already uses it: spacing(1) = 8 px,
    // spacing(0.5) = 4, spacing(1.5) = 12, spacing(2) = 16, spacing(3) = 24, spacing(4) = 32.
    spacing: 8,
    shape: { borderRadius: radius.md },
    shadows: shadowLevels(),

    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: { backgroundColor: colors.background, color: colors.text },
          // Designsystemet's focus ring: clearly visible for keyboard users on any background.
          '*:focus-visible': {
            outline: `3px solid ${colors.focus.outer}`,
            outlineOffset: '3px',
            boxShadow: `0 0 0 3px ${colors.focus.inner}`,
          },
          // Text fields show focus with their own border instead.
          'input:focus-visible, textarea:focus-visible': { outline: 'none', boxShadow: 'none' },
        },
      },
      MuiButton: {
        defaultProps: { size, disableElevation: true },
        styleOverrides: {
          // A function, because it works the same in MUI 5 and 9 (the older
          // "containedPrimary" keys are ignored by newer MUI versions).
          root: ({ ownerState }: { ownerState: OwnerState }) => ({
            borderRadius: px(radius.md),
            textTransform: 'none' as const,
            ...buttonColors(ownerState),
          }),
        },
      },
      MuiIconButton: { defaultProps: { size } },
      MuiTextField: { defaultProps: { size } },
      MuiSelect: { defaultProps: { size } },
      MuiFormControl: { defaultProps: { size } },
      MuiToggleButton: { defaultProps: { size } },
      MuiChip: {
        defaultProps: { size: 'small' as const },
        styleOverrides: { root: { borderRadius: px(radius.sm), fontWeight: font.weightMedium } },
      },
      MuiPaper: {
        styleOverrides: { rounded: { borderRadius: px(radius.sm) } },
      },
      MuiCard: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: {
            borderRadius: px(radius.sm),
            // No border: the shadow alone marks the card's edge, on all four sides.
            border: 'none',
            boxShadow: shadow.card,
          },
        },
      },
      MuiCardContent: {
        styleOverrides: {
          root: {
            padding: px(d.cardPadding),
            '&:last-child': { paddingBottom: px(d.cardPadding) },
          },
        },
      },
      MuiDialog: {
        styleOverrides: { paper: { borderRadius: px(radius.lg), boxShadow: shadow.dialog } },
      },
      MuiMenu: {
        styleOverrides: { paper: { borderRadius: px(radius.md), boxShadow: shadow.popover } },
      },
      MuiTooltip: {
        styleOverrides: {
          tooltip: {
            backgroundColor: colors.text,
            fontSize: px(typeScale.caption.fontSize),
            borderRadius: px(radius.sm),
          },
        },
      },
      MuiTable: { defaultProps: { size } },
      MuiTableCell: {
        styleOverrides: {
          root: { borderColor: colors.borderSubtle },
          head: { color: colors.textSubtle, fontWeight: font.weightMedium },
        },
      },
      MuiTab: {
        styleOverrides: {
          root: {
            textTransform: 'none' as const,
            fontWeight: font.weightMedium,
            minHeight: px(size === 'small' ? 40 : 48),
            color: colors.textSubtle,
            // MUI colours the selected tab with the main colour, which is too light to read as
            // text. Selected tabs use the normal text colour; the green underline marks them.
            '&.Mui-selected': { color: colors.text },
          },
        },
      },
      MuiTabs: {
        // border-strong: at least 3:1 on every background, as a meaningful mark must be.
        styleOverrides: {
          indicator: { backgroundColor: scales.accent['border-strong'], height: 2 },
        },
      },
      MuiLink: {
        defaultProps: { underline: 'hover' as const },
        styleOverrides: { root: { color: colors.link } },
      },
      MuiAlert: {
        styleOverrides: {
          root: ({ ownerState }: { ownerState: OwnerState }) => ({
            borderRadius: px(radius.md),
            ...alertColors(ownerState),
          }),
        },
      },
      // Text fields: border-default (3:1) normally, the strong green border when focused,
      // and labels in readable colours (MUI would use the light base green for a focused label).
      MuiOutlinedInput: {
        styleOverrides: {
          notchedOutline: { borderColor: colors.border },
          root: {
            '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: colors.borderStrong },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: scales.accent['border-strong'],
            },
          },
        },
      },
      MuiFormLabel: {
        styleOverrides: { root: { '&.Mui-focused': { color: scales.accent['text-subtle'] } } },
      },
      // MUI X data grid (used by Monitor); the key is ignored where the grid isn't installed.
      MuiDataGrid: {
        defaultProps: {
          density: (density === 'compact' ? 'compact' : 'standard') as 'compact' | 'standard',
        },
        styleOverrides: {
          root: {
            borderColor: colors.borderSubtle,
            borderRadius: px(radius.sm),
            backgroundColor: colors.surface,
          },
          columnHeaderTitle: { fontWeight: font.weightMedium, color: colors.textSubtle },
        },
      },
    },
  }
}

/** Spacing between cards and sections for each density, in px. */
export function layoutGap(density: Density): number {
  return densities[density].gap
}

export { space }
