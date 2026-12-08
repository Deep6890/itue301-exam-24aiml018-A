---
name: oop-and-scope-discipline
description: >-
  Use this skill when designing or implementing backend modules, client-side
  services/models, or any feature across the repository to enforce OOP class
  architecture, exact folder/subfolder hierarchy, and strict task scope.
---

# OOP & Strict Scope Discipline Skill

Follow this procedure before and during any implementation task.

## 1. Enforce Strict Scope
1. Re-read the user request and list only the exact files/modules required.
2. Do not modify unrelated files, comments, configs, or previously implemented features unless explicitly asked.
3. Do not add speculative features or extra UI sections beyond the prompt.

## 2. Enforce Exact Folder & Subfolder Hierarchy
- **Frontend**:
  - `frontend/src/styles/` (tokens, base, animations, layouts, components CSS)
  - `frontend/src/components/<functionality>/` (atomic & functional components)
  - `frontend/src/layouts/` (structural shells)
  - `frontend/src/pages/` (page compositions & data ownership)
  - `frontend/src/context/` (Global authentication state)
  - `frontend/src/routes/` (Route configuration and protection)
  - `frontend/src/services/` (Frontend API requests — OOP API/service classes)
  - `frontend/src/hooks/` (Reusable React hooks)
  - `frontend/src/utils/` (Small reusable calculations and formatting functions)
  - `frontend/src/classes/` or `models/` (Client-side OOP helper/model logic)
- **Backend** (strictly existing `backend/` directories; do not create `services/`, `helpers/`, or `database/`):
  - `backend/server.js` (server bootstrap: env, DB, middleware, routes, listener, error handlers)
  - `backend/src/config/` (environment & cache configuration)
  - `backend/src/db/` (reusable Mongoose connection & seed script)
  - `backend/src/models/` (Mongoose schemas & validation)
  - `backend/src/controllers/` (OOP request-handling controller classes)
  - `backend/src/routes/` (Express route definitions & middleware attachment)
  - `backend/src/middleware/` (requestLogger, authGuard, authorize, validation, error handler)
  - `backend/src/events/` (custom `EventEmitter` class & shared instance)
  - `backend/src/listeners/` (async event listeners)
  - `backend/src/utils/` (small reusable calculation & generator utilities)

## 3. Apply OOP Consistently
- Encapsulate state and behavior in cohesive classes (`class FooService`, `class FooController`, `class ApiClient`, etc.).
- Use constructors for dependency injection and configuration.
- Use base classes or shared interfaces/composition to avoid duplicated logic across similar services or controllers.

## 4. Verification
- Confirm all new files reside in the exact expected subfolder.
- Confirm no unrelated files were modified (`git status` / `git diff`).
