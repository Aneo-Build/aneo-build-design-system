// Writes dist/tokens.css: the tokens as CSS variables, for anything that isn't styled through
// MUI (charts, maps, diagrams, plain CSS). Run automatically by `npm run build`.
import { writeFileSync } from 'node:fs'
import { chart, colors, font, radius, scales, shadow, space, typeScale } from '../dist/index.js'

const kebab = (s) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()
const lines = []
for (const [name, value] of Object.entries(colors)) {
  if (typeof value === 'string') lines.push(`--aneo-color-${kebab(name)}: ${value};`)
  else
    for (const [k, v] of Object.entries(value))
      lines.push(`--aneo-color-${kebab(name)}-${kebab(k)}: ${v};`)
}
// Every Designsystemet scale and role, e.g. --aneo-color-accent-base-default.
for (const [scale, roles] of Object.entries(scales))
  for (const [role, v] of Object.entries(roles)) lines.push(`--aneo-color-${scale}-${role}: ${v};`)
chart.series.forEach((c, i) => lines.push(`--aneo-chart-${i + 1}: ${c};`))
for (const [name, value] of Object.entries(chart)) {
  if (typeof value === 'string') lines.push(`--aneo-chart-${kebab(name)}: ${value};`)
}
lines.push(`--aneo-font-family: ${font.family};`)
for (const [name, s] of Object.entries(typeScale)) {
  lines.push(
    `--aneo-font-size-${kebab(name)}: ${s.fontSize}px;`,
    `--aneo-line-height-${kebab(name)}: ${s.lineHeight}px;`,
  )
}
for (const [name, v] of Object.entries(space)) lines.push(`--aneo-space-${name}: ${v}px;`)
for (const [name, v] of Object.entries(radius)) lines.push(`--aneo-radius-${name}: ${v}px;`)
for (const [name, v] of Object.entries(shadow)) lines.push(`--aneo-shadow-${name}: ${v};`)

writeFileSync(
  'dist/tokens.css',
  `/* Generated from src/tokens.ts by scripts/build-css.mjs. Do not edit by hand. */\n:root {\n${lines.map((l) => `  ${l}`).join('\n')}\n}\n`,
)
console.log(`dist/tokens.css: ${lines.length} variables`)
