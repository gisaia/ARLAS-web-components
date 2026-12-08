## 1. Functional Rules (FR)

### 1.1 Opening, Initial Framing, and Time Reference
* **FR-01:** The comparison view is displayed full-screen, standalone, and independent of its calling context; clicking the "Close" button closes the view and returns the user to the calling screen.
* **FR-02:** When no framing is provided in an initial state, the map area automatically frames the bounding geographic footprint of all provided items on open.
* **FR-03:** When no initial state is provided on open, the "2 panels Side-by-side" layout is selected by default and no item is pre-assigned to any panel (strictly manual initial state).
* **FR-04:** All dates and times displayed in the comparison view (Assignment Sidebar and panel headers) are expressed in Coordinated Universal Time (UTC) to the minute (`DD/MM/YYYY HH:mm UTC`).

### 1.2 Panels, Groups, and Item Stacking
* **FR-05:** The comparison view supports 2 to 4 simultaneous map panels, with one group of items per panel (no 1-panel layout and no layout with more than 4 panels).
* **FR-06:** Each panel accepts an unlimited number of items. Contiguous items form a geographic mosaic; when overlapping in V1, items are deterministically stacked by ascending acquisition date (newest item rendered on top, and in alphabetical order by identifier in case of a tie), with manual customisation of stacking order deferred to V2.
* **FR-07:** A panel containing no assigned items remains open in the active layout: it displays only the synchronised basemap along with a streamlined header *"Panel Pn — No item assigned"*, hiding its metadata, legend, and visualisation selector.

### 1.3 Layouts and Comparison Modes
* **FR-08:** The exclusive layout selector offers four options: "Side-by-side" (2 left/right panels, active by default on open), "Swipe" (2 panels), "3 columns" (3 horizontally aligned panels, each occupying one-third of the width), and "2x2 grid" (4 panels).
* **FR-09:** In "Swipe" mode (strictly restricted to 2 panels), both panels share the same frame separated by a movable vertical handle initialised at the centre (50%), revealing Panel 1's full stack on the left and Panel 2's on the right; `P1`'s header and legend are anchored on the left and `P2`'s on the right.
* **FR-10:** Switching between "Side-by-side" (2 panels) and "Swipe" (2 panels) fully preserves groups `P1` and `P2` along with their active visualisations.
* **FR-11:** Switching to a layout with fewer panels immediately unassigns items from the removed panels (e.g. `P3` and `P4` when switching from 4 to 2 panels), freeing those items in the Assignment Sidebar with no hidden state.
* **FR-12:** Switching to a layout with more panels (from 2 to 3 or 4 panels, or from 3 to 4 panels) fully preserves existing panels' groups and active visualisations (returning to "Side-by-side" mode if "Swipe" mode was active), opens the new panel(s) in an empty state (*"Panel Pn — No item assigned"*) over the synchronised basemap, and updates the `[P1]..[PN]` button grid in the Assignment Sidebar without re-running Auto-assignment.

### 1.4 Synchronisation and Shared Cartographic Controls
* **FR-13:** Map navigation (pan, zoom, North orientation, pitch/tilt), 3D terrain activation, and basemap selection are permanently and continuously synchronised across all panels; no desynchronisation option is offered.
* **FR-14:** The global map area exposes a single shared control block acting simultaneously on all 2 to 4 panels: `Zoom in (+)`, `Zoom out (-)`, `Pan`, `Compass` (reset to North), `3D Terrain / 2D View`, and `Basemap selector`.
* **FR-15:** Globe mode (3D spherical projection) is strictly excluded from the comparison view.

### 1.5 Global Opacity, Per-Panel Visualisations, and Hover Legend
* **FR-16:** A single global opacity slider in the top bar (from 0% to 100%, initialised to 100% by default when no initial state is provided) simultaneously adjusts the transparency of all visualisations across all panels; no per-panel or per-item opacity control is offered in V1.
* **FR-17:** Visualisation is defined independently at the panel level: all displayed items within the same panel share the same visualisation, while separate panels may display different visualisations.
* **FR-18:** When a first item (or group of items) is assigned to an empty panel, the panel adopts the default visualisation of the first item in the group (the most recent visualisable item by acquisition date, broken by identifier in case of a tie), or otherwise the first available visualisation for that item.
* **FR-19:** When a panel already has an active visualisation, adding or removing items does not change that visualisation, unless removing the last compatible item makes the active visualisation unavailable for all remaining items in the panel — in which case the panel automatically falls back to the default visualisation of the first remaining item (the most recent).
* **FR-20:** A panel's "Change visualisation" button offers the union of visualisations available across all items assigned to the group. Any item in the group that does not support the active visualisation is not displayed on that panel's map and indicates this incompatibility with a warning badge in the Assignment Sidebar.
* **FR-21:** Each panel containing at least one displayed item displays a legend showing in real time and synchronously across all active panels (regardless of global opacity, including at 0%) the radiometric value of the topmost visible item beneath the hovered geographic coordinate, or **`"—"` (No data)** when outside the footprint or without a value.

### 1.6 Header Metadata and Loading/Error State Handling
* **FR-22:** When at least one item is displayed in a panel, the header presents, computed exclusively from compatible items actually rendered without error: the constellation(s), the active visualisation name, the strict arithmetic mean date (`DD/MM/YYYY HH:mm UTC`), and the time range formatted as **`From [DD/MM/YYYY HH:mm] to [DD/MM/YYYY HH:mm] UTC`**.
* **FR-23:** The time range is hidden in the header when only a single item is displayed in the panel or when all displayed items share the exact same acquisition date/time to the minute.
* **FR-24:** While one or more items in a panel are loading, a non-blocking visual progress indicator is displayed in that panel without freezing synchronised navigation.
* **FR-25:** If an item fails to load, the other valid items in the panel remain displayed normally while the failing item's card displays an error badge in the Assignment Sidebar; if all compatible items in a panel fail, the panel displays an explicit error message while keeping its header and the "Change visualisation" button.

### 1.7 Assignment Sidebar
* **FR-26:** The left Assignment Sidebar is collapsible (can be collapsed and re-expanded) by the user to maximise map space.
* **FR-27:** The Assignment Sidebar lists available items sorted by descending acquisition date (newest at the top, broken by identifier in case of a tie) as composite cards combining a descriptive card at the top (preview thumbnail without selection checkbox, title and configured metadata respecting UTC, optional access to details, and "Center on item" action) and a panel assignment control bar at the bottom.
* **FR-28:** Hovering over an item card in the Assignment Sidebar temporarily highlights its geographic footprint outline across all map panels, and the "Center on item" action frames the synchronised panels on that footprint.
* **FR-29:** An item with no configured visualisation appears in the Assignment Sidebar with the label *"No visualisation available"*, its assignment controls are disabled, and it is ignored by Auto-assignment.
* **FR-30:** Each visualisable item card provides an individual switch to toggle between "Single-choice" mode (active by default when no initial state is provided, exclusive `[P1]..[PN]` buttons where clicking the already active button deselects the panel and removes the item) and "Multi-panel" mode (simultaneous selection of multiple panels `[P1]..[PN]`).
* **FR-31:** If an item assigned to multiple panels is switched back from "Multi-panel" mode to "Single-choice" mode, only the first selected panel in `P1` to `P4` order is kept and the item is removed from the other panels.
* **FR-32:** The `[P1]..[PN]` assignment button grid on each item card mirrors the active layout: `[P1] [P2]` in "Side-by-side" or "Swipe", `[P1] [P2] [P3]` in "3 columns", and `[P1] [P2]` / `[P3] [P4]` on two rows in "2x2 grid".

### 1.8 Deterministic Auto-Assignment
* **FR-33:** Any action from the "Auto-assign" menu ignores items without a visualisation, completely resets previous assignments and visualisations, and preserves the active layout (if the number of generated groups is lower than the number of panels, surplus panels remain empty over the basemap).
* **FR-34:** The "By constellation" option sets all visualisable items to "Single-choice" mode, groups them by constellation, and populates `P1` through `PN` by descending item count then alphabetical order; if the number of constellations exceeds the number of panels, only the most represented constellations are retained (ties broken by most recent acquisition date then alphabetical order) and items from minority constellations remain unassigned in the Assignment Sidebar.
* **FR-35:** The "By acquisition date / period" option sets all visualisable items to "Single-choice" mode and distributes 100% of them across the panels by minimising intra-group temporal spread and maximising inter-group gaps, never separating items with the same acquisition date/time and attaching any equidistant item to the most recent group; panels `P1` through `PN` are populated in ascending chronological order (from oldest to newest).
* **FR-36:** The "All items in every panel" option sets all visualisable items to "Multi-panel" mode, assigns them to each panel of the active layout, and initialises each panel with the default visualisation of the first item (the most recent), or the first available visualisation otherwise.

### 1.9 State Initialisation and State Export
* **FR-37:** When a Comparison State is provided on open, the view directly applies that configuration: active layout, item assignments and assignment mode per panel, active visualisation of each panel, global opacity, synchronised map parameters (framing, orientation, pitch/tilt, 3D/2D terrain, basemap), and open/collapsed state of the Assignment Sidebar.
* **FR-38:** When opening with a provided state, any unspecified parameter takes its default value; any item referenced in the state that is missing from the provided items (or has no visualisation) is ignored without blocking opening, and if the saved visualisation for a panel is not supported by any of the items present in that panel, the panel adopts the default visualisation of the first remaining item.
* **FR-39:** The "Export state" action in the top bar extracts the complete current Comparison State at any time so it can be reopened later in an identical configuration.

---