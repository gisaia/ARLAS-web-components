## 1. Ergonomics

```
+-------------------------------------------------------------------------------------------------------------+
| Layout: [*Side-by-side*] [3 columns] [2x2 grid] [Swipe]         Opacity: [--O] 100%    | [Export] [Close]   |
+------------------------+-----------------------------------------+------------------------------------------+
| SIDEBAR [<]            | +---------------------------------+     |           +----------------------------+ |
| [Auto-assign v]        | | P1 | Sentinel-2 | [Visu v] | Date UTC |           | Panel P2 — No item assigned| |
|------------------------| | [Legend: on/off] (value / "—")  |     |           +----------------------------+ |
| [Thumb] Item_Title [⌖] | +---------------------------------+     |                                          |
|  Metadata (UTC...)     |                                         |                                          |
| - - - - - - - - - - - -|               PANEL 1 MAP               |               PANEL 2 MAP                |
|  [1/Mul] (•P1) ( P2)   |                                         |             (Bare basemap)               |
|------------------------|                                         |                                          |
| [Thumb] Older_Item [⌖] |                                         |                                          |
|  Metadata (UTC...)     |                                         |                                          |
| - - - - - - - - - - - -|                       SHARED MAP CONTROLS (Global map area)                        |
|  [1/Mul] [✓P1] [ P2]   |                [Zoom + / -]  [Compass]  [3D Terrain/2D]  [Basemap]                 |
+------------------------+------------------------------------------------------------------------------------+
```

### 1.1 Top Control Bar (Global)
* **Close button:** Closes the comparison view and returns the user to the calling screen.
* **Export state button:** Extracts the complete current Comparison State at any time (layout, item groups and assignment modes, active visualisations, global opacity, synchronised map parameters, and sidebar state) so that the session can be restored identically later.
* **Exclusive layout selector:** "Side-by-side" (2 panels, active by default on open when no initial state is provided, with no item pre-assigned to any panel), "3 columns", "2x2 grid", and "Swipe" (2 panels) buttons. Switching between "Side-by-side" and "Swipe" preserves groups `P1`/`P2` and their visualisations; adding panels (switching to 3 or 4 panels) fully preserves existing groups and visualisations and opens the new panels in an empty state; any reduction in the number of panels immediately unassigns items from the removed panels.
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
     * **"Center on item"** action rendered as a compact **icon-only button** (with a *"Center on item"* tooltip and accessible label, without visible text) enabling the synchronised maps to frame this item's geographic footprint.
  2. **Lower zone — Panel assignment bar and status indicators:**
     * **Per-item assignment mode switch** (disabled with the label *"No visualisation available"* if the item has none) allowing toggling between:
       * **"Single-choice" mode (active by default when no initial state is provided):** exclusive `[P1]..[PN]` buttons assigning the item to at most one panel. Clicking the already active button deselects the panel and removes the item without having to switch modes.
       * **"Multi-panel" mode:** multi-select `[P1]..[PN]` buttons allowing the item to be assigned to multiple panels simultaneously.
       * *Fallback rule:* if an item assigned to multiple panels is switched back from "Multi-panel" mode to "Single-choice" mode, only the first selected panel in `P1` to `P4` order is kept and the item is removed from the other panels.
     * **Mirror grid of assignment buttons (with mode-specific visual affordance):**
       * While keeping the mode switch on the left, the `P1..P4` buttons themselves visually reflect the active selection mode so users can distinguish single vs. multi selection at a glance (e.g. radio-style circular buttons/indicators in **Single-choice** mode vs. checkbox-style rectangular buttons/indicators in **Multi-panel** mode).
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
* **Unified panel corner overlay (metadata header + attached optional legend):**
  * Rather than splitting metadata and a floating legend into separate overlays on the map, each panel groups its metadata block and its optional legend into a **single unified container anchored in the outermost corner** of the global map area according to the active layout:
    * **2 panels Side-by-side** and **Swipe:** `P1` anchored **top-left**, `P2` anchored **top-right** (preventing any overlap with the central vertical handle initialised at 50% in Swipe mode).
    * **3 columns:** `P1` anchored **top-left**, `P2` anchored **top-center**, `P3` anchored **top-right**.
    * **2x2 grid:** `P1` anchored **top-left**, `P2` anchored **top-right**, `P3` anchored **bottom-left**, `P4` anchored **bottom-right**.
  * *If the panel contains at least one displayed item* (metadata computed exclusively from items compatible with the active visualisation and actually rendered without error in the panel):
    * Panel identifier (`P1`..`P4`).
    * Name(s) of the constellation(s) of the displayed items.
    * **Interactive active visualisation name:** displays the name of the active visualisation (initialised to the default visualisation of the first item in the group — the most recent visualisable item by acquisition date, broken by identifier in case of a tie — and retained during additions/removals as long as at least one item in the group supports it). Clicking directly on the visualisation name (styled with a subtle interactive affordance such as a chevron/dropdown cue, replacing any dedicated verbose *"Change visualisation"* button) opens the visualisation selector offering the union of available visualisations across all items assigned to the group.
    * Strict arithmetic mean date of the displayed items (`DD/MM/YYYY HH:mm UTC`).
    * **Time range tooltip on mean date hover:** hovering over (or focusing) the mean date reveals a tooltip formatted as **`From [DD/MM/YYYY HH:mm] to [DD/MM/YYYY HH:mm] UTC`** — never displayed permanently in the overlay, and omitted (no tooltip) if only 1 item is displayed or all displayed items share the exact same acquisition date/time to the minute.
    * **Attached optional user-toggleable legend:** directly docked inside the same corner container (never floating separately on the map) when a legend is applicable/available for the active visualisation, with a compact control allowing the user to **show or hide the legend** on demand. When visible, it displays in real time and synchronously across active panels (regardless of global opacity) the radiometric value of the topmost visible item beneath the geographic coordinate hovered by the cursor, or **`"—"` (No data)** when outside the footprint / without a value. Omitted (along with its toggle) when the active visualisation has no legend or when the panel contains no displayed item.
  * *If items are assigned but all compatible items fail to load:*
    * Keeps the corner overlay with the clickable active visualisation name (allowing the user to switch visualisations), hides the legend, and displays an explicit error message inside the panel.
  * *If the panel has no assigned items:*
    * Displays a streamlined corner overlay *"Panel Pn — No item assigned"*, without metadata, visualisation trigger, or legend.
* **Panel-specific elements:**
  * Non-blocking visual progress indicator displayed while the panel's items are loading.
  * Rendering of valid items in the group supporting the active visualisation, stacked by ascending acquisition date (newest on top, and in alphabetical order by identifier in case of a tie), or an explicit error message if no compatible item could be loaded.