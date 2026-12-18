---
version: "alpha"
name: arlas-visualisation-comparator
description: Standalone multi-panel geospatial comparison library built with Angular 21, Angular Material M2 (--mat-sys-*), arlas-web-components, MapLibre GL JS, and headless maplibre-gl-swipe.
colors:
  primary: "#2196F3"
  on-primary: "#FFFFFF"
  secondary: "#FF4081"
  error: "#F44336"
  warning: "#F0AD4E"
  success: "#5CB85C"
  on-success: "#FFFFFF"
  background: "#FFFFFF"
  surface: "#FFFFFF"
  surface-container-low: "#F5F5F5"
  surface-container: "#EEEEEE"
  surface-container-high: "#E7E7E7"
  on-surface: "rgba(0, 0, 0, 0.87)"
  text-secondary: "#656565"
  outline: "rgba(0, 0, 0, 0.12)"
  overlay-border: "#A1A1A1"
  card-border: "#E9ECEF"
  hover: "rgba(208, 217, 226, 0.548)"
  dark:
    primary: "#2F6BFF"
    secondary: "#E33E6B"
    error: "#DE3730"
    background: "#0B0F19"
    surface: "#0E1525"
    surface-container-low: "#10182B"
    surface-container: "#131B2E"
    surface-container-high: "#1E293B"
    on-surface: "#F1F5F9"
    text-secondary: "#B7B7B7"
    outline: "rgba(255, 255, 255, 0.12)"
    overlay-border: "#293F70"
typography:
  dialog-title:
    fontFamily: Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif
    fontSize: 20px
    fontWeight: "700"
    lineHeight: "1.4"
  title:
    fontFamily: Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif
    fontSize: 18px
    fontWeight: "600"
    lineHeight: "1.4"
  subtitle:
    fontFamily: Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif
    fontSize: 16px
    fontWeight: "600"
    lineHeight: "1.4"
  content:
    fontFamily: Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif
    fontSize: 14px
    fontWeight: "400"
    lineHeight: "1.5"
  minor:
    fontFamily: Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif
    fontSize: 12px
    fontWeight: "400"
    lineHeight: "1.4"
rounded:
  sm: 4px
  md: 5px
  lg: 6px
  full: 9999px
spacing:
  xs: 4px
  sm: 5px
  md: 10px
  lg: 20px
motion:
  discrete:
    duration: 200ms
    timingFunction: "cubic-bezier(0.4, 0, 0.2, 1)"
  continuous:
    duration: 0ms
    timingFunction: linear
components:
  topbar:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    height: 40px
    padding: 10px
  layout-toggle-active:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.primary}"
    rounded: "{rounded.sm}"
    height: 30px
  sidebar:
    backgroundColor: "{colors.surface-container-low}"
    textColor: "{colors.on-surface}"
    width: 320px
  item-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 10px
  panel-badge:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.sm}"
    typography: "{typography.minor}"
  panel-corner-overlay:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.sm}"
    padding: 6px
  swipe-handle:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    size: 36px
  shared-map-controls:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.sm}"
    padding: 4px
  map-control-button:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.sm}"
    size: 29px
---

## Overview

**`arlas-visualisation-comparator`** is a **full-screen cartocentric comparison workspace** designed to be embedded into any host Angular application sharing the ARLAS Material M2 theme.

- **UI Stack:** **Angular 21** (standalone, `OnPush`, Signals, zoneless-compatible) · **Angular Material (M2 + `--mat-sys-*`)** · **`arlas-web-components`** (`CogModalComponent`, `CogLegendComponent`) · **`arlas-map`** (`BasemapComponent`) · **MapLibre GL JS** · **`maplibre-gl-swipe` (headless)** · **`@ngx-translate/core`**.
- **Design Principles:**
  1. **Viewport-Locked Canvas (`100vw × 100vh`):** No global page scrolling (`overflow: hidden`). Scrolling is confined to the Assignment Sidebar item list (`6px` thin scrollbar) and modal contents.
  2. **Controlled Information Density:** Compact chrome (`40px` top bar, `30px` inline controls, `29px × 29px` unit map controls, `5px` / `10px` base gutters) maximizes usable cartographic surface across 2 to 4 simultaneous panels.
  3. **Flat Bordered Chrome Over Map Surfaces:** Floating overlays use crisp `1px` borders (`#A1A1A1` light / `#293F70` dark) with `4px` radius rather than heavy drop shadows, preserving legibility over light vector tiles, dark basemaps, and satellite imagery.
  4. **Native Light / Dark Theme Parity:** Inherits `--mat-sys-*` and `--arlas-sys-*` tokens from the host application; toggling `.dark-theme` switches the entire comparator automatically.
  5. **Strict CSS Encapsulation & BEM:** All styles follow the **BEM (`block__element--modifier`)** naming convention prefixed with `arlas-comparator-*` (e.g., `.arlas-comparator-card__header--active`) and are scoped to the comparator's root host container, including third-party overrides (MapLibre GL, headless `maplibre-gl-swipe`).

> **Token Governance:** The YAML front-matter tokens above are normative contracts. Any addition or modification to design tokens requires explicit human approval.

---

## Colors

The comparator **does not declare an independent Material theme**. It inherits the active Angular Material M2 light theme or `.dark-theme` from the host application (`arlas-web-components/assets/theme/_tokens.scss` and `_dark-theme-colors.scss`).

| Role | CSS Token | Light Value | Dark Value (`.dark-theme`) | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Primary** | `--mat-sys-primary` | `#2196F3` | `#2F6BFF` | Active layout toggle, active `[P1]..[P4]` button, Auto-assign CTA, opacity slider, visualisation trigger, Swipe handle, `:focus-visible` |
| **On Primary** | `--mat-sys-on-primary` | `#FFFFFF` | `#FFFFFF` | Text & icons on primary-filled surfaces |
| **Secondary** | `--mat-sys-secondary` | `#FF4081` | `#E33E6B` | Footprint outline highlight on sidebar card hover (with `1px` contrasting casing) |
| **Error** | `--mat-sys-error` | `#F44336` | `#DE3730` | Item loading error badge, panel total-failure box, WebGL context-loss alert |
| **Warning** | `--arlas-sys-warn-color` | `#F0AD4E` | `#F0AD4E` | Visualisation incompatibility badge, partial compatibility, non-blocking state warnings |
| **Success** | `--arlas-sys-success` | `#5CB85C` | `#5CB85C` | Export state confirmation (`--arlas-sys-on-success: white`) |
| **Background** | `--mat-sys-background` | `#FFFFFF` | `#0B0F19` | Root comparator backdrop |
| **Surface** | `--mat-sys-surface` | `#FFFFFF` | `#0E1525` | Top bar, panel corner overlays, shared map controls, item cards |
| **Surface Low** | `--mat-sys-surface-container-low` | `#F5F5F5` | `#10182B` | Assignment Sidebar backdrop, disabled assignment bar |
| **Surface Container** | `--mat-sys-surface-container` | `#EEEEEE` | `#131B2E` | Neutral pills, segmented control tracks |
| **Surface High** | `--mat-sys-surface-container-high` | `#E7E7E7` | `#1E293B` | Elevated control states, dark-mode internal dividers |
| **On Surface** | `--mat-sys-on-surface` | `rgba(0, 0, 0, 0.87)` | `#F1F5F9` | Primary text, UTC timestamps, constellation names, map control icons |
| **Secondary Text** | `--arlas-result-detailed-item-key-color` | `#656565` | `#B7B7B7` | Secondary metadata, empty-panel placeholder, `"No visualisation available"`, `"—"` readout |
| **Outline** | `--arlas-sys-outline` | `rgba(0, 0, 0, 0.12)` | `rgba(255, 255, 255, 0.12)` | Structural dividers, `1px` panel splitters, dashed card separator |
| **Overlay Border** | `--arlas-comparator-overlay-border` | `#A1A1A1` | `#293F70` | `1px` frame for unified panel corner overlays and shared map control block |
| **Card Border** | `--arlas-resultlist-border-color` | `#E9ECEF` | `#293F70` | Item card outer border |
| **Hover** | `--arlas-sys-on-hover` | `rgba(208, 217, 226, 0.548)` | `color-mix(in srgb, var(--mat-sys-primary) 10%, transparent)` | Interactive hover feedback |

---

## Typography

- **Global Interface:** `Roboto, "Helvetica Neue", sans-serif` (base `line-height: 1.5`).
- **Dialogs:** `Roboto, "Helvetica Neue", Arial, "Noto Sans", sans-serif`.
- **Tabular Numerics:** Apply `font-variant-numeric: tabular-nums;` on UTC timestamps (`DD/MM/YYYY HH:mm UTC`), global opacity percentages (`0%`–`100%`), and live hover radiometric values.

| Token | Size | Weight | Usage |
| :--- | :--- | :--- | :--- |
| `--arlas-sys-dialog-title-font-size` | `20px` | `700` | Reused `CogModalComponent` title |
| `--arlas-sys-title-font-size` | `18px` | `600` | Section or dialog headings |
| `--arlas-sys-subtitle-font-size` | `16px` | `600` | Item card titles, panel empty/error headings |
| `--arlas-sys-content-font-size` | `14px` | `400` / `600` | Top bar controls, Auto-assign CTA, panel identifier & constellations, visualisation trigger, legend & readout |
| `--arlas-sys-minor-font-size` | `12px` | `400` / `500` | UTC timestamps, `[P1]..[P4]` buttons, mode switch, tooltips, compact status badges |

- **Iconography:** **Material Symbols Outlined** via `<mat-icon>` (`16px` minor, `20px` content/map controls, `24px` Swipe handle & alerts).

---

## Layout

Functional layout rules and panel preservation behaviour are defined in [`ergonomics.md`](./ergonomics.md).

```text
+-----------------------------------------------------------------------+
| Top Control Bar (height: 40px, flex: 0 0 auto)                        |
+-------------------+---------------------------------------------------+
| Assignment        | Synchronised Map Area (flex: 1 1 auto)            |
| Sidebar           |   - Panel grid (CSS Grid + 1px splitters)         |
| (width: 320px,    |     OR headless maplibre-gl-swipe container       |
|  280px..360px,    |   - Unclipped overlay layer for corner overlays   |
|  internal scroll) |   - Shared Map Control Block (bottom-center)      |
+-------------------+---------------------------------------------------+
```

### Map Area Grid & Corner Overlay Positioning

| Layout Mode | Map Area Grid (`grid-template`) | `P1` Offset | `P2` Offset | `P3` Offset | `P4` Offset |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`side-by-side`** | `1fr 1fr` | `top: 5px; left: 5px` | `top: 5px; right: 5px` | — | — |
| **`swipe`** | Single frame (`maplibre-gl-swipe`) + unclipped overlay layer | `top: 5px; left: 5px` | `top: 5px; right: 5px` | — | — |
| **`three-columns`** | `1fr 1fr 1fr` | `top: 5px; left: 5px` | `top: 5px; left: 50%; transform: translateX(-50%)` | `top: 5px; right: 5px` | — |
| **`grid-2x2`** | `1fr 1fr / 1fr 1fr` | `top: 5px; left: 5px` | `top: 5px; right: 5px` | `bottom: 5px; left: 5px` | `bottom: 5px; right: 5px` |

- **Narrow panel wrapping:** Corner overlays enforce `max-width: calc(100% - 10px)` with `flex-wrap: wrap`.
- **Bottom-bar clearance in `grid-2x2`:** `P3` and `P4` overlays keep horizontal clearance from the bottom-center shared map control block, which sits on a higher `z-index`.

---

## Elevation & Depth

All layers sit inside a dedicated stacking context (`isolation: isolate;` on the root host) so they never clash with host layouts or Angular CDK overlays:

| Z-Index Token | Value | Layer / Component |
| :--- | :--- | :--- |
| `--arlas-comparator-z-canvas` | `0` | MapLibre GL canvases & `1px` panel splitters |
| `--arlas-comparator-z-loading` | `5` | Non-blocking per-panel `<mat-progress-bar>` (`height: 3px`) |
| `--arlas-comparator-z-swipe` | `10` | Swipe vertical divider & handle (`maplibre-gl-swipe`) |
| `--arlas-comparator-z-overlay` | `20` | Unified panel corner overlays (unclipped in Swipe mode) & inline error / WebGL-loss banners |
| `--arlas-comparator-z-controls` | `30` | Shared global map control block & collapsed sidebar reopen tab (`24px × 26px`) |
| `--arlas-comparator-z-chrome` | `40` | Assignment Sidebar (expanded) & Global Top Control Bar |
| `--arlas-comparator-z-popover` | `50` | Basemap selector popover (`BasemapComponent`) |
| `--arlas-comparator-z-cdk` | `1000+` | Angular Material CDK overlays (`MatDialog`, `MatMenu`, `MatTooltip`, `MatSnackBar`) |

---

## Shapes

- **Flat Bordered Chrome (`4px` radius):** Unified panel corner overlays, shared map control block, clickable visualisation trigger, square Multi-panel `[Pn]` buttons, and toggle tabs.
- **Cards & Dialog Entries (`5px`–`6px` radius):** Sidebar item cards (`5px`), basemap thumbnails, and `CogModalComponent` entries (`6px`).
- **Circular / Pill (`50%` / `9999px`):** Swipe circular handle (`36px × 36px`), Single-choice `[Pn]` pill buttons, and radio indicators.
- **Internal Card Divider:** `1px dashed var(--arlas-sys-outline)` separating the upper descriptive card from the lower assignment bar.

---

## Motion & Micro-interaction

- **Discrete UI Transitions:** `200ms cubic-bezier(0.4, 0, 0.2, 1)` for button hovers, sidebar collapse/expand, and legend toggle.
- **Continuous High-Frequency Interactions (`0ms` CSS transition):** Camera synchronisation, global opacity slider updates, Swipe handle dragging, and live hover radiometric readout update synchronously at display refresh rate (`requestAnimationFrame`, outside Angular change detection) with zero CSS transition delay.
- **Reduced Motion (`prefers-reduced-motion: reduce`):** Suppress decorative transitions and indeterminate animations; keep immediate state updates.

---

## Do's and Don'ts

### Do
- **Reuse Angular Material components** (`MatButtonToggleModule`, `MatSliderModule`, `MatButtonModule`, `MatIconModule`, `MatMenuModule`, `MatTooltipModule`, `MatProgressBarModule`, `MatDialogModule`, `MatSnackBarModule`) and `CogModalComponent`, `CogLegendComponent`, and `BasemapComponent`.
- **Use `--mat-sys-*` and `--arlas-sys-*` tokens** (or `--arlas-comparator-*` `:host` variables with system fallbacks) for automatic Light / `.dark-theme` support.
- **Use the `arlas` selector prefix**, `.scss` stylesheets (`angular.json`), and **BEM (`block__element--modifier`)** class naming prefixed with `arlas-comparator-*`.
- **Use flat `1px` bordered chrome (`4px` radius)** on all overlays floating over map canvases.
- **Scope all third-party overrides** (`maplibre-gl`, `maplibre-gl-swipe`) inside the comparator's root selector.

### Don't
- **Never hardcode raw `white` / `black` / hex colors** for surfaces, text, or borders without `--mat-sys-*` / `--arlas-sys-*` tokens.
- **Never use generic unscoped class names** (e.g. `.header`, `.card`, `.active`) or deep descendant selectors instead of BEM.
- **Never stack heavy drop shadows** on map overlays or sidebar cards; rely on crisp `1px` borders.
- **Never introduce global page scrolling** on `html` / `body` or allow `Escape` to exit the comparator view.
- **Never leak unscoped global CSS** into the host application.
