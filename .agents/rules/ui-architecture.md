# Frontend UI Architecture Rules

When building or modifying any frontend UI in `frontend/src/`, strictly enforce this three-tier atomic hierarchy and props-only data flow.

## 1. Atomic Components (`frontend/src/components/<functionality>/`)
- Build atomic, single-responsibility, reusable UI components first inside `frontend/src/components/`, organized into subfolders by functionality (e.g., `common/`, `navigation/`, `toolbar/`, `panel/`, `controls/`).
- Components may compose smaller atomic components from `components/`.
- **Zero hardcoded data**: Never hardcode text labels, menu items, options, lists, icons, or domain data inside components. Every piece of content, state, and callback MUST be passed via `props`.

## 2. Layouts (`frontend/src/layouts/`)
- Layouts combine multiple atomic components into structural regions matching `frontend/design.md` (e.g., centered three-column shell with left panel, center workspace with floating toolbar and bottom bar, right panel, and responsive drawers/sheets).
- **Zero static data**: Layouts MUST NOT contain hardcoded/static domain data, labels, or content. Layouts accept structural slots (`children`, named props) and configuration passed down from pages.

## 3. Pages (`frontend/src/pages/`)
- Build pages by composing reusable `layouts/` and `components/`.
- **Strict top-down data flow**: Data originates in the page (or OOP service/controller called by the page) and flows strictly down the hierarchy:
  `Page -> Layout -> Component -> Atomic Component` via `props`.

## 4. Visual Compliance (`frontend/design.md`)
- Use Lucide outline icons (`14–18px`, `1.7–1.9px` stroke).
- Keep controls compact (`32–36px` height, `9–11px` radius), nav rows `36–40px` height (`8–10px` radius), floating surfaces `14–18px` radius, and transitions `120–160ms`.
- Maintain the neutral palette (`#F0F0F0`, `#FFFFFF`, `#F7F7F7`, `#EEEEEE`, `#E7E7E7`, `#171717`, `#777777`, `#929292`) and spacing scale (`4, 8, 12, 16, 24px`).
