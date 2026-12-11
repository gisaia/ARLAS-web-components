# Product Overview & Functional Scope

> **Living Document Guideline:** Keep this document synchronized with the high-level business vision. Whenever project goals, primary user personas, or product boundaries expand, update this file first before specifying individual features.

---

## 1. Executive Summary

- **Project Name:** arlas-visualisation-comparator
- **Core Mission:** To provide geospatial analysts and scientists with an interactive visual and cartographic environment enabling them to compare between 2 and 4 groups of geospatial items simultaneously. These groups are displayed in 2 to 4 synchronised panels, with one group per panel. The aim is to assess the differences in a single observation over time or across different sensors.
- **Target Value:** This standalone view accelerates visual change detection and ensures reproducible analysis through deterministic auto-assignment and full comparison state export and restoration.

---

## 2. Actors & Personas

Identify the human users, upstream callers, or automated agents interacting with the system.

| Actor | Type (Human / System / Service) | Primary Objectives & Responsibilities |
| :--- | :--- | :--- |
| **Geospatial Analyst / Scientist** | Human | 	Compares 2 to 4 groups of Earth observation items across dates, sensors, or spectral visualizations; manages panel assignments, layouts, opacity, and synchronized map navigation; inspects radiometric values on hover; exports comparison states. |
| **Calling Application (Host Screen)** | System / Upstream Caller | Handles upstream item selection, opens the standalone comparison view with the selected items (and an optional saved comparison state), receives exported comparison states for persistence or sharing, and resumes control when the view is closed. |

---

## 3. Functional Scope Boundaries

Explicitly define what the system is designed to do and what is deliberately out of scope.

### In Scope
- Standalone full-screen comparison view, independent of its calling context.
- Automatic initial geographic framing on open to the bounding footprint of all provided items (default when no initial Comparison State is provided).
- **Initialisation from a Comparison State:** Ability to open the comparison view directly in a pre-established configuration (layout, items placed in panels and their associated assignment modes, active visualisations per panel, global opacity, synchronised map view parameters, and Assignment Sidebar state). Any parameter omitted from the provided state takes its default value; any item missing from the provided items (or without a visualisation) is ignored without blocking opening, and any visualisation that has become incompatible with all items in a panel falls back to the default visualisation of the first item in that panel.
- **Comparison State export:** Ability to extract the complete current state of the comparison view at any time via a dedicated action, allowing the user or the calling application to save it, share it, or reopen the view later in that exact configuration.
- Unified time reference: all dates and times in the view are displayed in **Coordinated Universal Time (UTC)** to the minute (`DD/MM/YYYY HH:mm UTC`).
- Comparison of 2 to 4 groups displayed in 2 to 4 simultaneous panels, one group per panel (no single-panel layout).
- Unlimited number of items per panel: mosaic when contiguous; when overlapping in V1, deterministic stacking by ascending acquisition date (newest item rendered on top, and in alphabetical order by identifier in case of a tie).
- Display modes: **Side-by-side** (2 to 4 panels) and **Swipe** (strictly restricted to 2 panels, with a vertical handle initialised by default at the centre at 50%, Panel 1 unified corner overlay anchored top-left, and Panel 2 unified corner overlay anchored top-right).
- Available layouts:
  - **2 panels Side-by-side** (left/right) — **default active layout on open when no initial state is provided, with no item pre-assigned to any panel (strictly manual initial state)** — or **Swipe** (2 panels). Switching between "Side-by-side" and "Swipe" fully preserves groups `P1` and `P2` along with their active visualisations.
  - **3 columns** (3 horizontally aligned panels, each occupying one-third of the width).
  - **2x2 grid** (4 panels).
  - *Reducing the number of panels:* switching to a layout with fewer panels immediately unassigns items from the removed panels (e.g. `P3` and `P4` are cleared when switching from 4 to 2 panels, freeing their items in the Assignment Sidebar with no hidden state).
  - *Adding a panel (increasing the number of panels):* switching to a layout with more panels (from 2 to 3 or 4 panels, or from 3 to 4 panels) fully preserves existing groups and their active visualisations (e.g. `P1` and `P2`), switches to "Side-by-side" mode if the view was in "Swipe", opens the new panel(s) (`P3`, `P4`) in an empty state over the synchronised basemap (*"Panel Pn — No item assigned"*), and expands the assignment button grid (`[P1]..[PN]`) in the Assignment Sidebar without re-running Auto-assignment.
- Handling of special states (empty panels, items without visualisation, loading, and errors):
  - **Empty panel:** a panel with no assigned items displays only the synchronised basemap and a neutral corner overlay (*"Panel Pn — No item assigned"*), hiding its metadata, legend, and visualisation trigger.
  - **Item without visualisation:** an item with no configured visualisation appears in the Assignment Sidebar with its assignment controls disabled and the label *"No visualisation available"*, and is ignored by Auto-assignment.
  - **Loading in progress:** while one or more items in a panel are loading, a non-blocking and very light visual progress indicator is displayed in that panel without freezing synchronised navigation.
  - **Display error:** if an item fails to load, the other valid items in the panel remain displayed normally while the failing item's card indicates an error in the Assignment Sidebar; if all compatible items in the panel fail, the panel displays an explicit error message while keeping its corner overlay and the ability to change visualisations by clicking directly on the active visualisation name.
- Full and continuous cartographic synchronisation (**pan, zoom, North orientation/bearing, pitch/tilt, 3D terrain, and basemap**) with no option to disable it.
- Independent visualisation per panel (changed by clicking directly on the active visualisation name in the panel's corner overlay) with an optional, user-toggleable legend attached to the same corner overlay displaying the radiometric value on hover:
  - **Initialisation:** when a first item (or group of items) is assigned to an empty panel (without a visualisation imposed by an initial state), the panel adopts the default visualisation of the first item in the group (the most recent visualisable item by acquisition date, broken by identifier in case of a tie), or otherwise the first available visualisation for that item.
  - **Retention and recalculation:** when a panel already has an active visualisation, adding or removing items does not change that visualisation, unless removing the last compatible item makes the active visualisation unavailable for all remaining items in the panel — in which case the panel automatically falls back to the default visualisation of the first remaining item.
  - **Heterogeneity:** when multi-sensor / multi-constellation items are present within the same panel, the selector offers **the union** of visualisations available across the items in the group. Any item in the group that does not support the active visualisation is not rendered on that panel's map and indicates this incompatibility with a warning badge in the Assignment Sidebar.
  - **Synchronised hover readout (optional, user-toggleable legend):** when the active visualisation provides a legend and the user has it shown, hovering over a geographic coordinate on the map simultaneously displays, in the legend attached to each active panel's corner overlay (regardless of the chosen global opacity, including at 0%), the radiometric value of the topmost visible item at that coordinate, or **`"—"` (No data)** if the coordinate lies outside the footprint of the panel's displayed items or has no value.
- Single global opacity slider (from 0% to 100%, **initialised to 100% by default when no initial state is provided**) to reveal the reference basemap beneath all panels; no per-panel or per-item opacity control is offered in V1.
- Active panel unified corner overlay (anchored in the outermost corner of each panel according to the active layout, combining metadata and the attached optional user-toggleable legend), computed **exclusively from compatible items actually displayed** in the panel: Panel identifier (`P1`..`P4`), Constellation(s), clickable Active visualisation name, and strict arithmetic mean date (`DD/MM/YYYY HH:mm UTC`), with the time range formatted as **`From [Min date/time] to [Max date/time] UTC`** displayed exclusively in a tooltip on hover over the mean date (no tooltip when only a single item is displayed or when all displayed items share the exact same acquisition date/time to the minute).
- Collapsible Assignment Sidebar, sorting items by **descending acquisition date** (newest at the top), where each entry combines a **descriptive item card** (preview thumbnail, title, and configured metadata with UTC dates, no selection checkbox, compact icon-only **"Center on item"** action, and temporary highlighting of the **footprint outline across panels on hover**) and a **bottom assignment bar** grouping the individual mode switch (**"Single-choice" active by default when no initial state is provided**, with active button toggleable off on click, or **"Multi-panel"**; fallback keeping the first panel in `P1` to `P4` order), status indicators, and the `[P1]..[PN]` button grid mirroring the active layout while visually reflecting the active selection mode (radio-style vs. multi-select).
- Deterministic Auto-assignment based on the number of panels (2, 3, or 4) in the active layout (applied only to items that have at least one visualisation):
  - *Common rules:* any Auto-assignment **completely resets** previous assignments and visualisations. If the number of generated groups is lower than the number of panels in the active layout, the layout is not changed and surplus panels remain empty over the basemap.
  - **By constellation:** sets all visualisable items to *Single-choice* mode and groups them by constellation. Panels `P1` through `PN` are populated by **descending item count, then alphabetical order**. If the number of constellations exceeds the number of panels, only the most represented constellations are retained (ties broken by **most recent acquisition date**, then alphabetical order); items from minority constellations remain unassigned in the Assignment Sidebar.
  - **By acquisition date / period:** sets all visualisable items to *Single-choice* mode and distributes 100% of them across the panels by minimising intra-group temporal spread and maximising inter-group gaps (no visualisable item left unassigned). Items sharing the exact same acquisition date/time are **inseparable** and always belong to the same group; in the event of strict temporal equidistance between two groups, the midpoint item is attached to the **most recent** group. Panels `P1` through `PN` are populated in **ascending chronological order** (from the oldest group in `P1` to the newest).
  - **All items in every panel:** sets all visualisable items to *Multi-panel* mode and assigns them to each active panel. Each panel is initialised with the default visualisation of the first item (the most recent), or the first available visualisation otherwise.
- Individual removal of an item from a group via the Assignment Sidebar (by clicking the active button in Single-choice mode or deselecting it in Multi-panel mode).
- Shared cartographic controls (single global control block for the entire map area): Zoom in (+), Zoom out (-), Pan, Reset North (compass), 3D Terrain / 2D View toggle, and Basemap selector.

### Out of Scope (Non-Goals)

#### Deferred to V2
- Manual management and customisation of visualisation layer stacking order within a single panel.
- Management of a saved comparisons library and generation of persistent sharing links (beyond the Comparison State input and export already supported in V1).

#### Strictly Out of Scope
- Entry conditions into comparison mode and upstream item selection (responsibility of the calling application).
- Globe mode (3D spherical projection).
- Desynchronisation of navigation or basemap across panels.
- Simultaneous comparison of more than 4 panels (or a single-panel layout).