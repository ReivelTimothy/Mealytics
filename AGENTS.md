# AGENTS.md — Mealytics

## Scope and priorities

These instructions apply to the entire Mealytics repository. Read ARCHITECTURE.md and README.md before modifying the project. Read DESIGN_SYSTEM.md before implementing or modifying the client UI. Inspect existing package scripts, schema, and code before making changes; the architecture document describes a target, not proof that all files or features exist. Honor any more specific repository instructions in the relevant directory.

## Project stack and constraints

- Preserve the npm workspaces monorepo: client/ and server/.
- Use TypeScript, React, Vite, Tailwind CSS v4, React Router, Axios, shadcn/ui (Base UI, base-maia preset), and Lucide React on the client. Retain the checked-in configuration and installed versions.
- Use Node.js, Express, TypeScript, Prisma ORM 7 and Supabase PostgreSQL on the server.
- Use the checked-in dependency versions and package-lock.json. Prefer npm ci at the root.
- Do not introduce Docker, Python, Zod, ESLint, Prettier, another ORM, or a new state management library without approval.
- Validate all request inputs at runtime using appropriate existing tools or plain TypeScript. TypeScript types and dropdown controls alone do not provide runtime validation.
- Keep the core MVP focused on Beranda, catalog, recipe details, meal recommendation, preferences, budget adjustment, shopping lists and export. Authentication UI, user dashboard UI and admin dashboard UI have separately approved UI implementation tasks; do not infer authorization, persistence, or backend requirements from these UI tasks. Do not add history, favorites or unrelated functionality without a matching requirement.

## Architecture and folder conventions

- Follow ARCHITECTURE.md: layered Express backend and feature-oriented React frontend.
- Routes delegate to controllers and middleware; controllers translate HTTP requests and results; services contain business logic; repositories contain Prisma queries.
- Never query Prisma in controllers or React. Do not use Supabase directly from the client for database access.
- Keep recommendation algorithms pure and independent of Express, Prisma, React, and network I/O. Pass typed input data to algorithms.
- Keep HTTP Request/Response objects out of services, repositories and algorithms.
- Organize feature-specific client code under client/src/features/<feature>/ and compose pages under client/src/pages/.
- Reuse existing shared components, layout, Axios configuration and helpers; do not duplicate them.
- Keep shadcn source files in client/src/components/ui/ with lowercase registry filenames and named exports. Use their existing Base UI APIs and compose them into feature-specific PascalCase components; do not create duplicate Button/Card/Badge implementations.
- Use the @/ alias for client/src cross-directory imports and relative imports for nearby files. Preserve components.json, TypeScript paths and Vite resolution. Add registry components only when needed, from the client workspace (or with -c client from root); review changes and never overwrite customized components blindly.
- Place feature-specific components, hooks, services, types, utils and constants within their owning feature, creating subfolders only as needed. Shared hooks currently comprise useDebounce.ts and useMediaQuery.ts. Keep layout-only useSidebarNavigation.ts beside AppLayout.tsx; use the global media query hook instead of duplicating its listener.
- Keep formatCurrency.ts and formatNumber.ts in client/src/utils/ for display only, using id-ID. Do not use formatted strings or display rounding as a source of business calculations.
- Keep files small and cohesive when it improves clarity. Avoid premature abstractions, circular dependencies, unnecessary design patterns, and unrelated changes.
- Preserve app.ts as the Express app module and index.ts as startup/listening.
- Follow the naming and import conventions in ARCHITECTURE.md. Use English code identifiers. Maintain the existing TypeScript module configuration.
- Do not edit generated Prisma Client manually.

## API response conventions (ML-07)

- Follow the REST API contracts in ARCHITECTURE.md. Agree on feature DTOs and endpoint behavior before implementing dependents.
- Use the /api base path and resource-oriented endpoint names.
- Successful JSON response: { success: true, message: string, data: T }.
- Paginated success adds meta: { page, limit, total, totalPages }.
- Error JSON response: { success: false, message: string, error: { code: string, details?: unknown } }.
- Use camelCase JSON fields and UPPER_SNAKE_CASE error codes. Client logic must depend on typed data/error codes, not message text.
- Use sendSuccess()/sendError(), ApiError and the centralized error middleware once the shared implementation is present.
- If those helpers are not implemented yet, inspect the foundation issue and coordinate with the responsible maintainer; do not invent conflicting helpers in separate features.
- Use 200 for successful queries, including valid recommendation requests with no feasible result; 201 for created persistent resources; 400 for invalid input; 404 for missing resources/routes; 409 for conflict; 500 for unexpected failures. Use 401/403 only when applicable.
- Register not-found and error handlers after routes. Register static routes before conflicting parameter routes.
- Never expose secrets, stack traces or raw database errors. CSV/binary and bodyless responses are exempt from the JSON envelope.
- Update relevant API tests and documentation when any public contract changes.

## Database and data integrity

- Keep one initial Prisma schema and coordinated migrations. Follow the existing prisma7.config.ts, or its documented successor if the repository changes.
- Use menu, ingredient, and menu-ingredient relations according to the approved data model. Use the actual schema rather than inventing unapproved fields.
- For database changes, coordinate with the database maintainer and obtain review before altering a shared database.
- Commit migrations with schema changes; never silently bypass migration history.
- Use a single seed.ts entry point with per-table TypeScript seeders. Seed menus and ingredients before their junction rows. Keep seed scripts repeatable and non-destructive; use stable unique keys for upserts.
- Treat cleaned CSV as an offline source, not production application input. Do not add a CSV runtime parser just for seeding.
- Never run migrate reset, destructive database commands, or shared-database test cleanup without explicit approval. Do not accept reset prompts for a shared database.
- Keep DATABASE_URL and other private credentials server-side. Never commit .env, tokens or secrets. Use safe .env.example placeholders. Do not expose database credentials in VITE_* variables, browser code, logs or responses.
- Do not assume a database is connected just because prisma validate or the API health endpoint succeeds.

## Mealytics domain rules

- Validate budgets, counts, IDs, quantities and supported preference/category options on the server.
- Normalize quantity units consistently against ingredient price units. Use the approved exact-money representation and rounding policy.
- Use database prices, not prices supplied by the client, to calculate estimates.
- Recommendation combinations must obey the agreed budget, people and variation constraints and contain no duplicate menu IDs.
- Preserve a clear separation between feasibility and ranking. Do not claim a heuristic result is globally optimal or that failure to find a result proves infeasibility.
- Treat a valid request with no feasible combination as a normal result; provide adjustment suggestions only when supported by the implemented method.
- Aggregate shopping-list ingredients by stable ingredient ID and compatible units. Keep shopping totals consistent with recommendation costs.
- Keep dataset examples and mock results clearly distinguished from real database results. Remove development-only fallback data from the production flow unless explicitly requested.

## Frontend and accessibility

- Follow DESIGN_SYSTEM.md as the visual source of truth. The approved remix-mealytics PoC uses a Nusantara recipe-book theme: brown leather spine, binder rings and parchment navigation, warm cream canvas, forest-green actions, Indonesian culinary photography.
- Use DM Sans for body/UI, Plus Jakarta Sans for headings, Fraunces for wordmark, and JetBrains Mono for numbers. Use the exact palette, token names, spacing, radius, and layout values in DESIGN_SYSTEM.md.
- Centralize design tokens in client/src/index.css: custom Tailwind v4 @theme tokens, shadcn semantic CSS variables in :root, and @theme inline mappings. Use text-muted-foreground for descriptive text; muted is a background token. Preserve DM Sans, Plus Jakarta Sans, Fraunces and JetBrains Mono; do not restore the preset Figtree font or Neutral palette. Preserve leather/parchment texture classes and use shared utilities instead of repeated hex values.
- Preserve the responsive cookbook shell: one sticky 56 px leather Header on every device; desktop 272 px sidebar open by default and fully collapsible to 0 px; mobile native dialog drawer (max 280 px or 85vw) below the header, closed by default, with 45% backdrop. Keep the 350 ms 3D book-cover rotation and 200 ms slide/collapse sequence, respect reduced motion, and keep the header book toggle available. Use AppLayout, Header, Sidebar, BookCover and Footer as shared components, not duplicated inside pages. Preserve centered max-w-6xl content, planner 4/8 desktop split and mobile stacking, searchable expandable catalog and consolidated shopping table.
- Keep Beranda's dark forest-green photo hero, compact quick actions and featured menu cards. Use only functional links and real/clearly labeled data.
- Use approved food assets (or honest placeholders), accessible Lucide icons, Indonesian UI copy, IDR locale formatting, and consistent estimate labels. Do not install an icon library without checking existing dependencies.
- Treat the PoC as a visual reference, not the production architecture. Preserve the existing PERN repo, React Router, Express API, Prisma, and npm workspaces. Do not import direct Supabase client access, browser CSV ingestion, frontend recommendation algorithms, Bun lockfiles, or unapproved dependencies from the PoC.
- Implement authentication, user dashboard and admin dashboard presentation only under their approved UI issues; mock states must be identified and no fake authorization or backend logic should be represented as functional. Other PoC features (profile, favorites, history, statistics) require explicit approval.
- Keep the theme light. Do not add an unrelated dashboard style, extra decorative badges, or a new design system without approval.
- Verify visual fidelity at mobile, tablet and desktop widths; test keyboard navigation, focus, sufficient contrast, 44 px effective touch targets, responsive data tables and reduced motion.
- Provide meaningful labels, accessible forms, keyboard navigation and responsive layouts.
- Handle loading, empty, success, validation and error states.
- Use Axios via the shared API instance. Do not hard-code API URLs or credentials.
- Avoid unnecessary text, layout duplication, invented features and dependencies.

## Testing and verification

- Add relevant unit and integration tests for business rules and API responses with Vitest and Supertest.
- Add frontend tests using the team's agreed frontend test setup. Do not introduce extra tools without agreement.
- Prefer pure tests, mock repositories or a dedicated test database. Never destructively test the shared Supabase database.
- Validate edge cases: invalid input, zero or negative counts/budget, missing records, unknown categories, no feasible result, duplicate IDs, unit mismatch and cost consistency.
- Run the relevant tests, type checks and build using existing project scripts. Check root and workspace package.json before invoking commands.
- Report commands executed, failures, unverified behavior and assumptions. Never claim a test passed if it was not executed.

## Git and collaboration

- Work within the assigned issue or feature scope. Coordinate shared file changes with their owner. UI foundation is a separate task/branch (feat/implement-ui-foundation); implement landing page (feat/implement-landing-page) and other page UI tasks from updated main after the foundation is merged. UI-only tasks may use temporary mocks and route placeholders, with backend integration deferred to the corresponding issue. Remove development-only component showcases before merging.
- Use one branch per cohesive issue or related foundation changes, as agreed with the team. Use main as the shared development/integration branch for now. Create task branches from updated main and submit pull requests back to main; do not create develop or production branches unless the team changes the workflow.
- Use Conventional Commits (feat, fix, docs, chore, refactor, test).
- Do not modify unrelated files, automatically commit/push, rewrite Git history, or execute destructive Git commands unless the user asks.
- Avoid unreviewed changes to migrations, package-lock.json, shared route registration, App.tsx, and environment config.
- Update documentation when a decision or contract changes. Do not merely document invented implementation as completed.
- Before finishing, summarize what changed, what was verified, what was not, and any follow-up work.
