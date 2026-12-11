# Domain Glossary & Ubiquitous Language

> **Living Document Guideline:** Maintain this document as the single source of truth for domain vocabulary. Developers, product owners, and AI agents must use these exact terms consistently across specifications, code variables, data schemas, and test scenarios.

---

## 1. Domain Terminology

| Term | Domain Category | Precise Definition | Disallowed Synonyms / Ambiguous Terms |
| :--- | :--- | :--- | :--- |
| **Item** | Core Domain | Elementary Earth observation data unit characterised at minimum by its identifier, geographic footprint, acquisition date/time (expressed in UTC), and constellation, complemented by descriptive metadata depending on the sensor or collection (e.g. sensor, cloud cover, polarisation). | Do not use "image", "scene", "product", or "feature" interchangeably. |
| **Visualisation** | Imagery / Rendering | Parameterised cartographic imagery rendering applied to an item (e.g. True Color, False Color IR, NDVI/NDWI spectral indices), independent of its underlying delivery format. | Do not use "layer", "style", or "band combination" interchangeably. |
| **Group** | Core Domain | One or more items assigned to the same panel (forming a geographic mosaic if contiguous or an overlaid stack if overlapping). The group is visualised in a single panel. | Do not use "set", "collection", "cluster", or "bucket" interchangeably. |
| **Panel** | Comparison | Autonomous cartographic viewport displaying a group of items sharing the same visualisation and continuously synchronised with the other panels. | Do not use "pane", "view", "map", or "window" interchangeably. |
| **Swipe** | Comparison Mode | Visual comparison mode with 2 panels superimposed within the same frame, separated by a movable vertical handle revealing Panel 1 on the left and Panel 2 on the right. | Do not use "curtain", "slider", or "split view" interchangeably. |

---

## 2. Technical & System Terms

| Acronym / Term | Context | Definition |
| :--- | :--- | :--- |
| **Assignment Sidebar** | UI / Interface | Collapsible left-hand panel listing the items available for comparison (sorted from newest to oldest) and providing a selection grid matching the active layout to distribute each item across panels. |
| **Auto-assignment** | Processing / Algorithm | Mechanism that automatically and deterministically distributes visualisable items across the 2 to 4 panels of the active layout by constellation, by acquisition date/period, or by placing all items in every panel. |
| **Comparison State** *(or Comparison Configuration)* | State / Data Model | Set of functional properties describing a comparison session at a given point in time: active layout, item assignments and assignment mode (Single-choice / Multi-panel) per panel, active visualisation of each panel, global opacity level, synchronised map view parameters (geographic framing, orientation/bearing, tilt/pitch, 3D/2D terrain, basemap), and open/collapsed state of the assignment sidebar. |