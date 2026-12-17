# 0002: Swipe Mode Based on Headless `maplibre-gl-swipe`

- **Date:** 2026-12-02
- **Status:** proposed

## Context

"Swipe" mode superimposes `P1` (on the left) and `P2` (on the right) within the same frame separated by a vertical handle initialised at 50%, while fully preserving groups, visualisations, and unified corner overlays (headers and attached optional legends) when switching back and forth with "Side-by-side" mode. Two approaches were evaluated: implementing superimposition and CSS clipping (`clip-path`) across two panel components, or relying on the dedicated `maplibre-gl-swipe` library (MIT licence).

## Decision

Delegate map clipping and the interactive handle to `maplibre-gl-swipe` configured in *headless* mode (with its native layer selection panel and control button hidden), attached to panel `P1`'s map while `P1` and `P2`'s unified corner overlays (headers and attached optional user-toggleable legends) are projected into an unclipped overlay (anchored top-left for `P1` and top-right for `P2`).

## Consequences

- **Positive:** Smooth 60 fps mouse dragging and native camera/resize synchronisation; controlled footprint limited to **2 WebGL contexts** (`P1` + the control's internal secondary map), as panel `P2` from the grid view is unmounted without losing its logical state.
- **Negative / Tradeoffs:** Introduces a third-party dependency whose DOM is generated outside Angular (requiring dedicated CSS scoping) and requires explicitly driving the internal secondary map for behaviours not relayed natively (global opacity, stacking order, footprint outline, 3D terrain, basemap switching, `P2` error tracking, and keyboard accessibility of the handle).
