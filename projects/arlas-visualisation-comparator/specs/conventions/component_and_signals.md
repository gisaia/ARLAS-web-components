# Angular Component & Signals Conventions

This catalog convention applies when developing Angular frontend applications.

---

## 1. Standalone Components

- **Default Standalone:** All new components, directives, and pipes must be standalone (`standalone: true`). Avoid NgModules unless required for legacy interop.
- **File Structure:** Co-locate component TypeScript, HTML template, SCSS styles, and spec file:
  ```text
  feature-card/
  ├── feature-card.component.ts
  ├── feature-card.component.html
  ├── feature-card.component.scss
  └── feature-card.component.spec.ts
  ```

---

## 2. Signals & Reactivity

- **Angular Signals:** Use `signal()`, `computed()`, and `effect()` for reactive local component state.
- **Inputs & Outputs:** Prefer signal-based inputs (`input()`, `input.required()`) and outputs (`output()`).
- **OnPush Change Detection:** Set `changeDetection: ChangeDetectionStrategy.OnPush` on all components.

---

## 3. Styling & CSS Conventions

- **BEM Naming:** All CSS/SCSS classes must follow the **BEM** (Block, Element, Modifier) convention (`block__element--modifier`) to match existing ARLAS web components projects.
