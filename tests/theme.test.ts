import { createTheme } from '@mui/material/styles'
import { describe, expect, it } from 'vitest'
import { aneoThemeOptions, chart, colors, scales, typeScale } from '../src'

describe('MUI theme', () => {
  for (const density of ['compact', 'comfortable'] as const) {
    it(`builds a valid MUI theme (${density})`, () => {
      const theme = createTheme(aneoThemeOptions({ density }))
      expect(theme.palette.primary.main).toBe('#6b9e7c') // the brand green
      expect(theme.palette.background.default).toBe(colors.background)
      expect(theme.typography.fontFamily).toContain('Montserrat')
      expect(theme.spacing(1)).toBe('8px')
      expect(theme.shadows).toHaveLength(25)
    })
  }

  it('makes controls smaller in compact density', () => {
    const compact = aneoThemeOptions({ density: 'compact' })
    const comfortable = aneoThemeOptions({ density: 'comfortable' })
    expect(compact.components.MuiButton.defaultProps.size).toBe('small')
    expect(comfortable.components.MuiButton.defaultProps.size).toBe('medium')
  })

  it('uses only two font weights', () => {
    const theme = createTheme(aneoThemeOptions({ density: 'comfortable' }))
    expect(theme.typography.fontWeightBold).toBe(500)
    expect(theme.typography.h1.fontWeight).toBe(500)
  })

  it('never uses text smaller than 12 px', () => {
    for (const style of Object.values(typeScale)) expect(style.fontSize).toBeGreaterThanOrEqual(12)
  })
})

describe('readability guards', () => {
  it('buttons follow Designsystemet: solid = base colours, others = text colours', () => {
    const root = aneoThemeOptions({ density: 'comfortable' }).components.MuiButton.styleOverrides
      .root
    const contained = root({ ownerState: { variant: 'contained', color: 'primary' } }) as Record<
      string,
      unknown
    >
    expect(contained.backgroundColor).toBe(scales.accent['base-default'])
    expect(contained.color).toBe(scales.accent['base-contrast-default'])
    expect(contained['&:hover']).toEqual({ backgroundColor: scales.accent['base-hover'] })
    const outlined = root({ ownerState: { variant: 'outlined', color: 'primary' } }) as Record<
      string,
      unknown
    >
    expect(outlined.color).toBe(scales.accent['text-subtle'])
    expect(outlined.borderColor).toBe(scales.accent['border-default'])
    const danger = root({ ownerState: { variant: 'contained', color: 'error' } }) as Record<
      string,
      unknown
    >
    expect(danger.backgroundColor).toBe(scales.danger['base-default'])
  })

  it('the primary colour is the brand green, exactly as chosen', () => {
    expect(aneoThemeOptions({ density: 'compact' }).palette.primary.main).toBe('#6b9e7c')
  })

  it('cards have 4 px corners and dialogs 12 px', () => {
    const theme = createTheme(aneoThemeOptions({ density: 'comfortable' }))
    const card = theme.components?.MuiCard?.styleOverrides?.root as { borderRadius: string }
    expect(card.borderRadius).toBe('4px')
    expect((card as unknown as { border: string }).border).toBe('none')
    const dialog = theme.components?.MuiDialog?.styleOverrides?.paper as { borderRadius: string }
    expect(dialog.borderRadius).toBe('12px')
  })

  it('never uses the light brand green as text on selected tabs', () => {
    const tab = aneoThemeOptions({ density: 'comfortable' }).components.MuiTab.styleOverrides.root
    expect(tab['&.Mui-selected'].color).toBe(colors.text)
  })
})

describe('chart colours', () => {
  it('has six distinct series colours, all original brand colours', () => {
    expect(new Set(chart.series).size).toBe(6)
    expect(chart.series).toEqual(['#6b9e7c', '#4481ff', '#262322', '#827970', '#fdbb00', '#ff7050'])
  })

  it('keeps green and red apart (colour-blind readers confuse them)', () => {
    const g = chart.series.indexOf('#6b9e7c')
    const c = chart.series.indexOf('#ff7050')
    expect(Math.abs(g - c)).toBeGreaterThan(1)
  })

  it('uses the original brand colours, exactly as chosen', () => {
    expect(chart.series[0]).toBe(scales.accent['base-default'])
  })

  it('uses an "Other" colour that differs from every series colour', () => {
    expect(chart.series).not.toContain(chart.other)
  })
})
