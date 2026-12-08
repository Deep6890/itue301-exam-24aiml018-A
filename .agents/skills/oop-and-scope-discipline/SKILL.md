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
  - `frontend/src/components/<functionality>/` (atomic components)
  - `frontend/src/layouts/` (structural shells)
  - `frontend/src/pages/` (page compositions & data ownership)
  - `frontend/src/classes/` or `services/` / `models/` (OOP logic)
- **Backend**:
  - `backend/src/config/` (environment/app configuration classes)
  - `backend/src/models/` (domain entity/schema classes)
  - `backend/src/services/` (business logic OOP classes)
  - `backend/src/controllers/` (request handling OOP classes)
  - `backend/src/routes/` (route registration wiring controllers)
  - `backend/src/middleware/` (auth/validation/error handlers)

## 3. Apply OOP Consistently
- Encapsulate state and behavior in cohesive classes (`class FooService`, `class FooController`, `class ApiClient`, etc.).
- Use constructors for dependency injection and configuration.
- Use base classes or shared interfaces/composition to avoid duplicated logic across similar services or controllers.

## 4. Verification
- Confirm all new files reside in the exact expected subfolder.
- Confirm no unrelated files were modified (`git status` / `git diff`).
