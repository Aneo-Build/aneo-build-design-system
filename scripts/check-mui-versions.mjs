// Proves the theme settings work with every MUI major version our apps use.
// Installs each version in a temporary folder and builds a theme with it.
import { execSync } from 'node:child_process'
import { mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

const versions = process.argv.slice(2).length ? process.argv.slice(2) : ['5', '9']
const dist = resolve('dist/index.js')

for (const version of versions) {
  const dir = mkdtempSync(join(tmpdir(), `mui${version}-`))
  writeFileSync(join(dir, 'package.json'), JSON.stringify({ type: 'module', private: true }))
  execSync(
    `npm install --silent --no-audit --no-fund @mui/material@${version} @emotion/react @emotion/styled react@18 react-dom@18`,
    { cwd: dir, stdio: 'inherit' },
  )
  writeFileSync(join(dir, 'package.json'), JSON.stringify({ private: true }))
  writeFileSync(
    join(dir, 'check.cjs'),
    `const { createTheme } = require('@mui/material/styles')
const pkg = require('@mui/material/package.json')
;(async () => {
  const { aneoThemeOptions, scales } = await import(${JSON.stringify('file://' + dist)})
  for (const density of ['compact', 'comfortable']) {
    const t = createTheme(aneoThemeOptions({ density }))
    if (t.palette.primary.main !== scales.accent['base-default']) throw new Error('primary colour lost')
    if (t.typography.h1.fontSize !== '32px') throw new Error('h1 size lost')
    if (t.components.MuiButton.defaultProps.size !== (density === 'compact' ? 'small' : 'medium')) throw new Error('density lost')
  }
  console.log('MUI ' + pkg.version + ': theme OK in both densities')
})().catch((e) => { console.error(e); process.exit(1) })
`,
  )
  execSync('node check.cjs', { cwd: dir, stdio: 'inherit' })
}
