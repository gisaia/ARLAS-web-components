## 1. Acceptance Criteria (Given / When / Then)

### AC-01: Default Initial State on Open (Without Provided State), Geographic Framing, and UTC Reference
* **Given** the comparison view is opened without an initial state provided, with 3 visualisable items from different dates.
* **When** the view is displayed.
* **Then** the map area automatically frames the bounding footprint of the 3 items, global opacity is set to 100%, the "2 panels Side-by-side" layout is active by default with headers *"Panel P1 — No item assigned"* and *"Panel P2 — No item assigned"*, and the expanded Assignment Sidebar lists the 3 items sorted from newest to oldest (dates in UTC) in "Single-choice" mode with `[P1] [P2]` buttons deselected.

### AC-02: Spatial Highlighting, Quick Centering, and Collapsibility of the Assignment Sidebar
* **Given** the Assignment Sidebar is open and lists several item cards.
* **When** the user hovers over an item card.
* **Then** the outline of that item's geographic footprint is temporarily highlighted across all map panels.
* **When** the user clicks "Center on item" and then collapses the Assignment Sidebar.
* **Then** all panels synchronously frame that item's footprint and the Assignment Sidebar collapses to maximise map space.

### AC-03: Auto-Assignment by Acquisition Date / Period (Ordering, Inseparability, and Equidistance)
* **Given** 4 visualisable items (2 acquired simultaneously on `10/08/2026 10:15 UTC`, 1 on `20/08/2026 10:15 UTC`, 1 on `30/08/2026 10:15 UTC`) and the "Side-by-side" layout (2 panels).
* **When** the user clicks "Auto-assign" then "By acquisition date / period".
* **Then** previous assignments are reset, items switch to "Single-choice" mode, the 2 items from `10/08` remain inseparable in `P1` (oldest period) while the equidistant item from `20/08` joins the most recent group (`30/08`) in `P2`.

### AC-04: Auto-Assignment by Constellation (Exceeding Panel Count and Tie-Breaking)
* **Given** the "2x2 grid" layout (4 panels) and 8 items covering 6 constellations (including 3 constellations with 2 items and 3 constellations with 1 item).
* **When** the user clicks "Auto-assign" then "By constellation".
* **Then** `P1` through `P3` receive the 3 constellations of 2 items (sorted alphabetically), `P4` receives the 1-item constellation with the most recent acquisition date, and the 2 remaining items remain unassigned in the Assignment Sidebar.

### AC-05: Auto-Assignment "All Items in Every Panel"
* **Given** the "3 columns" layout and 2 visualisable items.
* **When** the user clicks "Auto-assign" then "All items in every panel".
* **Then** both items switch to "Multi-panel" mode, are both assigned to `P1`, `P2`, and `P3`, and each panel is initialised with the default visualisation of the most recent item.

### AC-06: Manual Assignment, Removal on Click, and Fallback from Multi-Panel to Single-Choice
* **Given** an item in "Multi-panel" mode simultaneously assigned to `P2` and `P3` in the "3 columns" layout.
* **When** the user switches that item's toggle to "Single-choice".
* **Then** only the first selected panel in order (`P2`) is kept and the item is removed from `P3`.
* **When** the user then clicks the active `P2` button on that item.
* **Then** `P2` is deselected without changing mode, the item is removed from `P2`, and `P2` remains open over the basemap with the header *"Panel P2 — No item assigned"*.

### AC-07: Layout Transitions (Side-by-Side, Swipe, Panel Reduction, and Panel Addition)
* **Given** the "2x2 grid" layout with items assigned to `P1`, `P2`, `P3`, and `P4`.
* **When** the user selects the "Side-by-side" layout (2 panels).
* **Then** `P3` and `P4` disappear, their items are immediately unassigned in the Assignment Sidebar, and each card's button grid changes to `[P1] [P2]`.
* **When** the user then switches to "Swipe".
* **Then** `P1` and `P2` along with their respective visualisations are fully preserved, separated by a vertical handle centred at 50% with `P1`'s header and legend anchored on the left and `P2`'s on the right.
* **When** the user then selects "3 columns" (or "2x2 grid").
* **Then** the view returns to "Side-by-side" mode, `P1` and `P2` fully preserve their groups and active visualisations, the new panel `P3` (as well as `P4` in 2x2 grid) opens in an empty state (*"Panel Pn — No item assigned"*), and the Assignment Sidebar's button grid expands accordingly.

### AC-08: Deterministic Stacking and Header Metadata Computation in UTC
* **Given** 2 compatible overlapping items in `P1`, acquired on `10/08/2026 10:00 UTC` and `12/08/2026 14:00 UTC`.
* **When** `P1` is displayed.
* **Then** the `12/08` item is rendered on top of the `10/08` item, and `P1`'s header displays the strict arithmetic mean date (`11/08/2026 12:00 UTC`) as well as the time range `From 10/08/2026 10:00 to 12/08/2026 14:00 UTC`.
* **When** the `10/08` item is removed from `P1`.
* **Then** the time range is hidden and only the date `12/08/2026 14:00 UTC` remains displayed.

### AC-09: Per-Panel Visualisations, Retention/Recalculation, and Sensor Heterogeneity
* **Given** `P1` displaying a Sentinel-2 item with the "True Color" visualisation.
* **When** a Sentinel-1 radar item (supporting only the "VV/VH" visualisation) is manually added to `P1`.
* **Then** "True Color" remains active on `P1`, `P1`'s visualisation selector offers the union ("True Color", "VV/VH", etc.), the Sentinel-1 item is hidden on `P1`'s map with an incompatibility badge in the Assignment Sidebar, and `P1`'s header includes only the metadata of the displayed Sentinel-2 item.
* **When** the user then removes the Sentinel-2 item from `P1`.
* **Then** since the "True Color" visualisation is no longer supported by any remaining item, `P1` automatically falls back to the Sentinel-1 item's default visualisation ("VV/VH"), displays it, and updates its header.

### AC-10: Synchronised Radiometric Hover Readout, Out-of-Footprint Handling, and Global Opacity
* **Given** `P1` and `P2` each displaying an item, and the global opacity slider lowered to 0%.
* **When** the user hovers over a geographic coordinate covered by `P1`'s item but outside the footprint of `P2`'s item.
* **Then** the basemap is fully visible beneath both panels, `P1`'s legend displays the radiometric value at the hovered point, and `P2`'s legend simultaneously displays `"—"`.

### AC-11: Permanent Cartographic Synchronisation and Shared Controls
* **Given** 3 panels displayed in the "3 columns" layout.
* **When** the user performs a pan, zoom, reset to North, 3D Terrain / 2D View toggle, or basemap change via the single shared control block.
* **Then** all 3 panels simultaneously and identically replicate the same view, terrain, and basemap parameters, with no desynchronisation option or Globe mode offered.

### AC-12: Handling of Items Without Visualisation, Loading, and Display Errors
* **Given** a list containing one item with no visualisation and two visualisable items assigned to `P1`, one of which has a failing stream.
* **When** loading runs in `P1`.
* **Then** the item without visualisation displays *"No visualisation available"* with its controls disabled in the Assignment Sidebar; a non-blocking progress indicator is displayed in `P1` during loading; then the valid item displays normally in `P1` while the failing item shows an error badge in the Assignment Sidebar (and if the only valid item is removed, `P1` displays an explicit error message while keeping its visualisation selector).

### AC-13: Exporting Current State and Opening Directly with a Provided State
* **Given** a comparison configured in the "3 columns" layout, with distinct items and visualisations in `P1` and `P2`, global opacity at 65%, and a specific geographic framing.
* **When** the user triggers the "Export state" action.
* **Then** the exported state captures the layout, item groups and their assignment modes, active visualisations per panel, opacity at 65%, synchronised map parameters, and Assignment Sidebar state.
* **When** the comparison view is opened with the corresponding items and this state provided as input.
* **Then** the view opens directly in "3 columns" with `P1` and `P2` populated with their respective items and visualisations, `P3` empty, opacity set to 65%, and the map positioned at the saved framing (any item in the state missing from the provided items being simply ignored without a blocking error).

---