// Designsystemet's contrast guarantees (https://designsystemet.no/en/fundamentals/theme/colors),
// checked on our own backgrounds. Designsystemet asks you to check these yourself when you
// override colours, which we do (page background and body text).
import { describe, expect, it } from 'vitest'
import { colors, contrastRatio, scales, type ScaleName } from '../src'

const n = scales.neutral
const backgrounds = {
  'background-default': n['background-default'],
  'background-tinted': n['background-tinted'],
}
const surfacesBasic = {
  'surface-default': n['surface-default'],
  'surface-tinted': n['surface-tinted'],
}
const surfacesAll = {
  ...surfacesBasic,
  'surface-hover': n['surface-hover'],
  'surface-active': n['surface-active'],
}

const names = Object.keys(scales) as ScaleName[]

function atLeast(fg: string, against: Record<string, string>, min: number) {
  for (const [name, bg] of Object.entries(against)) {
    expect(contrastRatio(fg, bg), `${fg} on ${name} (${bg})`).toBeGreaterThanOrEqual(min)
  }
}

describe.each(names)('%s scale', (name) => {
  const s = scales[name]

  it('text-default: 4.5:1 on all backgrounds and all surfaces', () => {
    atLeast(s['text-default'], { ...backgrounds, ...surfacesAll }, 4.5)
  })

  it('text-subtle: 4.5:1 on all backgrounds, surface-default and surface-tinted', () => {
    atLeast(s['text-subtle'], { ...backgrounds, ...surfacesBasic }, 4.5)
  })

  it('border-default: 3:1 on all backgrounds, surface-default and surface-tinted', () => {
    atLeast(s['border-default'], { ...backgrounds, ...surfacesBasic }, 3)
  })

  it('border-strong: 3:1 on all backgrounds and all surfaces', () => {
    atLeast(s['border-strong'], { ...backgrounds, ...surfacesAll }, 3)
  })

  it('base-contrast-default: 4.5:1 on base-default, base-hover and base-active (buttons)', () => {
    atLeast(
      s['base-contrast-default'],
      {
        'base-default': s['base-default'],
        'base-hover': s['base-hover'],
        'base-active': s['base-active'],
      },
      4.5,
    )
  })

  it('base-contrast-subtle: 4.5:1 on base-default', () => {
    atLeast(s['base-contrast-subtle'], { 'base-default': s['base-default'] }, 4.5)
  })
})

describe('our choices', () => {
  it('the green on checked checkboxes and switches is at least 3:1 on cards (surface-default)', () => {
    // Designsystemet: base-default fills checked checkboxes and switches, so it must be 3:1
    // against what it sits on. The brand green reaches 3.1:1 on white cards but only 2.8:1 on
    // the page background, so checkboxes and switches go on cards. See README.
    expect(
      contrastRatio(scales.accent['base-default'], n['surface-default']),
    ).toBeGreaterThanOrEqual(3)
  })

  it('the link colour is readable on backgrounds and cards', () => {
    atLeast(colors.link, { ...backgrounds, ...surfacesBasic }, 4.5)
  })

  it('the focus ring stands out on every background and surface', () => {
    atLeast(colors.focus.outer, { ...backgrounds, ...surfacesAll }, 3)
  })

  it('works out a known ratio correctly', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 1)
  })
})
