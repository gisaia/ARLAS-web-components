# Core Workflows & User Journeys

> **Living Document Guideline:** Document high-level, multi-step user journeys and system-level batch workflows here. Individual detailed scenarios belong in `specs/features/<feature-name>/spec.md` and `specs/validation_and_testing/gherkin_scenarios/`.

---

## 1. Priority Scenarios
1. **Temporal and multi-sensor evolution observation:** Compare images acquired on different dates or by distinct sensors (e.g. Sentinel-2, Landsat-8) over the same geographic footprint.
2. **Multi-spectral comparison / different representations:** Compare the same item (or group of items) displayed under distinct spectral visualisations (e.g. natural color composite B04/B03/B02 vs. false color infrared composite B08/B04/B03 for vegetation cover analysis).

```mermaid
flowchart LR
    A[Open with provided items] --> B{Initial state provided?}
    B -->|No: default| C[2 empty panels layout + Global framing + 100% opacity]
    B -->|Yes: restore| D[Direct application of provided Comparison State]
    C --> E[Exploration, distribution, and comparison across 2 to 4 synchronised panels]
    D --> E
    E --> F[On-demand export of current Comparison State]
```

---

## 2. User Journeys

### 2.1 Nominal Journey: Multi-Date Comparison of 3 Items
1. On open without an initial state provided, the view automatically frames the bounding footprint of the 3 provided items and global opacity is set to **100%**. The **"2 panels Side-by-side"** layout (empty over the basemap, corner overlays *"Panel P1 / P2 — No item assigned"*) is selected by default and no item is assigned to any panel (strictly manual). The left Assignment Sidebar is expanded and lists the 3 items sorted from newest to oldest (dates in UTC), in "Single-choice" mode by default with `[P1] [P2]` buttons. Hovering over a card in the sidebar highlights the item's footprint outline on the panels.
2. The user selects the **"3 columns"** layout: the map area displays 3 empty panels and each item's button grid updates to `[P1] [P2] [P3]`.
3. The user clicks "Auto-assign" and selects the **"By acquisition date / period"** criterion.
4. Temporal grouping distributes the 3 items in ascending chronological order from `P1` (oldest) to `P3` (newest), displaying a non-blocking progress indicator in each panel while loading.
5. Each panel displays its item's default visualisation along with its corner overlay (panel identifier, constellation, clickable visualisation name, mean date in `DD/MM/YYYY HH:mm UTC` format, and attached optional user-toggleable legend; no time range tooltip is shown on hover because each panel contains only a single displayed item).
6. The user selects a different visualisation in each panel by clicking directly on the active visualisation name, then hovers over a plot of interest: the visible attached legends of `P1`, `P2`, and `P3` simultaneously display the radiometric value of that geographic point on each of the 3 dates (and display `"—"` for any panel whose item does not cover the hovered point).
7. The user pans the map, zooms, or changes the basemap via the global control block: all 3 panels respond synchronously.
8. The user adjusts the global opacity slider from 100% to 80%: the reference basemap shows through uniformly beneath all 3 panels while hover value readout remains active.
9. The user clicks "Close": the comparison view closes and the user returns to the calling screen.

### 2.2 Alternate Journey 1: Comparing 2 Visualisations of the Same Item (Scenario 2)
1. On open with a single item, the map is framed to that item's footprint and the **"2 panels Side-by-side"** layout is active by default.
2. In the left Assignment Sidebar, on the item's card (initially in "Single-choice" mode), the user enables **"Multi-panel"** mode via the assignment switch.
3. On that item's card, the user selects `P1` and `P2`.
4. Panel 1 and Panel 2 both load the item's default visualisation.
5. On Panel 1, the user clicks directly on the active visualisation name in the corner overlay and chooses "True Color (B04/B03/B02)".
6. On Panel 2, the user clicks directly on the active visualisation name and chooses "False Color Infrared (B08/B04/B03)".
7. Both panels display the two distinct spectral visualisations of the same item (with no time range tooltip on mean date hover since each panel contains only one item).
8. The user switches to the **"Swipe"** layout: groups `P1` and `P2` along with their respective visualisations are fully preserved, `P1`'s unified corner overlay (metadata and attached optional legend) anchors top-left, `P2`'s anchors top-right, and the vertical handle centred by default at **50%** allows swiping between the natural view and the infrared view while simultaneously comparing their hover values.

### 2.3 Alternate Journey 2: Exceeding Panel Count During Auto-Assignment by Constellation and Heterogeneity
1. The user opens the comparison view with 8 items spread across 6 different constellations.
2. They select the **"2x2 grid"** layout (4 panels).
3. The user clicks "Auto-assign" and selects the **"By constellation"** criterion.
4. Partitioning identifies 6 distinct constellations (> 4 available panels).
5. The application resets the panels and assigns the 4 retained constellations to `P1..P4` (by descending item count, and in case of a tie by most recent acquisition date then alphabetical order), leaving the items of the 2 remaining constellations unassigned in the Assignment Sidebar.
6. The user manually assigns one of the remaining items to Panel `P1`: `P1`'s active visualisation is preserved and its selector now offers the union of visualisations in the group. If this added item does not support `P1`'s active visualisation, it remains hidden on `P1`'s map, displays an incompatibility badge in the Assignment Sidebar, and is excluded from `P1`'s header metadata computation.
7. If the user then switches to the **"Side-by-side"** layout (2 panels), panels `P3` and `P4` are removed and their items immediately become unassigned again in the Assignment Sidebar. If they subsequently switch to **"3 columns"**, the groups and visualisations of `P1` and `P2` are preserved and a third panel `P3` opens in an empty state.

### 2.4 Alternate Journey 3: Removing Items, Visualisation Recalculation, and Keeping an Empty Panel
1. A **"3 columns"** layout is selected and Panel 2 contains 2 items from different dates (stacked with the most recent acquisition on top, displaying the mean date in the header and revealing the time range `From ... to ... UTC` in a tooltip on hover over the mean date).
2. The user removes a first item from Panel 2 (by clicking the active `P2` button in Single-choice mode, or deselecting `P2` in Multi-panel mode): the item disappears from Panel 2, the time range tooltip is no longer available on mean date hover since only one item remains, and if the active visualisation is not supported by the remaining item, the panel automatically falls back to that remaining item's default visualisation.
3. The user removes the last remaining item from Panel 2.
4. Panel 2 no longer contains any items: it remains open over the synchronised basemap, hides its legend and visualisation trigger, and displays the neutral corner overlay *"Panel P2 — No item assigned"*.

### 2.5 Alternate Journey 4: Exporting and Reopening with a Comparison State
1. The user configures an analysis in the **"2x2 grid"** layout, distributes several items across `P1`, `P2`, and `P3`, selects specific visualisations per panel, sets global opacity to 70%, and zooms in on an area of interest with 3D terrain enabled.
2. The user triggers the **"Export state"** action from the top bar: the complete current Comparison State is extracted.
3. Later, the comparison view is opened directly with the corresponding items along with this Comparison State.
4. The view immediately restores the **"2x2 grid"** layout, places the items back into `P1`, `P2`, and `P3` with their respective assignment modes and visualisations, leaves `P4` empty, sets global opacity to 70%, and restores the exact framing as well as 3D terrain.