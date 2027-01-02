# Mealytics Architecture

## 1. Scope

Mealytics is a meal recommendation application that helps users select combinations of meals according to their total budget, number of people, and requested number of distinct meals. It also provides a menu catalog, recipe details, estimated ingredient costs, budget adjustment, and shopping lists with CSV export.

This document defines the agreed development architecture and proposed API conventions. It does not imply that every feature or directory has already been implemented. Authentication UI, user dashboard UI and admin dashboard UI have separately approved presentation tasks. Authentication/authorization, persistence and dashboard API functionality are not implied by those UI tasks; agree on their contracts separately. Favorites and history remain conditional on explicit requirements.

## 2. Technology stack

| Area | Technology |
| --- | --- |
| Repository | npm workspaces monorepo |
| Frontend | React, Vite, TypeScript |
| Styling | Tailwind CSS v4 with Mealytics semantic theme |
| UI primitives | shadcn/ui (Base UI, base-maia preset) |
| Icons | Lucide React |
| Notifications | Sonner (available through shadcn) |
| Client routing | React Router |
| HTTP client | Axios |
| Backend | Node.js, Express, TypeScript |
| Database | Supabase PostgreSQL |
| ORM | Prisma ORM 7 with PostgreSQL adapter |
| Development runner | tsx, concurrently |
| Testing | Vitest, Supertest; frontend testing tools when agreed |
| Version control | Git, GitHub |

Use the versions committed to package-lock.json. Install dependencies using npm ci from the root. Docker, Python, Zod, ESLint, and Prettier are not required by the current project decisions. Input validation is still mandatory on the server.

## 3. Architecture overview

Mealytics uses a modular monolith, a layered backend, and a feature-oriented frontend. Supabase hosts PostgreSQL; the client does not communicate directly with the database.

```mermaid
flowchart TD
    A[React Client] -->|REST API / Axios| B[Express Routes]
    B --> C[Controllers]
    C --> D[Services]
    D --> E[Repositories]
    D --> F[Recommendation Algorithms]
    E --> G[Prisma ORM]
    G --> H[(Supabase PostgreSQL)]
```

No separate microservice is required for the recommendation engine. It is a pure TypeScript module called by a backend service.

### Dependency rules

- Client code uses HTTP API endpoints rather than Prisma or direct Supabase database access.
- Routes delegate to controllers and relevant middleware.
- Controllers translate HTTP requests into typed service inputs and service outputs into HTTP responses.
- Services own business rules and orchestrate repositories and algorithms.
- Repositories own Prisma queries and persistence.
- Algorithms are independent of Express, Prisma, network calls, and browser APIs.
- Shared types and utilities remain focused and avoid circular dependencies.
- Return predictable typed values and errors between layers. Services never accept Express Request or Response objects.
- Do not create an additional abstraction layer without a concrete need.

## 4. Repository structure

The following is the target structure. Create feature-specific directories only when needed.

```text
Mealytics/
├── client/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── ui/                    # shadcn registry components
│   │   │   └── layout/
│   │   │       ├── AppLayout.tsx
│   │   │       ├── Header.tsx
│   │   │       ├── Sidebar.tsx
│   │   │       ├── BookCover.tsx
│   │   │       ├── Footer.tsx
│   │   │       └── useSidebarNavigation.ts
│   │   ├── features/
│   │   │   ├── home/
│   │   │   ├── auth/
│   │   │   ├── dashboard/
│   │   │   ├── admin/
│   │   │   ├── catalog/
│   │   │   ├── recipe/
│   │   │   ├── recommendation/
│   │   │   └── shopping-list/
│   │   ├── pages/
│   │   ├── hooks/
│   │   │   ├── useDebounce.ts
│   │   │   └── useMediaQuery.ts
│   │   ├── mocks/                     # temporary typed development data
│   │   ├── services/
│   │   │   └── api.ts
│   │   ├── types/
│   │   ├── utils/
│   │   │   ├── formatCurrency.ts
│   │   │   └── formatNumber.ts
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   ├── .env.example
│   ├── components.json
│   ├── index.html
│   ├── package.json
│   └── vite.config.ts
├── server/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   ├── migrations/
│   │   ├── seed.ts
│   │   └── seeders/
│   │       ├── menus.seed.ts
│   │       ├── ingredients.seed.ts
│   │       └── menu-ingredients.seed.ts
│   ├── src/
│   │   ├── algorithms/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── repositories/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── types/
│   │   ├── utils/
│   │   ├── generated/prisma/
│   │   ├── app.ts
│   │   └── index.ts
│   ├── tests/
│   ├── .env.example
│   ├── package.json
│   ├── prisma7.config.ts
│   └── tsconfig.json
├── .gitignore
├── AGENTS.md
├── ARCHITECTURE.md
├── DESIGN_SYSTEM.md
├── README.md
├── package.json
└── package-lock.json
```

### Backend responsibilities

| Directory | Responsibility |
| --- | --- |
| routes | Endpoint definitions, middleware, route registration |
| controllers | HTTP input/response mapping and request validation |
| services | Business logic, cost rules, recommendation orchestration |
| repositories | Typed database queries through Prisma |
| algorithms | Deterministic or explicitly seeded recommendation logic, ranking, search |
| middlewares | Cross-cutting HTTP concerns, error handling, not-found responses |
| config | Environment and database configuration |
| types | DTOs, domain types, API response types |
| utils | Reusable helpers, response helpers, error types |
| generated | Generated Prisma Client; never edit manually |
| tests | Unit and integration tests |

Keep app.ts responsible for building and exporting the Express application. Keep index.ts responsible for startup/listening so Supertest can import the app without opening a port.

### Frontend responsibilities

| Directory | Responsibility |
| --- | --- |
| components/ui | Shared shadcn/Base UI primitives; customizations follow the design system |
| components/layout | Shared Header, recipe-book Sidebar/BookCover, Footer, AppLayout and colocated layout hook |
| features | Feature-specific components, hooks, API functions, and types |
| pages | Route-level page composition |
| hooks | Hooks shared across unrelated features |
| services/api.ts | Shared Axios instance and base URL configuration |
| types | Cross-feature TypeScript types |
| utils | Formatting and small pure utilities |
| assets | Local visual assets (images, icons, fonts when needed) |
| mocks | Explicit, typed development-only fixtures shared by features; feature-only fixtures may be colocated |

Example feature:
```text
features/recommendation/
├── components/
│   ├── RecommendationForm.tsx
│   ├── RecommendationCard.tsx
│   └── BudgetSummary.tsx
├── hooks/
│   └── useRecommendation.ts
├── services/
│   └── recommendation.api.ts
└── types/
    └── recommendation.types.ts
```

Keep request state near the feature that owns it. Reuse shared components and data fetching conventions. Add a global state library only when agreed. Keep presentation responsive, keyboard accessible, and consistent with the design system chosen by the team.

### UI foundation and component composition

- App.tsx owns React Router route composition, using AppLayout and Outlet for pages sharing the cookbook shell. Only one BrowserRouter belongs in the app. Header, Sidebar, BookCover and Footer are reusable shell components. useSidebarNavigation.ts owns desktop/mobile open state, native dialog events, breakpoint transitions and background scroll lock; it calls the global useMediaQuery hook.
- Shared hooks: useDebounce<T>(value, delay = 300) delays value changes for search; useMediaQuery(query) returns whether a browser media query matches and cleans up its listener. Prefer Tailwind responsive utilities for purely visual layout.
- Shared display utilities: formatCurrency(value) uses Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0, maximumFractionDigits: 0 }); formatNumber(value, maximumFractionDigits = 2) uses id-ID. Retain numeric values for calculations; do not infer monetary rounding rules from display utilities.
- shadcn/ui is source-based: registry files live in components/ui/ and dependencies in the client package manifest/root lockfile. Keep base-maia/Base UI, existing named exports, and the configured @/ alias (client/src) in components.json, TypeScript and Vite. Generated code may use the installed cn helper; do not introduce a second helper just for convention. Add only required components using npx shadcn@latest add <component> -c client from the root; inspect prompts and diffs, and preserve custom styles if asked to overwrite.
- Current selected registry inventory: badge, button, card, checkbox, empty, field, input-group, input, label, pagination, progress, radio-group, select, separator, skeleton, sonner, spinner, table, tabs, textarea. Verify the actual repository before relying on any component. Dialog, accordion and other components may be added later as needed. Use the existing Sonner notification layer if mounted; do not create a parallel toast system.
- Feature components use composition rather than inheritance: e.g. recommendation/components/CurrencyInput.tsx composes the shared Input/InputGroup, and NumberStepper.tsx composes Input and Button. Promote feature code to shared folders only when a real cross-feature need exists. Create nested components/, hooks/, services/, types/, utils/ and constants/ only as needed.
- Keep API calls in feature services using the shared Axios instance. Use clearly labeled mocks for UI-only tasks; remove temporary testing showcases and fake data fallbacks before production integration. Do not add an endpoint solely for the landing page: featured menu data can reuse the catalog endpoint.

### Client routes

| Route | Page / status |
| --- | --- |
| / | Beranda (HomePage; placeholder until implemented) |
| /dashboard | User dashboard UI (separately approved; placeholder until implemented) |
| /catalog | Menu catalog |
| /catalog/:id | Proposed dedicated detail route, if needed; expandable catalog rows remain preferred |
| /planner | Meal recommendation planner |
| /shopping-list | Shopping list |
| /login, /register | Proposed authentication UI routes; separate task |
| /admin | Proposed admin dashboard UI route; separate task |
| * | Not-found route |

The baseline UI shell currently uses placeholder routes for the core navigation; do not describe placeholders as feature completion. Real authentication and authorization require explicit backend contracts and server-side checks. The route paths above are client routes, not Express endpoints.

## 5. Data model and database workflow

The initial data model contains three related tables. Final field names, constraints, and optional attributes must follow the dataset and the approved Prisma schema.

| Entity | Responsibility |
| --- | --- |
| Menu | Food metadata and reference serving count |
| Ingredient | Canonical ingredient name, unit, and price per unit |
| MenuIngredient | Menu-to-ingredient relation and quantity for reference servings |

A menu may have many ingredients; an ingredient may be used by many menus. The junction table stores recipe quantities. Use a composite unique key or primary key on the menu and ingredient IDs unless the agreed data model requires multiple records per pair.

- Define all initial models in one prisma/schema.prisma.
- PostgreSQL tables use lowercase snake_case; Prisma models use singular PascalCase and map to tables where necessary.
- Use explicit relational constraints and indexes based on the agreed queries.
- Store monetary values and quantities using suitable exact decimal or integer types; avoid unchecked floating-point money calculations. Define a consistent rounding policy and price unit.
- Normalize ingredient quantities and prices so price-per-unit and quantity use the same unit.
- Clean the CSV outside the running application. Put the normalized seed data directly in per-table TypeScript seeders, not in a runtime CSV parser.
- Execute seeders through a single seed.ts entry point: menus and ingredients before their junction records.
- Use stable unique identifiers for upserts or deliberate duplicate-safe insertion; avoid hard-coded generated IDs unless the seed contract guarantees them.
- An appointed database maintainer coordinates schema and migration changes and runs seeding against the shared development database.
- Commit schema and migration files; regenerate Prisma Client after schema changes.
- Never reset, truncate, or reseed a shared database without approval. Never use migrate dev against a shared database if it may trigger reset or require an unconfigured shadow database.
- Keep database credentials server-only; do not expose database connection strings in Vite variables, source, logs, or Git.
- If the Supabase Data API is unused, disable it or explicitly secure exposed tables and grants. Production should use an appropriately restricted database role.

## 6. REST API conventions

API base path: /api. Use resource-oriented paths and explicit HTTP methods.

### Proposed endpoint contracts

These names are initial conventions. Final request/response DTOs should be agreed alongside the relevant feature issue before independent implementation. They are not a claim that these routes already exist.

| Method | Path | Purpose |
| --- | --- | --- |
| GET | /api/health | API health (not a database connection test) |
| GET | /api/menus | Menu search, filters, pagination |
| GET | /api/menus/categories | Supported menu categories |
| GET | /api/menus/:id | Recipe details; optional servings query |
| POST | /api/recommendations | Generate ranked combinations, or report no feasible combination |
| POST | /api/shopping-lists/generate | Aggregate ingredients from selected menus and servings |
| POST | /api/shopping-lists/export | CSV export, only if server-side export is selected |

Register static routes such as /menus/categories before parameter routes such as /menus/:id.

### Success response

```json
{
  "success": true,
  "message": "Menus retrieved successfully",
  "data": []
}
```

Every JSON success response uses success, message, and data (null when there is no data). Keep machine-readable information in data; clients must not depend on human-readable message text.

### Paginated response

```json
{
  "success": true,
  "message": "Menus retrieved successfully",
  "data": [],
  "meta": {
    "page": 1,
    "limit": 12,
    "total": 0,
    "totalPages": 0
  }
}
```

Pagination is 1-based. The team should agree on default and maximum page sizes. Reject invalid page and limit values.

### Error response

```json
{
  "success": false,
  "message": "Invalid budget",
  "error": {
    "code": "INVALID_BUDGET"
  }
}
```

Optional error.details may contain safe validation details, never secrets, stack traces or raw database exceptions. Error codes use UPPER_SNAKE_CASE. JSON field names use camelCase.

| Status | Use |
| --- | --- |
| 200 | Successful request, including a recommendation search with zero feasible results |
| 201 | A persistent resource was created |
| 400 | Invalid input or malformed request |
| 401 | Authentication required, if authentication is implemented |
| 403 | Operation forbidden, if authorization is implemented |
| 404 | Requested resource or route was not found |
| 409 | Resource conflict |
| 500 | Unexpected server error |

Valid but infeasible recommendation requests are normal business outcomes. Return 200 with a typed result carrying the feasibility status, an empty alternatives array, and any supported budget adjustment suggestions. Do not classify an infeasible search as a transport failure. Distinguish "no solution found by a heuristic" from a proven minimum or certified infeasibility.

Binary or CSV responses and bodyless HTTP statuses do not use the JSON envelope. If server-side CSV export is selected, use an appropriate Content-Type and Content-Disposition and escape CSV values.

### Implementation helpers

The shared API conventions task should establish these files before new feature endpoints rely on them:
- src/types/api-response.ts
- src/utils/api-response.ts (sendSuccess and sendError)
- src/utils/api-error.ts (ApiError)
- src/middlewares/error-handler.ts
- src/middlewares/not-found.ts

Register the not-found handler and global error handler after feature routes. Do not claim that these files exist until their implementation is merged.

## 7. Business rules and feature boundaries

The following are design requirements for the MVP; details such as ranking weights and portion scaling are agreed in the corresponding feature task.

- Catalog: search and filter food records; show estimated costs based on supported units and serving count.
- Recipe details: retrieve the full recipe and ingredient requirements with serving adjustments.
- Recommendation: validate positive budget, serving count, and distinct-meal count on the server; accept only supported category and priority values. Return ranked alternatives without duplicate menu IDs inside each combination and do not exceed the budget after the agreed rounding rules.
- Preferences: apply filtering and scoring consistently; keep algorithm weights configurable and documented.
- Budget adjustment: explain valid infeasible requests and provide supported alternatives. Label heuristic estimates as estimates, not guaranteed optima.
- Shopping list: aggregate canonical ingredient IDs in matching units; recompute costs on the server rather than trusting client-supplied prices. Ensure quantities and total cost match the selected menu plan under the same pricing rules.
- Export: generate CSV of the shopping list; client-side export can be sufficient if the list is already available and no server export is necessary.

Pricing is an estimate from the dataset, not a guarantee of current retail prices.

## 8. Naming conventions

| Item | Convention | Example |
| --- | --- | --- |
| Folder | kebab-case | shopping-list |
| Backend file | kebab-case with role suffix | menu.controller.ts |
| React component | PascalCase for custom components | MenuCard.tsx |
| shadcn registry component | Preserve lowercase registry filename and named export | button.tsx |
| Client cross-folder import | @/ alias, local files use relative path | @/components/ui/button |
| React hook | camelCase, use prefix | useMenus.ts |
| Function and variable | camelCase | calculateTotalCost |
| Type and interface | PascalCase | MenuResponse |
| Constant | UPPER_SNAKE_CASE | MAX_VARIATIONS |
| Prisma model | singular PascalCase | MenuIngredient |
| Database table | plural snake_case | menu_ingredients |
| Database column | snake_case | price_per_unit |
| Route segment | kebab-case | shopping-lists |
| Test file | .test.ts or .test.tsx | menu.service.test.ts |
| Environment variable | UPPER_SNAKE_CASE | DATABASE_URL |

Use English code identifiers, comments when useful, and consistent import style with the existing TypeScript module configuration.

## 9. Environment configuration

Run npm ci from the root. Use per-workspace .env files as required by the existing app and commit only safe .env.example templates.

| Workspace | Variable | Purpose |
| --- | --- | --- |
| server | PORT | Express port (development default: 3000) |
| server | CLIENT_URL | Allowed frontend origin (development default: http://localhost:5173) |
| server | DATABASE_URL | Server-only PostgreSQL connection string |
| client | VITE_API_URL | API base (development default: http://localhost:3000/api) |

Inspect package scripts before running commands. Expected base workflow: npm run dev, npm test, npm run build. Run Prisma commands from server using the checked-in Prisma 7 config. Use npx prisma generate when needed.

## 10. Testing and definition of done

- Unit-test pure algorithms, cost calculations, validation, and helpers.
- Integration-test API success, expected failures, response shapes, and endpoint contracts with Vitest and Supertest.
- Test frontend form validation, loading, empty, success and error UI states; add the agreed frontend test tools when needed.
- Test budget bounds, invalid/zero/negative inputs, duplicate menu IDs, missing prices, incompatible units, and valid requests with no feasible combination.
- Use fixtures, mocked repositories, or an explicitly designated test database. Do not run destructive tests against shared Supabase.
- Run the relevant tests, type checks and build; report anything that cannot be verified.
- Document changes to public contracts and include reviewable acceptance criteria.
- A full vertical-slice feature is complete when client, server, applicable data changes, tests, integration and PR review are complete. For explicitly UI-only tasks, completion means the approved presentation, interaction, responsive and accessibility checks, successful client build, and PR review; mock data is not evidence of backend completion.
- For the UI foundation, verify npm run build -w client, shared header/sidebar, book animation on both breakpoints, Escape/backdrop/focus behavior, reduced motion and representative shadcn component states. Remove temporary UI showcase screens; preserve route placeholders where required. Do not assert verification unless actually run.

## 11. Collaboration

Use one feature/issue per branch when practical. A feature owner is responsible for its full vertical slice. Agree on API contracts and database schema before dependent features are integrated. Mock data or repositories may be used temporarily while other work is in progress, but the final application reads from Supabase via Express and Prisma.

Use main as the shared development/integration branch for now; there is no separate develop or production branch. Create branches from the latest main and open PRs back to main. Merge feat/implement-ui-foundation before starting feat/implement-landing-page and other UI tasks that depend on the shared shell. Use Conventional Commits and prefer feat/*, fix/*, chore/*, docs/*, test/* and refactor/* branch prefixes. Do not combine unrelated changes in one PR. Coordinate edits to shared files, including routes, App.tsx, schema.prisma, migrations and package-lock.json.

See README.md for setup instructions and AGENTS.md for Codex implementation rules.
