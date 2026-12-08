# Project Workspace Rules

All work in this repository MUST strictly follow these rules.

## 1. Strict Scope Discipline
- Never touch, refactor, or modify files, features, or code outside what the user explicitly requested.
- Do not invent extra sections, placeholder workflows, or unrequested features.
- Read `frontend/design.md` strictly as a visual and layout specification—never copy wording, domain data, or feature names from any external reference.

## 2. Exact Folder and Subfolder Hierarchy
- Strictly adhere to the established folder and subfolder hierarchy:
  - `frontend/src/styles/` — Design tokens, base styles, animations, layout foundation CSS, and component foundation CSS.
  - `frontend/src/components/<functionality>/` — Atomic reusable UI components grouped into subfolders by functionality.
  - `frontend/src/layouts/` — Reusable structural page shells combining components.
  - `frontend/src/pages/` — Top-level pages composing layouts and components and supplying data.
  - `frontend/src/context/` — Global authentication state.
  - `frontend/src/routes/` — Route configuration and protection.
  - `frontend/src/services/` — Frontend API requests.
  - `frontend/src/hooks/` — Reusable React hooks.
  - `frontend/src/utils/` — Small reusable calculations and formatting functions.
  - `frontend/src/classes/` (or `models/`) — Client-side OOP classes when needed.
  - `backend/src/` — Backend modules structured strictly into the existing subfolders (`config/`, `controllers/`, `db/`, `events/`, `listeners/`, `middleware/`, `models/`, `routes/`, `utils/`) with root `backend/server.js`. Do not create alternative directories such as `services/`, `helpers/`, or `database/`.
- Never place files in ad-hoc locations outside this hierarchy.

## 3. Object-Oriented Programming (OOP)
- Use OOP principles (classes, encapsulation, single responsibility, inheritance/composition) wherever logic requires models, services, controllers, state managers, or API clients.
- Prefer well-structured class methods and clear class boundaries over scattered standalone procedural functions for domain and infrastructure logic.

## 4. Visual & Styling Foundation
- Always use the shared CSS design tokens, animations, layout classes, and component classes defined in `frontend/src/styles/` and imported via `frontend/src/index.css`.
- Do not hardcode raw hex colors, arbitrary spacing, or ad-hoc transition timings when design tokens exist.
