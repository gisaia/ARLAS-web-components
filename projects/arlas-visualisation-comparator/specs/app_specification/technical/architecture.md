# System Architecture Blueprint

> **Living Document Guideline:** Document the coherent target architecture of the system. Update this document whenever new services, storage layers, gateways, or boundary communication channels are introduced.

---

## 1. Integration Target and Technology Foundation

### 1.1 Positioning in the ARLAS Ecosystem
* **Dedicated library in the `ARLAS-web-components` monorepo**: the comparator takes the form of a new independent Angular library (`projects/arlas-visualisation-comparator`, packaged via `ng-packagr`).
* **Dependency isolation**: this separation avoids burdening the other packages in the monorepo with dependencies specific to multi-panel cartographic comparison, while consuming the existing `arlas-web-components` library (`projects/arlas-components`) as a *peerDependency* to reuse existing ARLAS domain components.
* **Minimal public surface**: only the root component of the comparison view and the input/output data models (items, visualisations, cartographic configuration, serialisable comparison state) are exposed publicly; the entire internal architecture remains private to the package.

### 1.2 Selected Technology Building Blocks
* **Angular 21 & strict TypeScript**: *standalone* components, `OnPush` change detection strategy, native reactivity based on *Signals*, and native compatibility with `zone.js`-free (*zoneless*) mode.
* **MapLibre GL JS**: WebGL cartographic rendering engine used to display basemaps, stack raster streams, vector-highlight (GeoJSON) footprints, and render optional 3D terrain, strictly locked to flat Web Mercator projection (Globe mode excluded).
* **`maplibre-gl-swipe` (MIT licence)**: MapLibre control dedicated to "Swipe" mode enabling left/right visual comparison of two panels separated by a movable vertical handle.
* **UI, Theming, and Internationalisation**: aligned with `ARLAS-web-components` project standards (Angular Material / CDK components, externalised FR/EN translations via `@ngx-translate/core`, custom CSS variables compatible with light and dark themes).

### 1.3 Reused ARLAS Components (`arlas-components`)
* **ARLAS visualisation selection modal**: reused for each active panel from the union of pre-resolved visualisations provided on the items in its group, indicating partial compatibilities.
* **Colour-scale legend component with value on *hover***: reused inside each active panel's unified corner overlay (when applicable to the active visualisation and toggled visible by the user) to display the palette, bounds/units of the current visualisation, and the synchronised radiometric readout at the cursor position.
* **Basemap selector (`BasemapComponent`)**: reused within the single shared cartographic control block to synchronously control the basemap across all active panels.

---

## 2. Guiding Architectural Principles

```mermaid
flowchart TB
    HOST["Calling application (ARLAS / Host)"]

    subgraph Comparator["arlas-visualisation-comparator library (Session scope)"]
        VIEW["Full-screen root container"]

        subgraph UI["Presentation Layer (Smart Containers & Dumb Components)"]
            TB["Global top bar<br/>(Layout, Opacity, Export, Close)"]
            SB["Assignment Sidebar<br/>(Auto-assignment, Item cards, Mirror grid)"]
            MA["Synchronised map area<br/>(2..4 panel grid or Swipe + Shared controls)"]
        end

        subgraph State["State & Pure Domain Logic (No DOM / No WebGL)"]
            STORE["Reactive session store (Signals)"]
            DOMAIN["Pure rules: Auto-assignment, UTC range calculation,<br/>Visualisation union, Serialisation & Tolerance"]
        end

        subgraph MapEngine["Cartographic Orchestration & Adapters"]
            SYNC["Multi-map synchronisation<br/>(Camera, Basemap, 3D Terrain)"]
            LAYERS["Raster stack, opacity,<br/>loading/error statuses & footprint management"]
            SWIPE["Swipe Adapter<br/>(maplibre-gl-swipe)"]
            PROBE["Coordinate readout on hover<br/>"]
        end
    end

    subgraph ArlasReuse["Reused components (arlas-components)"]
        MODAL[["Visualisation selection modal"]]
        LEGEND[["Legend & value on hover"]]
        BASEMAP[["Basemap selector"]]
    end

    HOST <-->|"Inputs (items, basemaps, initial state)<br/>Outputs (exported state, warnings, close)"| VIEW
    VIEW --> TB & SB & MA
    VIEW -.->|"Lifecycle tied to session"| STORE & SYNC & LAYERS & SWIPE

    MA --> MODAL & LEGEND & BASEMAP

    UI <--> STORE
    STORE --> DOMAIN
    MA --> SYNC & LAYERS & SWIPE & PROBE
```

### 2.1 Autonomy and Session Lifecycle Isolation
The comparison view runs full-screen in a standalone manner, agnostic of the calling screen. Session state and cartographic orchestration services are provided at the view's root level (not as global singletons): they are created on open by the component and completely destroyed on close, guaranteeing no memory leaks or residual state between two successive sessions.

### 2.2 Strict Separation of Responsibilities (Smart / Dumb / Pure Logic)
* **Containers (*Smart*)**: limited in number, they orchestrate the major screen areas (overall view, sidebar, map area, individual panel) and are the only ones permitted to interact with the session store and cartographic services.
* **Presentational components (*Dumb*)**: pure, with no dependency on global business state, communicating solely through reactive inputs and events.
* **Stateless domain logic (*Stateless*)**: all algorithmic rules (sorting, auto-assignment, UTC metadata calculation, visualisation union and recalculation, tolerant state import/export) are isolated in pure, deterministic building blocks with zero dependency on the DOM or WebGL.

### 2.3 Clear Boundary with the Calling Application
The library remains decoupled from upstream data catalogues and tiling engines (ARLAS Server, TiTiler, WMTS). The host application is responsible for selecting items upstream — or reloading them from `{id, collection}` pairs extracted from a saved state — and providing for each item the pre-resolved list of its usable visualisations. In return, the view communicates outward solely through explicit events (close, extraction of the current state, non-blocking reporting of discrepancies during state restoration).

### 2.4 Zone.js / Zoneless Interoperability and Rendering Control
High-frequency external events (continuous camera movements, cursor hover, swipe handle dragging, sidebar resizing) are captured outside Angular's global change detection cycle and throttled to the display refresh rate. Targeted updates of *Signals* guarantee smooth 60 fps performance both in a *zoneless* Angular application and in a host application still using `Zone.js`.

---

## 3. Major Functional Building Blocks and Conceptual Contracts

### 3.1 Panel Lifecycle and Deterministic Business Rules

Each active panel follows an explicit state lifecycle driving the display of its unified corner overlay (metadata and attached optional user-toggleable legend) and status indicators:

```mermaid
stateDiagram-v2
    [*] --> Empty : Default open or panel with no item
    Empty --> InitialLoading : Assignment of >= 1 visualisable item
    InitialLoading --> Active : >= 1 compatible item loaded
    InitialLoading --> TotalFailure : All compatible items in error
    InitialLoading --> Empty : Removal of items / layout reduction

    Active --> Active : Addition/removal maintaining at least 1 loaded compatible item
    Active --> InitialLoading : Visualisation change or automatic visualisation switch
    Active --> TotalFailure : Removal of the last healthy item (remaining items in error)
    Active --> Empty : Removal of all items / layout reduction

    TotalFailure --> InitialLoading : Visualisation change or item addition
    TotalFailure --> Empty : Removal of all items / layout reduction
```

* **Client independence:** sorting and temporal formatting/grouping are exclusively in UTC to the minute (DD/MM/YYYY HH:mm UTC).  
* **Strict calculation on displayed items:** a panel's header metadata (constellations, arithmetic mean date, conditional time range tooltip on mean date hover) and identification of the topmost item for the hover readout take into account only items that are compatible with the active visualisation and actually loaded without error.

### 3.2 Synchronised Cartographic Orchestration
* **Continuous loop-free synchronisation**: any navigation action on a panel or via the single shared control block immediately replicates the camera (centre, zoom, bearing, pitch), basemap, and 3D terrain activation across all other active panels, with a locking mechanism preventing any infinite feedback loop.
* **Formal exclusion of Globe mode**: flat Web Mercator projection is enforced at initialisation and reapplied on every basemap style change.
* **Differential management of raster stacks and footprint**:
  * Compatible item layers within a panel are stacked deterministically from oldest (bottom) to newest (top) beneath a dedicated anchor, while the footprint highlight layer shown on hovering a sidebar card always remains on top of all panels (including empty ones).
  * Adjusting the global opacity slider acts directly on the rendering property of existing layers without ever destroying or reloading network sources.
  * Loading failure of an item is isolated to its own layer (indicated on its card in the sidebar) without disrupting the rendering of other valid items in the panel. HTTP 404 responses on individual tiles (tiles outside the useful footprint / NoData) are silently ignored and do not trigger the item error state.


### 3.3 Boundary Data Contracts (Principles and Key Fields)

#### Comparison View Inputs and Outputs
* **Inputs provided by the calling application**:
  * the list of items to compare with their visualisations: [`visualisable_item.json`](../interfaces/data_contracts/visualisable_item.json) and [`item.json`](../interfaces/data_contracts/item.json) are reference data examples that may serve as the basis for constructing an input item, rather than its exact schema—the input item is a subset of properties from `item.json`, keeping only what is necessary (`id`, `geometry`, `bbox`, `cloud cover`, `datetime`, `constellation`, `satellite`, `thumbnail` asset URL, and COG URL);
  * the catalogue of available basemaps (with designation of the default basemap) (example provided in [`basemap.json`](../interfaces/data_contracts/basemap.json));
  * the optional configuration of the 3D terrain (DTM) source (example provided in [`terrain.json`](../interfaces/data_contracts/terrain.json));
  * an optional initial comparison state to restore (format specification provided in [`comparison_state.schema.json`](../interfaces/data_contracts/comparison_state.schema.json));
  * optional integration parameters: enabling or hiding the auto-assignment by constellation criterion (boolean);
  * Dependency injection for authentication (determines the token for underlying calls);

* **Events emitted to the calling application**:
  * the complete serialised current state upon an export request;
  * the view close event.

#### Conceptual Structure of an Item and Its Visualisations
* **Comparison item**: subset of properties extracted from a source item (reference source example provided in [`item.json`](../interfaces/data_contracts/item.json)), keeping only the required fields: unique identifier, exact footprint geometry (for highlighting and hover inclusion testing), bounding box (`bbox`, for quick framing), UTC acquisition `datetime`, `constellation`, `satellite`, `cloud cover`, `thumbnail` asset URL, and COG URL;
* **Visualisation descriptor (pre-resolved per item)**: (example provided in [`visualisation.json`](../interfaces/data_contracts/visualisation.json));.

#### Serialisable Comparison State Contract and Opening Tolerance
* **Serialised state contents**: schema version number, active layout, global opacity, expanded/collapsed state of the sidebar, ordered list of session item identifiers and their collection, per-item assignments and modes (`Single-choice` / `Multi-panel`), active visualisation of each panel, and synchronised map view parameters (centre, zoom, bearing, pitch, 3D terrain activation, basemap identifier).
* **Non-blocking tolerance policy**: all fields of the provided state are optional. A missing, out-of-bounds, or invalid value, an incomplete `{ id, collection }` reference, a reference not found among the resolved items provided by the host application (e.g. item deleted from the catalogue, unauthorised, or failed to load upstream) or lacking any visualisation, a panel outside the active layout, an unknown basemap, or a visualisation that has become incompatible with the retained items of a panel never triggers a blocking error: the system automatically applies the corresponding fallback rule (default value, automatic framing on the global footprint, or default visualisation of the first remaining item). The user is notified of discrepancies and errors within the component.

---

## 4. Development & Verification Demo Application

* **Host integration route**: during development and automated `@e2e` verification, the comparator is mounted inside the monorepo demo application (`arlas-web-components-demo`) on the `/comparator-demo` route.
* **Strict boundary enforcement**: acting as a host caller, the demo application resolves STAC item URLs, configures the basemap and 3D terrain catalogues, and supplies pre-resolved visualisation definitions to build the `VisualisableItem[]` input list. The `arlas-visualisation-comparator` library never queries or fetches STAC catalogues on its own.
* **Test harness modes & controls**: demo operating modes (*Fixtures* vs. *Live*) and host verification controls are defined in [`testing_strategy.md`](../../validation_and_testing/testing_strategy.md).
