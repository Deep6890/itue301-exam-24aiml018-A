---
name: frontend-atomic-architecture
description: >-
  Use this skill whenever creating, organizing, or modifying frontend CSS,
  atomic components, layouts, or pages in frontend/src/ to enforce the
  Components -> Layouts -> Pages hierarchy, zero-hardcoded-data props flow,
  functional subfolder structure, and design.md visual tokens.
---

# Frontend Atomic Architecture Skill

Follow this procedure for all frontend UI work in `frontend/src/`.

## 1. Verify Foundation Styles First
1. Inspect `frontend/design.md` and `frontend/src/styles/` (`tokens.css`, `base.css`, `animations.css`, `layouts.css`, `components.css`).
2. Reuse existing CSS classes and `--*` design tokens rather than writing raw colors, radii, shadows, or ad-hoc animations.

## 2. Build Bottom-Up (Components -> Layouts -> Pages)
1. **Atomic Components (`frontend/src/components/<functionality>/`)**:
   - Group components into functional subfolders (e.g., `common/`, `navigation/`, `toolbar/`, `panel/`, `controls/`).
   - Keep each component focused, reusable, and composable with other components from `components/`.
   - Pass all data, text, icons, active states, and event handlers through `props`. Never hardcode static arrays, labels, or domain values.
2. **Layouts (`frontend/src/layouts/`)**:
   - Assemble structural regions from `components/` matching `frontend/design.md` (three-column app shell, left/right panels, center workspace, floating toolbar/bottom slots, responsive drawers/sheets).
   - Accept `children`, component slots, and structural props from the parent page. Never embed static/hardcoded data in a layout.
3. **Pages (`frontend/src/pages/`)**:
   - Compose reusable `layouts/` and `components/`.
   - Fetch or instantiate data (via `services/`, `hooks/`, `context/`, `utils/`, or OOP `classes/`) at the page level and pass it strictly top-down through `Page -> Layout -> Component -> Atomic Component`.

## 2b. Frontend Supporting Folders
Place supporting frontend modules strictly in their designated folders:
- `frontend/src/context/` — Global authentication state.
- `frontend/src/routes/` — Route configuration and protection.
- `frontend/src/services/` — Frontend API requests (never called directly by atomic `components/` or `layouts/`).
- `frontend/src/hooks/` — Reusable React hooks.
- `frontend/src/utils/` — Small reusable calculations and formatting functions.
- `frontend/src/classes/` — Client-side OOP helper/model classes.

## 3. Validation Checklist
- [ ] Only files explicitly needed for the current task were created or modified.
- [ ] Every component lives under `frontend/src/components/<functionality>/` and accepts all data via `props`.
- [ ] Every layout lives under `frontend/src/layouts/` and contains zero static data.
- [ ] Every page lives under `frontend/src/pages/` and passes data strictly down the hierarchy.
- [ ] All styling uses `frontend/src/styles/` tokens, animations (`120–160ms`), and layout/component classes aligned with `frontend/design.md`.
- [ ] Run `npm run build` inside `frontend/` to confirm zero CSS or bundling errors.
