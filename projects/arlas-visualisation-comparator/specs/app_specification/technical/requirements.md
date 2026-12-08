# 1. Cross-Cutting Technical Requirements

* **Authentication of protected streams**: requests to protected resources (raster tiles, map styles, terrain, thumbnails) must support dynamic injection of authentication headers provided by the host application. This injection must be compatible with periodic token renewal (*refresh token*).
* **WebGL resource management and performance**: since the view must host 2 to 4 simultaneous WebGL contexts (in addition to any host application maps in the background), map configuration must minimise GPU memory footprint, avoid any unnecessary context recreation during opacity or assignment changes, throttle map resizing when opening/closing the sidebar to prevent visual stretching, and explicitly handle any potential WebGL context loss without a silent black screen.
* **Visual continuity**: switching basemaps must not cause headers or legends to flicker to an empty state while the underlying map style reloads.
* **Style encapsulation and theming**: comparator styles and visual overrides applied to dynamically injected DOM elements (map controls, swipe handle) must be strictly scoped to the view container to guarantee zero CSS leakage into the host application while respecting light and dark themes.
* **Accessibility and keyboard ergonomics**: all actions (layout selector, assignment grid, menus, closing modals, and moving the swipe handle) must be keyboard-operable with appropriate ARIA roles and respect the system reduced-motion preference (`prefers-reduced-motion`). To prevent accidental loss of a configured session, the `Escape` key only closes open secondary menus or modals; exiting the view requires an explicit action on the "Close" button.

---
