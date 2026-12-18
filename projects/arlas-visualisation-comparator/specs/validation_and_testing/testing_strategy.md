# Multi-Layered Testing Strategy and Verification Architecture

This document defines the automated test architecture for `arlas-visualisation-comparator`. It links EARS requirements to automated test suites in the Spec-Driven Development (SDD) process.

---

## 1. Testability Principles

- **WebGL-free CI tests:** Interfaces isolate MapLibre and the swipe tool so tests can simulate them in memory. CI checks synchronisation, layers, opacity, Web Mercator projection, and swipe without a GPU or a browser.
- **DOM-free unit tests:** Fast, isolated tests check the zoneless store and all domain logic (auto-assignment, UTC dates, union, and view updates).
- **Import and export reliability:** Tests check the saved state against the JSON schema. They also check non-blocking handling of invalid fields and an identical round-trip (`export` -> `import` -> `re-export`).
- **End-to-end tests:** Integration tests and a short browser smoke suite check multi-panel rendering, swipe handle movement, and user workflows.

---

## 2. Traceability and EARS Domain Breakdown

To keep full traceability between product specifications (`specs/app_specification/`) and automated tests:

1. **EARS Rules:** Write requirements as Easy Approach to Requirements Syntax (EARS) rules in `specs/validation_and_testing/rules/`. Give each rule a status (`REG-<DOMAIN>-<NUM> [<STATUS>]`).
2. **Gherkin Scenarios:** Link each EARS rule to `.feature` files in `specs/validation_and_testing/gherkin_scenarios/`. Add `@REG-<DOMAIN>-<NUM>` tags and layer tags to each scenario.
3. **Automated Step Definitions:** Test runners run these Gherkin scenarios with real runtime checks.

| EARS Prefix | Domain Scope |
| :--- | :--- |
| **`REG-INIT-*`** | View open, initial framing, default state, export, and tolerant restore of `ComparisonState` |
| **`REG-LAYOUT-*`** | Layouts (`side-by-side`, `swipe`, `three-columns`, `grid-2x2`), adding and removing panels, empty panels |
| **`REG-ASSIGN-*`** | Assignment sidebar, UTC sort, `Single-choice` and `Multi-panel` modes, `P1..P4` fallback, items without visualisation, deterministic auto-assignment |
| **`REG-VISU-*`** | Ascending layer stack, visualisation union, retention, and recalculation, mixed sensors, UTC header metadata, loading and error states |
| **`REG-SYNC-*`** | Continuous synchronisation (camera, 3D terrain, basemap), strict Web Mercator projection (no Globe mode), global opacity, radiometric hover readout |
| **`REG-NFR-*`** | Authentication and refresh token, WebGL context loss, basemap visual continuity, CSS encapsulation, keyboard and ARIA accessibility (`Escape`) |

---

## 3. Multi-Layered Testing Architecture

The test suite has three layers:

```text
  ┌─────────────────────────────────────────────────────────┐
  │                 Layer 3: E2E Tests                      │
  │    Real-browser smoke workflows and WebGL/CSS checks    │
  │                     (tests/e2e/)                        │
  └───────────────────────────┬─────────────────────────────┘
                              │
  ┌───────────────────────────▼─────────────────────────────┐
  │             Layer 2: Integration Tests                  │
  │   WebGL-free map orchestration and Angular components   │
  │                 (tests/integration/)                    │
  └───────────────────────────┬─────────────────────────────┘
                              │
  ┌───────────────────────────▼─────────────────────────────┐
  │                Layer 1: Unit Tests                      │
  │      Pure domain logic and zoneless Signals store       │
  │                    (tests/unit/)                        │
  └─────────────────────────────────────────────────────────┘
```

### Layer 1: `@unit` — Pure Domain Logic and Signals Store (`tests/unit/`)
- **Constraints:** No DOM, no WebGL, no `TestBed`, and no network or filesystem access. Tests must run in milliseconds.
- **Scope:**
  - **UTC sort and format:**
    - Sort the sidebar in descending order (use `id` to break ties).
    - Sort layers in each panel in ascending order (use alphabetical `id` to break ties).
    - Format dates as `DD/MM/YYYY HH:mm UTC`.
  - **Deterministic auto-assignment:**
    - *By constellation:* Ignore items without visualisations and reset previous assignments. Sort panels by descending item count, then alphabetically. If constellations exceed panel count `N`, keep the most frequent constellations (break ties by most recent date, then alphabetically) and leave minority items unassigned.
    - *By acquisition date / period:* Assign 100% of visualisable items. Minimise time spread inside each group and maximise gaps between groups. Keep items with the same timestamp in the same group. Put strictly equidistant items in the newest group. Fill panels `P1..PN` from oldest to newest.
    - *All items in every panel:* Set visualisable items to `multi` mode across `P1..PN`. Set each panel to the default visualisation of the most recent item.
  - **Header metadata and visualisations:**
    - Calculate metadata only from compatible items that have no errors.
    - Calculate the arithmetic mean UTC date.
    - Hide the time-range tooltip when a panel shows one item or when all timestamps match to the minute.
    - Build the visualisation union from all items in the group. Keep the active visualisation when items are added or removed. Fall back automatically when the last compatible item is removed.
  - **Assignment and layout changes:**
    - Switch from `multi` to `single` mode and keep only the first panel in `P1..P4` order.
    - Click an active `single` button to unassign the item without changing the mode.
    - Remove assignments immediately with no hidden state when layout panels decrease.
    - Keep `P1` and `P2` when panels increase, and switch from `swipe` to `side-by-side`.
  - **`ComparisonState` contract and tolerance:**
    - Check exports against `comparison_state.schema.json` (Draft 2020-12).
    - Apply non-blocking fallbacks and report discrepancies for missing fields, out-of-bounds values, missing or non-visualisable items, out-of-layout panels, unknown basemaps, and incompatible visualisations.
    - Check that a round-trip (`export` -> `import` -> `re-export`) gives an identical state within floating-point epsilon.
  - **Zoneless session store (`ComparatorStore`, ADR-0001):** Instantiate the store directly (or with a minimal DOM-free `Injector.create`) to check `Signal` and `computed` updates and full isolation between two sessions.

### Layer 2: `@integration` — WebGL-Free Map Orchestration and Angular Components (`tests/integration/`)
- **Constraints:** Run in CI without a GPU or browser. Use Angular `TestBed` (zoneless), Angular CDK Component Harnesses, and in-memory fakes (`InMemoryMapEngineAdapter` and `InMemorySwipeAdapter`) behind `MapEngineAdapter` and `SwipeAdapter` interfaces.
- **Scope:**
  - **Loop-free multi-map synchronisation:** Copy camera (`center`, `zoom`, `bearing`, `pitch`), `terrain3d`, and `basemap` across 2 to 4 in-memory map instances with an anti-feedback lock.
  - **Strict Web Mercator projection:** Set flat Web Mercator at start and set it again after each style or basemap change. Never activate Globe mode.
  - **Layer lifecycle and global opacity:**
    - Change only paint properties on global opacity updates without destroying or reloading sources.
    - Isolate load errors per item.
    - Ignore HTTP 404 responses on out-of-bounds NoData tiles.
    - Check panel states: `Empty` -> `InitialLoading` -> `Active` or `TotalFailure`.
  - **Headless `maplibre-gl-swipe` adapter (ADR-0002):** Limit to 2 contexts, start the handle at 50%, control the secondary map explicitly (opacity, layer order, hovered footprint, 3D terrain, basemap change, `P2` error tracking), and keep `P1` and `P2` unchanged across `Side-by-side` and `Swipe` switches.
  - **Synchronised radiometric probe:** Read the topmost visible item value in each panel at the same time, even at `0%` opacity. Return `"—"` outside footprints or when no value exists.
  - **UI actions, component reuse, and accessibility:**
    - Add or remove the GeoJSON footprint highlight across all panels (including empty ones) on sidebar card hover.
    - Run synchronised `fitBounds` on *Center on item* click.
    - Integrate reused `arlas-components` (`BasemapComponent`, visualisation modal, and legend).
    - Inject authentication headers dynamically and support token refresh.
    - Keep headers and legends visible without flicker during basemap changes.
    - Handle `webglcontextlost` events explicitly.
    - Check keyboard navigation, ARIA roles, and `Escape` closing only menus or modals without closing the comparison view.

### Layer 3: `@e2e` — Smoke and Real-Browser Workflows (`tests/e2e/`)
- **Constraints:** Short smoke suite against `/comparator-demo` in `arlas-web-components-demo` on headless Chromium with software WebGL. Intercept all tile, style, and thumbnail requests from `tests/fixtures/` for 100% offline determinism.
- **Scope:**
  - **Nominal multi-date workflow and default open:** Full-screen view, automatic global framing, 2 empty panels, `100%` opacity, footprint hover highlight, *Center on item*, and sidebar collapse or expand.
  - **Multi-panel WebGL rendering and Swipe drag:** Switch between 2, 3, and 4 panels, turn on `Swipe`, drag the vertical handle with mouse and move it with keyboard, and anchor `P1` and `P2` corner overlays without overlap.
  - **`0%` opacity and synchronised radiometric hover:** Check real DOM and visual legend values across panels at the same time.
  - **Export and reopen from `ComparisonState`:** Export the full state, pass it as input, and restore the exact layout, assignments, opacity, and camera.
  - **CSS encapsulation and themes:** Check that no styles leak to the host application (including non-Angular `maplibre-gl-swipe` DOM) in light and dark themes. Use targeted style rules so checks stay fast.
- **Demo Application Modes and Host Controls (`/comparator-demo`):**
  - **Fixtures Mode (default in CI):** Select deterministic presets with `?scenario=...`. Serve or intercept styles, tiles, and thumbnails locally with zero external network calls.
  - **Live Mode (optional for dev and QA):** Load real STAC URLs, basemap catalogues, and visualisation definitions from local configuration. Do not commit private endpoints.
  - **Required host controls:**
    - *Open* and *Close* actions to enter and leave the full-screen comparison view.
    - Exported `ComparisonState` JSON view and *Reopen with exported state* action to check round-trip state restore.
    - Light and dark theme switch (as specified in `specs/app_specification/technical/requirements.md`).
    - Refresh token simulation control to check dynamic authentication header updates.

---

## 4. Tag-Based Routing

Gherkin scenarios in `specs/validation_and_testing/gherkin_scenarios/` use layer tags (`@unit`, `@integration`, `@e2e`) and rule tags (`@REG-*`). Each runner runs only the scenarios for its layer without duplicate step definitions.

Refer to `tests/testing_guide.md` for runner configuration, directory layout, environment variables, and commands.

---

## 5. Quality Invariants

- **Zero-Stub Testing:** Every step definition must run real assertions (signal or DOM state, adapter calls, schema checks, or process exit codes). Empty blocks or trivial assertions are critical violations.
- **Deterministic Offline Isolation:** Tests must never use live external networks, tiles, or catalogues. E2E network traffic must use local mocks from `tests/fixtures/`.
- **Environment-Driven Configuration:** Supply E2E target URLs and runtime environment flags through environment variables (`TEST_BASE_URL` and `TEST_ENV`).
