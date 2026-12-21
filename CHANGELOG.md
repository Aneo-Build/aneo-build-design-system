# Changelog

Every release gets a version number. Apps choose when to update by changing the version they install.

- **Major** (2.0.0): something an app must change for, e.g. a renamed token.
- **Minor** (1.1.0): something new, e.g. a new token or component setting.
- **Patch** (1.0.1): a fix that changes nothing an app relies on.

## Unreleased

- Builds with TypeScript 7 (no change for the apps).
- Dependabot also keeps the GitHub Actions in CI up to date.

## 1.0.0 (2026-12-21)

First version.

- Colours follow Designsystemet: each brand colour in `designsystemet.config.json` is generated
  into a scale of 16 colours with fixed roles (`npm run colors`). Green (`accent`) is the main
  colour; main buttons are the brand green with black text. All of Designsystemet's contrast
  guarantees are tested on our own backgrounds.
- Designsystemet's focus ring for keyboard users.
- Montserrat, served by each app itself; text sizes 12 to 32 px; two weights (400, 500).
- Spacing in steps of 4 px; corner radii 4 px (cards, chips), 8 px (buttons, inputs, menus) and
  12 px (dialogs); three shadows. Cards have no border, only a shadow on all sides.
- Chart colours: the six original brand colours (green, blue, black, grey,
  yellow, red), in an
  order that keeps colour-blind-confusable colours apart, plus a light grey for "Other".
- MUI theme settings in two densities: compact (Powersite Monitor), comfortable (Powersite Reports).
  Works with MUI 5 and MUI 9 (tested).
