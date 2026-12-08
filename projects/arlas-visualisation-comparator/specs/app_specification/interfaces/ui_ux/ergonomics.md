## 1. Ergonomics

```
+-------------------------------------------------------------------------------------------------------------+
| Layout: [*Side-by-side*] [3 columns] [2x2 grid] [Swipe]         Opacity: [--O] 100%    | [Export] [Close]   |
+------------------------+-----------------------------------------+------------------------------------------+
| SIDEBAR [<]            | HEADER P1: Sentinel-2 | Visu | Date UTC | HEADER P2: Panel P2 — No item assigned   |
| [Auto-assign v]        | [Change visu]                           |                                          |
|------------------------|-----------------------------------------+------------------------------------------|
| [Thumb] Item_Title     |                                         |                                          |
|  Metadata (UTC...)     |               PANEL 1 MAP               |               PANEL 2 MAP                |
|  Actions: [Center]     |                                         |             (Bare basemap)               |
| - - - - - - - - - - - -|                                         |                                          |
|  [1/Mul] (*P1*)( P2 )  | [Legend P1 (sync. value / "—")]         |                                          |
|------------------------|-----------------------------------------+------------------------------------------|
| [Thumb] Older_Item     |                       SHARED MAP CONTROLS (Global map area)                        |
|  - - - - - - - - - - - |                [Zoom + / -]  [Compass]  [3D Terrain/2D]  [Basemap]                 |
|  [1/Mul] ( P1 )( P2 )  |                                                                                    |
+------------------------+------------------------------------------------------------------------------------+
```

### 1.1 Top Control Bar (Global)
* **Close button:** Closes the comparison view and returns the user to the calling screen.
* **Export state button:** Extracts the complete current Comparison State at any time (layout, item groups and assignment modes, active visualisations, global opacity, synchronised map parameters, and sidebar state) so that the session can be restored identically later.
* **Exclusive layout selector:** "Side-by-side" (2 panels, active by default on open when no initial state is provided), "3 columns", "2x2 grid", and "Swipe" (2 panels) buttons. Switching between "Side-by-side" and "Swipe" preserves groups `P1`/`P2` and their visualisations; adding panels (switching to 3 or 4 panels) fully preserves existing groups and visualisations and opens the new panels in an empty state; any reduction in the number of panels immediately unassigns items from the removed panels.
* **Global opacity slider:** Slider from 0% to 100% (**initialised to 100% by default when no initial state is provided**) simultaneously modifying the opacity of all visualisations across all panels without interrupting hover value readout.

### 1.2 Assignment Sidebar (Left)
* **Collapsibility:** The sidebar can be collapsed or hidden to maximise map space, then expanded again.
* **Auto-assign button:** Dropdown menu offering 3 options (which ignore items without a visualisation and completely reset previous assignments and visualisations before applying):
  1. "By constellation" (populates `P1` through `PN` by descending item count, then alphabetical order; ties broken by most recent date, then alphabetical order).
  2. "By acquisition date / period" (items with the same date/time are inseparable; attached to the most recent group in case of equidistance; populates `P1` through `PN` in ascending chronological order, from oldest to newest).
  3. "All items in every panel" (assigns all visualisable items in Multi-panel mode to every panel of the active layout).
* **List of items available for comparison:** Sorted by **descending acquisition date** (newest at the top, then by identifier in case of a tie), each item is presented as a composite card structured into two stacked zones (whose overall hover temporarily highlights the **footprint outline across all panels**):
  1. **Upper zone — Descriptive item card** (consistent with existing result cards):
     * Visual preview thumbnail (with the ability to enlarge the preview, and **no selection checkbox** since all listed items already make up the comparison scope).
     * Title and descriptive metadata lines configured for items (e.g. identifier, acquisition date/time in `DD/MM/YYYY HH:mm UTC` format, constellation, cloud cover, or sensor-specific attributes), as well as optional access to additional item details.
     * **"Center on item"** action enabling the synchronised maps to frame this item's geographic footprint.
  2. **Lower zone — Panel assignment bar and status indicators:**
     * **Per-item assignment mode switch** (disabled with the label *"No visualisation available"* if the item has none) allowing toggling between:
       * **"Single-choice" mode (active by default when no initial state is provided):** exclusive `[P1]..[PN]` buttons assigning the item to at most one panel. Clicking the already active button deselects the panel and removes the item without having to switch modes.
       * **"Multi-panel" mode:** multi-select `[P1]..[PN]` buttons allowing the item to be assigned to multiple panels simultaneously.
       * *Fallback rule:* if an item assigned to multiple panels is switched back from "Multi-panel" mode to "Single-choice" mode, only the first selected panel in `P1` to `P4` order is kept and the item is removed from the other panels.
     * **Mirror grid of assignment buttons:**
       * `[P1] [P2]` in "Side-by-side" or "Swipe" layout (default on open).
       * `[P1] [P2] [P3]` in "3 columns" layout.
       * `[P1] [P2]` / `[P3] [P4]` (on 2 rows) in "2x2 grid" layout.
     * **Per-item status indicators:**
       * *No visualisation:* *"No visualisation available"* label and inactive assignment controls.
       * *Visualisation incompatibility:* warning badge when the item is assigned to a panel whose active visualisation is not available for that item.
       * *Loading error:* error badge when the item's visualisation stream could not be loaded in a panel.

### 1.3 Global Map Area and Shared Controls
On open without framing provided in an initial state, the map area automatically frames the bounding footprint of all provided items. Because all view parameters and the basemap are continuously synchronised across all panels, the map area exposes **a single shared control block** acting simultaneously on all 2 to 4 panels:
* `Zoom in` (+) and `Zoom out` (-).
* `Compass` (resets orientation to North).
* `3D Terrain / 2D View` (synchronised terrain toggle).
* `Basemap selector` (synchronised selection of the reference cartographic basemap).

### 1.4 Individual Map Panel
* **Panel header bar:**
  * *If the panel contains at least one displayed item* (metadata computed exclusively from items compatible with the active visualisation and actually rendered without error in the panel):
    * Name(s) of the constellation(s) of the displayed items.
    * Name of the active visualisation (initialised to the default visualisation of the first item in the group — the most recent — and retained during additions/removals as long as at least one item in the group supports it).
    * Strict arithmetic mean date of the displayed items (`DD/MM/YYYY HH:mm UTC`).
    * Time range formatted as **`From [DD/MM/YYYY HH:mm] to [DD/MM/YYYY HH:mm] UTC`**, displayed only if at least two displayed items in the panel have different acquisition dates/times to the minute (hidden if only 1 item is displayed or dates are identical).
    * "Change visualisation" button offering the union of available visualisations across all items assigned to the group.
  * *If items are assigned but all compatible items fail to load:*
    * Keeps the header with the active visualisation name and the "Change visualisation" button, and displays an explicit error message inside the panel.
  * *If the panel has no assigned items:*
    * Displays a streamlined header *"Panel Pn — No item assigned"*, without metadata or the "Change visualisation" button.
  * *Positioning in Swipe mode:* to avoid any overlap within the shared frame (separated by a vertical handle initialised at 50%), Panel 1's header and legend are anchored to the left of the view, and Panel 2's are anchored to the right.
* **Panel-specific elements:**
  * Non-blocking visual progress indicator displayed while the panel's items are loading.
  * Rendering of valid items in the group supporting the active visualisation, stacked by ascending acquisition date (newest on top, and by identifier in case of a tie), or an explicit error message if no compatible item could be loaded.
  * Legend displaying in real time and synchronously across all active panels (regardless of global opacity) the radiometric value of the topmost visible item beneath the geographic coordinate hovered by the cursor, or **`"—"` (No data)** when outside the footprint / without a value (legend hidden if the panel contains no displayed item).