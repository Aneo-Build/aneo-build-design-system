import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Checkbox,
  Chip,
  CssBaseline,
  FormControlLabel,
  Link,
  MenuItem,
  Stack,
  Switch,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Tabs,
  TextField,
  ThemeProvider,
  Typography,
  createTheme,
} from '@mui/material'
import { Fragment, StrictMode, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import '../../fonts.css'
import {
  aneoThemeOptions,
  chart,
  colors,
  contrastRatio,
  layoutGap,
  radius,
  scales,
  space,
  typeScale,
  type Density,
} from '../../src'

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Box component="section" sx={{ mb: 6 }}>
      <Typography variant="h2" sx={{ mb: 2 }}>
        {title}
      </Typography>
      {children}
    </Box>
  )
}

function Swatch({ name, value, note }: { name: string; value: string; note?: string }) {
  const onPage = contrastRatio(value, colors.background)
  return (
    <Box sx={{ width: 168 }}>
      <Box
        sx={{
          height: 56,
          borderRadius: `${radius.md}px`,
          bgcolor: value,
          border: `1px solid ${colors.borderSubtle}`,
        }}
      />
      <Typography variant="subtitle2" sx={{ mt: 1 }}>
        {name}
      </Typography>
      <Typography variant="caption" color="text.secondary" component="p">
        {value} · {onPage.toFixed(1)}:1 on page
      </Typography>
      {note && (
        <Typography variant="caption" color="text.secondary" component="p">
          {note}
        </Typography>
      )}
    </Box>
  )
}

const roles = Object.keys(scales.accent) as (keyof typeof scales.accent)[]
const groups = ['background', 'surface', 'border', 'text', 'base'].map((group) => ({
  group,
  count: roles.filter((r) => r.startsWith(group + '-')).length,
}))

const rows = [
  { unit: 'KE1024', date: '17/12/26', ac: 0, ccs1: 73, total: 73 },
  { unit: 'KE1024', date: '16/12/26', ac: 0, ccs1: 161, total: 161 },
  { unit: 'HB07', date: '16/12/26', ac: 4, ccs1: 98, total: 102 },
]

const bars = [
  [120, 80, 60, 40],
  [150, 60, 90, 30],
  [100, 100, 70, 50],
  [170, 70, 40, 60],
  [90, 50, 30, 20],
]

/** The same components in one density, as an app would show them. */
function DensityDemo({ density }: { density: Density }) {
  const theme = createTheme(aneoThemeOptions({ density }))
  const [tab, setTab] = useState(0)
  const gap = layoutGap(density) / 8
  const figure = density === 'compact' ? typeScale.figureCompact : typeScale.figure

  return (
    <ThemeProvider theme={theme}>
      <Box
        sx={{
          bgcolor: 'background.default',
          p: gap,
          borderRadius: `${radius.lg}px`,
          border: `1px solid ${colors.borderSubtle}`,
        }}
      >
        <Typography variant="overline" color="text.secondary">
          {density === 'compact'
            ? 'Compact · Powersite Monitor'
            : 'Comfortable · Powersite Reports'}
        </Typography>
        <Typography variant="h3" sx={{ mb: gap }}>
          Energy delivered
        </Typography>

        <Stack direction="row" spacing={1} sx={{ mb: gap, flexWrap: 'wrap' }} useFlexGap>
          <TextField select label="Period" defaultValue="week" sx={{ minWidth: 120 }}>
            <MenuItem value="day">Day</MenuItem>
            <MenuItem value="week">Week</MenuItem>
            <MenuItem value="year">Year</MenuItem>
          </TextField>
          <Button variant="contained">Export to CSV</Button>
          <Button variant="outlined" color="inherit">
            Cancel
          </Button>
          <Button variant="contained" color="secondary">
            Add user
          </Button>
        </Stack>

        <Tabs value={tab} onChange={(_, v: number) => setTab(v)} sx={{ mb: gap }}>
          <Tab label="Total" />
          <Tab label="KE1024" />
          <Tab label="HB07" />
        </Tabs>

        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap, mb: gap }}>
          {[
            ['Total energy delivered', '1 446', 'kWh'],
            ['Fast charging sessions', '12', ''],
          ].map(([label, value, unit]) => (
            <Card key={label}>
              <CardContent>
                <Typography variant="subtitle2">{label}</Typography>
                <Typography variant="caption" color="text.secondary">
                  Week 51, 2026
                </Typography>
                <Typography
                  sx={{
                    mt: 1,
                    color: scales.blue['text-subtle'],
                    fontWeight: 500,
                    fontSize: `${figure.fontSize}px`,
                    lineHeight: `${figure.lineHeight}px`,
                  }}
                >
                  {value} <span style={{ fontSize: '0.5em' }}>{unit}</span>
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>

        <Card sx={{ mb: gap }}>
          <CardContent>
            <Typography variant="subtitle1" sx={{ mb: 1.5 }}>
              Energy delivered [kWh]
            </Typography>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'flex-end',
                gap: 2,
                height: density === 'compact' ? 120 : 180,
                borderBottom: `1px solid ${chart.axis}`,
              }}
            >
              {bars.map((stack, i) => (
                <Box
                  key={i}
                  sx={{ flex: 1, display: 'flex', flexDirection: 'column-reverse', gap: '2px' }}
                >
                  {stack.map((v, s) => (
                    <Box
                      key={s}
                      sx={{
                        height: v * (density === 'compact' ? 0.32 : 0.48),
                        bgcolor: chart.series[s],
                        borderRadius: s === stack.length - 1 ? '4px 4px 0 0' : 0,
                      }}
                    />
                  ))}
                </Box>
              ))}
            </Box>
            <Stack direction="row" spacing={2} sx={{ mt: 1.5 }}>
              {['KE1024', 'HB07', 'HB13', 'HB20'].map((name, i) => (
                <Stack key={name} direction="row" spacing={0.75} sx={{ alignItems: 'center' }}>
                  <Box
                    sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: chart.series[i] }}
                  />
                  <Typography variant="caption">{name}</Typography>
                </Stack>
              ))}
            </Stack>
          </CardContent>
        </Card>

        <Card sx={{ mb: gap }}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Unit</TableCell>
                <TableCell>Date</TableCell>
                <TableCell align="right">AC</TableCell>
                <TableCell align="right">CCS 1</TableCell>
                <TableCell align="right">Total</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((r) => (
                <TableRow key={r.unit + r.date} hover>
                  <TableCell>{r.unit}</TableCell>
                  <TableCell>{r.date}</TableCell>
                  <TableCell align="right">{r.ac} kWh</TableCell>
                  <TableCell align="right">{r.ccs1} kWh</TableCell>
                  <TableCell align="right">{r.total} kWh</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>

        <Stack spacing={1}>
          <Stack direction="row" spacing={1}>
            <Chip label="Live" color="success" />
            <Chip label="Offline" color="error" />
            <Chip label="Battery 89 %" color="primary" />
            <Chip
              label="New"
              sx={{
                bgcolor: scales.yellow['base-default'],
                color: scales.yellow['base-contrast-default'],
              }}
            />
            <Chip label="HB07" />
          </Stack>
          <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap' }} useFlexGap>
            <Button variant="outlined">Outlined</Button>
            <Button>Text button</Button>
            <Button variant="contained" color="error">
              Delete
            </Button>
          </Stack>
          <Card>
            <CardContent>
              <FormControlLabel control={<Checkbox defaultChecked />} label="Include AC" />
              <FormControlLabel control={<Switch defaultChecked />} label="Show gaps" />
            </CardContent>
          </Card>
          <Alert severity="info">Monthly report for November is ready.</Alert>
          <Alert severity="warning">Unit HB13 has not reported data for 2 hours.</Alert>
          <Alert severity="error">Could not load charging sessions.</Alert>
          <Alert severity="success">User invited.</Alert>
          <Typography variant="body2">
            Body text with a <Link href="#">link to the report</Link>.
          </Typography>
        </Stack>
      </Box>
    </ThemeProvider>
  )
}

function Preview() {
  const base = createTheme(aneoThemeOptions({ density: 'comfortable' }))
  const textStyles = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'body1', 'body2', 'caption'] as const

  return (
    <ThemeProvider theme={base}>
      <CssBaseline />
      <Box sx={{ maxWidth: 1240, mx: 'auto', p: 4 }}>
        <Typography variant="h1">Aneo Build design system</Typography>
        <Typography color="text.secondary" sx={{ mb: 5 }}>
          Shared by Powersite Monitor and Powersite Reports · version 1.0.0
        </Typography>

        <Section title="Components in both densities">
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { md: '1fr 1fr' },
              gap: 3,
              alignItems: 'start',
            }}
          >
            <DensityDemo density="compact" />
            <DensityDemo density="comfortable" />
          </Box>
        </Section>

        <Section title="Colours">
          <Typography color="text.secondary" sx={{ mb: 2, maxWidth: 760 }}>
            Generated with Designsystemet from our brand colours. Each colour has 16 shades with
            fixed roles, so contrast is guaranteed: text roles at least 4.5:1, border-default and
            border-strong at least 3:1, base-contrast at least 4.5:1 on the base colours.
          </Typography>
          <Card sx={{ mb: 3, overflowX: 'auto' }}>
            <CardContent>
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: `88px repeat(${roles.length}, minmax(58px, 1fr))`,
                  gap: '4px',
                  minWidth: 1080,
                }}
              >
                {/* Two header rows, as Designsystemet names colours: group, then variant. */}
                <Box />
                {groups.map(({ group, count }) => (
                  <Typography
                    key={group}
                    variant="caption"
                    sx={{
                      gridColumn: `span ${count}`,
                      fontWeight: 500,
                      borderBottom: `1px solid ${colors.borderSubtle}`,
                    }}
                  >
                    {group}
                  </Typography>
                ))}
                <Box />
                {roles.map((role) => (
                  <Typography
                    key={role}
                    variant="caption"
                    color="text.secondary"
                    sx={{ alignSelf: 'end', lineHeight: '14px' }}
                  >
                    {role.slice(role.indexOf('-') + 1).replace('contrast-', 'contrast-\u200b')}
                  </Typography>
                ))}
                {Object.entries(scales).map(([name, scale]) => (
                  <Fragment key={name}>
                    <Typography variant="subtitle2" sx={{ alignSelf: 'center' }}>
                      {name}
                    </Typography>
                    {roles.map((role) => (
                      <Box
                        key={role}
                        title={`${name} ${role}: ${scale[role]}`}
                        sx={{
                          height: 36,
                          borderRadius: `${radius.sm}px`,
                          bgcolor: scale[role],
                          border: `1px solid ${colors.borderSubtle}`,
                        }}
                      />
                    ))}
                  </Fragment>
                ))}
              </Box>
            </CardContent>
          </Card>
          <Typography variant="subtitle1" sx={{ mb: 1 }}>
            Chart series, in fixed order
          </Typography>
          <Stack direction="row" useFlexGap spacing={2} sx={{ flexWrap: 'wrap' }}>
            {chart.series.map((c, i) => (
              <Swatch key={c} name={`Series ${i + 1}`} value={c} />
            ))}
            <Swatch name="Other" value={chart.other} />
          </Stack>
        </Section>

        <Section title="Text styles (Montserrat)">
          <Card>
            <CardContent>
              {textStyles.map((v) => (
                <Stack
                  key={v}
                  direction="row"
                  spacing={3}
                  sx={{ py: 0.75, alignItems: 'baseline' }}
                >
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    sx={{ width: 140, flexShrink: 0 }}
                  >
                    {v} · {String(base.typography[v].fontSize)}
                  </Typography>
                  <Typography variant={v}>Energy delivered to machines</Typography>
                </Stack>
              ))}
            </CardContent>
          </Card>
        </Section>

        <Section title="Spacing and corner radii">
          <Stack
            direction="row"
            spacing={3}
            sx={{ mb: 3, flexWrap: 'wrap', alignItems: 'flex-end' }}
            useFlexGap
          >
            {Object.entries(space).map(([name, v]) => (
              <Box key={name} sx={{ textAlign: 'center' }}>
                <Box
                  sx={{ width: v, height: v, bgcolor: scales.blue['base-default'], mx: 'auto' }}
                />
                <Typography variant="caption" component="p">
                  {name} · {v}px
                </Typography>
              </Box>
            ))}
          </Stack>
          <Stack direction="row" spacing={3}>
            {Object.entries(radius)
              .filter(([name]) => name !== 'full')
              .map(([name, v]) => (
                <Box key={name} sx={{ textAlign: 'center' }}>
                  <Box
                    sx={{
                      width: 72,
                      height: 48,
                      bgcolor: colors.surface,
                      border: `1px solid ${colors.borderStrong}`,
                      borderRadius: `${v}px`,
                    }}
                  />
                  <Typography variant="caption" component="p">
                    {name} · {v}px
                  </Typography>
                </Box>
              ))}
          </Stack>
        </Section>
      </Box>
    </ThemeProvider>
  )
}

const root = document.getElementById('root')
if (!root) throw new Error('Missing #root')
createRoot(root).render(
  <StrictMode>
    <Preview />
  </StrictMode>,
)
