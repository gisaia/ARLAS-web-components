# Product Overview and Functional Scope

> **Living Document Guideline:** Keep this document up to date with the high-level business vision. When project goals, primary user personas, or product boundaries change, update this file first. Do this update before you specify individual features.

---

## 1. Executive Summary

- **Project Name:** `arlas-visualisation-comparator`
- **Core Mission:** Give geospatial analysts and scientists an interactive visual and cartographic environment. This environment lets users compare 2 to 4 sets of geospatial data at the same time. The system shows these sets in 2 to 4 synchronized panels, with one set in each panel. The goal is to examine differences in one observation across time or across different sensors.
- **Target Value:** This independent view makes visual change detection faster. It also lets users repeat an analysis with deterministic Auto-assignment. Users can export a complete Comparison State and open it again later.

---

## 2. Actors and Personas

Identify the human users, calling systems, or automated services that use the system.

| Actor | Type (Human, System, or Service) | Primary Objectives and Responsibilities |
| :--- | :--- | :--- |
| **Geospatial Analyst or Scientist** | Human | Compares 2 to 4 groups of Earth observation items across dates, sensors, or spectral visualizations. Controls panel assignments, layouts, opacity, and synchronized map navigation. Inspects radiometric values when the pointer moves over the map. Exports Comparison States. |
| **Calling Application (Host Screen)** | System (Upstream Caller) | Controls item selection before the comparison view opens. Opens the independent comparison view with the selected items and an optional saved Comparison State. Gets exported Comparison States to save or share them. Takes control again when the comparison view closes. |

---

## 3. Functional Scope Boundaries

This section clearly defines what the system does and what the system does not do.

### In Scope

- **Independent full-screen view:** The product is an independent full-screen comparison view. It does not depend on the calling application context.
- **Automatic initial framing:** When the view opens without an initial Comparison State, the map automatically frames the bounding footprint of all given items.
- **Initialization from a Comparison State:** The view can open directly in a saved configuration. This configuration includes:
  - the layout,
  - the items in each panel and their assignment mode,
  - the active visualization for each panel,
  - the global opacity,
  - the synchronized map view parameters,
  - the Assignment Sidebar state.

  If a parameter is not in the given Comparison State, the system uses the default value for that parameter. If a listed item is not in the given items, or has no visualization, the system ignores that item and opens the view. If an active visualization does not work with any item in a panel, the panel uses the default visualization of its first item.
- **Comparison State export:** A specific action lets the user or the calling application export the complete current state of the view at any time. The user or calling application can save this state, share it, or open the view again later in that exact configuration.
- **Unified time reference:** The view shows all dates and times in Coordinated Universal Time (UTC) to the minute (`DD/MM/YYYY HH:mm UTC`).
- **Multi-panel comparison:** The view compares 2 to 4 groups in 2 to 4 panels at the same time. Each panel shows one group. A single-panel layout is not available.
- **Items in each panel:** Each panel accepts an unlimited number of items. When items are adjacent, the panel shows them as a mosaic. In V1, when items overlap, the panel stacks them in deterministic order from oldest to newest acquisition date. The panel shows the newest item on top. If two items have the same acquisition date, the panel sorts them by identifier.
- **Display modes:** The view has two display modes:
  - **Side-by-side:** Works with 2 to 4 panels.
  - **Swipe:** Works only with 2 panels. The default position of the vertical handle is at the center (50%). The Panel 1 header and legend stay on the left. The Panel 2 header and legend stay on the right.
- **Available layouts:**
  - **2 panels (Side-by-side or Swipe):** The Side-by-side layout (left and right) is the default layout when the view opens without an initial state. When the user changes between Side-by-side and Swipe, the system keeps groups `P1` and `P2` and their active visualizations.
  - **3 columns:** Three panels placed side by side in one row. Each panel uses one-third of the width.
  - **2x2 grid:** Four panels in a 2x2 grid.
  - **Decrease the number of panels:** When the user selects a layout with fewer panels, the system immediately removes the assignments from the removed panels. For example, a change from 4 panels to 2 panels clears `P3` and `P4`. Their items become unassigned in the Assignment Sidebar, with no hidden state.
  - **Increase the number of panels:** When the user selects a layout with more panels (from 2 to 3, from 2 to 4, or from 3 to 4):
    - The system keeps the current groups and their active visualizations (for example, `P1` and `P2`).
    - If the view is in Swipe mode, the system changes the mode to Side-by-side.
    - The system opens each new panel (`P3` or `P4`) empty over the synchronized basemap with the header *"Panel Pn — No item assigned"*.
    - The system expands the assignment button grid (`[P1]..[PN]`) in the Assignment Sidebar.
    - The system does not run Auto-assignment again.
- **Special states:**
  - **Empty panel:** A panel with no assigned items shows only the synchronized basemap and a neutral header (*"Panel Pn — No item assigned"*). The panel does not show its metadata, legend, or visualization selector.
  - **Item without visualization:** For an item with no visualization, the Assignment Sidebar shows the item with inactive assignment controls and the label *"No visualization available"*. Auto-assignment ignores this item.
  - **Load in progress:** While the system loads one or more items in a panel, the panel shows a visual progress indicator. This indicator does not block or stop synchronized navigation.
  - **Display error:** If an item fails to load, the panel continues to show the other valid items normally. The card for the failed item shows an error in the Assignment Sidebar. If all items that work with the active visualization fail to load, the panel shows a clear error message. In this case, the panel keeps its header and lets the user change the visualization.
- **Full and continuous cartographic synchronization:** All panels synchronize **pan, zoom, North orientation (bearing), pitch (tilt), 3D terrain, and basemap** continuously. The user cannot turn off synchronization.
- **Independent visualization for each panel:** Each panel has its own visualization selector and legend. The legend shows the radiometric value when the pointer moves over the map.
  - **Initial selection:** When an empty panel gets its first item or group without an initial state, the panel sets a visualization. It uses the default visualization of the newest item in the group. If that item has no default visualization, the panel uses its first available visualization.
  - **Keep and recalculate:** When a panel already has an active visualization, an added or removed item does not change it. But if the user removes the last compatible item, the active visualization becomes unavailable for all other items in the panel. In that case, the panel automatically changes to the default visualization of the first item still in the panel.
  - **Mixed sensors and constellations:** When a panel contains items from different sensors or constellations, the selector lists **all** visualizations available across those items (their union). If an item in the group cannot use the active visualization, the panel does not show that item on the map. The Assignment Sidebar shows a warning badge on that item.
  - **Synchronized pointer readout:** When the pointer moves over a geographic coordinate on the map, each active panel updates its legend at the same time. The legend shows the radiometric value of the top visible item at that coordinate. This readout works at all global opacity values, which includes 0%. If the coordinate is outside the footprint of the shown items, or has no value, the legend shows **`"—"` (No data)**.
- **Global opacity slider:** One global opacity slider goes from 0% to 100% and shows the reference basemap under all panels. When the view opens without an initial state, the default value is **100%**.
- **Metadata in the active panel header:** The system calculates header metadata **only from items shown** in the panel that work with the active visualization. The header shows:
  - the constellation or constellations,
  - the active visualization,
  - the exact arithmetic mean date (`DD/MM/YYYY HH:mm UTC`),
  - the time range in the format **`From [Min date/time] to [Max date/time] UTC`**.

  The header does not show the time range when the panel shows only one item. It also does not show the time range when all shown items have the exact same acquisition date and time to the minute.
- **Collapsible Assignment Sidebar:** The user can close and open the Assignment Sidebar. It sorts items from **newest to oldest acquisition date** (newest at the top). Each item entry has two parts:
  - **Descriptive item card:** Shows a preview thumbnail, a title, and the set metadata with UTC dates. It has no selection checkbox. It includes a quick **"Center on item"** action. When the pointer moves over the card, the view temporarily highlights the **footprint outline across all panels**.
  - **Bottom assignment bar:** Groups the mode switch, status indicators, and the `[P1]..[PN]` button grid that matches the active layout. The mode switch lets the user select **"Single-choice"** or **"Multi-panel"**. When the view opens without an initial state, **"Single-choice"** is active by default. In Single-choice mode, a click on the active panel button removes the assignment. When the user changes an item from Multi-panel to Single-choice, the item stays only in its first assigned panel in `P1` to `P4` order.
- **Deterministic Auto-assignment:** Auto-assignment uses the number of panels (2, 3, or 4) in the active layout. It applies only to items that have at least one visualization.
  - **Common rules:** Each Auto-assignment **completely resets** previous assignments and visualizations. If the system makes fewer groups than the number of active panels, the layout does not change. The extra panels stay empty over the basemap.
  - **By constellation:** The system sets all items with a visualization to *Single-choice* mode and groups them by constellation. It fills panels `P1` to `PN` from **highest to lowest item count, then in alphabetical order**. If there are more constellations than panels, the system keeps only the constellations with the most items. If two constellations have the same item count, the system selects the one with the **newest acquisition date**, then uses alphabetical order. Items from other constellations stay unassigned in the Assignment Sidebar.
  - **By acquisition date or period:** The system sets all items with a visualization to *Single-choice* mode and puts 100% of them in the panels. No item with a visualization stays unassigned. The system makes the time spread inside each group as small as possible. It makes the time gap between groups as large as possible. Items with the exact same acquisition date and time **cannot be separated** and always stay in the same group. If an item is at an equal time distance between two groups, the system puts it in the **newest** group. The system fills panels `P1` to `PN` from **oldest group (`P1`) to newest group**.
  - **All items in every panel:** The system sets all items with a visualization to *Multi-panel* mode and assigns them to each active panel. Each panel starts with the default visualization of its newest item. If that item has no default visualization, the panel uses its first available visualization.
- **Individual item removal:** The user can remove one item from a group in the Assignment Sidebar. In Single-choice mode, the user clicks the active panel button. In Multi-panel mode, the user clicks the active panel button again to remove the selection.
- **Shared cartographic controls:** One global control block controls the full map area. It includes:
  - Zoom in (`+`),
  - Zoom out (`-`),
  - Pan,
  - Reset North (compass),
  - 3D Terrain and 2D View switch,
  - Basemap selector.

### Out of Scope (Non-Goals)

#### Deferred to V2
- Manual change of the visualization layer stack order in one panel.
- A saved comparison library and permanent share links. (V1 includes only Comparison State input and export.)

#### Strictly Out of Scope
- Conditions to enter comparison mode and item selection before the view opens. (This is the responsibility of the calling application.)
- Globe mode (3D spherical projection).
- Unsynchronized navigation or different basemaps across panels.
- Comparison of more than 4 panels at the same time, or a single-panel layout.
