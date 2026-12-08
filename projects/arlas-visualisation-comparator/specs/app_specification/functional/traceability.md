## 1. Traceability Matrix (Decisions D1–D11 → FR → Acceptance Criteria)

| Workshop Decision | Subject | Associated Functional Rules (FR) | Acceptance Criteria (AC) | Compliance Status |
|---|---|---|---|---|
| **D1** | Standalone full-screen comparison view (independent of calling context) | **FR-01** | **AC-01** | Compliant (standalone and agnostic of the calling screen) |
| **D2** | Entry point and upstream item selection | Section **## 3. Functional Scope Boundaries → ### Out of Scope (Non-Goals) → #### Strictly Out of Scope** | — | Out of scope for the comparison view (responsibility of the calling screen) |
| **D3** | 2 to 4 panels & unlimited multi-items per panel | **FR-05, FR-06** | **AC-07, AC-08** | Compliant (mosaic / deterministic stacking by ascending date) |
| **D4** | Side-by-side (2 by default), Swipe (2 panels), 3 columns, 2x2 grid layouts | **FR-03, FR-08 to FR-12** | **AC-01, AC-07** | Compliant (preserved across Side-by-side / Swipe and panel addition, unassignment on reduction) |
| **D5** | Full and permanent cartographic synchronisation | **FR-13** | **AC-11** | Compliant (navigation, 3D terrain, and basemap continuously synchronised) |
| **D6** | Single global opacity slider in V1, manual stacking order deferred to V2 | **FR-06, FR-16** | **AC-01, AC-08, AC-10** | Compliant (100% default opacity, manual reordering in V2) |
| **D7** | Header metadata in UTC (Constellations, Visu, Mean date, Time range) & item cards | **FR-04, FR-22, FR-23, FR-27** | **AC-01, AC-08, AC-09** | Compliant (computed strictly on displayed items, UTC to the minute) |
| **D8** | Collapsible Assignment Sidebar (per-item Single-choice / Multi-panel, mirror grid) & Deterministic Auto-assignment | **FR-26 to FR-36** | **AC-01 to AC-06, AC-12** | Compliant (Constellation, Acquisition date / period, All items) |
| **D9** | Independent visualisation per panel, heterogeneity handling & synchronised hover legend | **FR-17 to FR-21, FR-24, FR-25** | **AC-09, AC-10, AC-12** | Compliant (initialisation, retention/recalculation, union, synchronised values / `"—"`) |
| **D10** | Individual removal from Assignment Sidebar and empty panels kept over basemap | **FR-07, FR-11, FR-12, FR-30, FR-31** | **AC-06, AC-07** | Compliant (removal on click in Single-choice or Multi-panel, empty panel retained) |
| **D11** | Shared cartographic controls (Zoom, Pan, North, 3D Terrain/2D, Basemap), Globe excluded | **FR-14, FR-15** | **AC-11** | Compliant (single shared control block, Globe strictly excluded) |
| **INIT** | Blank default opening, initialisation from a provided state & current state export | **FR-02, FR-03, FR-37 to FR-39** | **AC-01, AC-13** | Compliant (strictly manual by default, direct state restoration and export in V1) |