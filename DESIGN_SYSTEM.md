# Mealytics Design System

**Visual reference:** approved `remix-mealytics.zip` PoC (provided 2027-01-01).  
**Design direction:** Nusantara Recipe Book — warm editorial workspace with a cookbook-inspired sidebar, forest green accents, parchment surfaces, and Indonesian food photography.

This document is the visual source of truth for the Mealytics client. It is derived from the supplied PoC's CSS and React components, not from the earlier Fresh Kitchen, Meal Studio, or Warm Editorial drafts. Keep the approved visual identity when migrating to the existing PERN application. This specification incorporates the UI Foundation decisions agreed on 2027-01-02: shadcn/ui with Base UI/base-maia, a shared desktop/mobile header, and animated recipe-book navigation. It supersedes the PoC's always-open desktop sidebar. The main repository and build must still be verified; this is not a claim that all feature UIs are complete.

## 1. Design principles

- **Warm and familiar:** an Indonesian home-cooking recipe book, not a generic SaaS dashboard, restaurant marketplace, or food ordering app.
- **Recipe-book navigation:** leather cover and spine, bronze binder rings, dashed stitching, inner parchment sheet, and a brush-stroke forest green active item.
- **Useful first:** budget, portions, food combinations, ingredient costs, and shopping progress have clear hierarchy.
- **Editorial food imagery:** photography primarily in the home hero, featured cards, and recipe thumbnails; subtle botanical accents stay secondary to content.
- **Consistent density:** compact but readable forms and tables; rounded parchment cards with thin warm borders and subtle shadows.
- **Light theme:** no invented dark mode, glass dashboard, neon accent, or unrelated gradients.
- **Indonesian UI:** maintain Indonesian labels and copy, English code identifiers, IDR currency, and consistent locale formatting.

## 2. Color system

### 2.1 Original palette tokens (from PoC src/index.css)

These values are exact, including the non-contiguous shade numbers. Do not invent intermediate shades without approval.

| Token | Hex | Role |
| --- | --- | --- |
| brand-50 | #F2F7EE | Very pale green surface |
| brand-100 | #E0ECD7 | Soft green surface |
| brand-200 | #C3DAB5 | Subtle green accents |
| brand-600 | #3D6B35 | Secondary forest green |
| brand-700 | #2C4E27 | Main action and selected item |
| brand-800 | #20391C | Primary action hover |
| brand-900 | #192D16 | Deep forest green |
| parchment-50 | #FDFBF6 | Card and table surface |
| parchment-100 | #FAF6EC | Parchment/focus offset |
| parchment-200 | #F3EDE0 | Secondary surface/footer |
| parchment-300 | #E6DCC8 | Warm border/skeleton |
| parchment-400 | #D5C7AD | Stronger warm border |
| leather-600 | #7C4A2B | Light leather accent |
| leather-700 | #60361D | Mid leather |
| leather-800 | #492613 | Dark leather |
| leather-900 | #341A0B | Deep leather |

### 2.2 Semantic tokens (normalized from repeated component colors)

The following semantic aliases centralize the repeated hard-coded PoC colors. They preserve the chosen appearance; they are not a replacement palette.

| Semantic token | Hex | Usage |
| --- | --- | --- |
| canvas | #F6F1E6 | Main workspace |
| surface | #FDFBF6 | Card, table, form panel |
| surface-muted | #F7F2E7 | Selected details, secondary panel |
| surface-input | #FFFFFF | Input, select, secondary button |
| surface-hover | #F4EEE0 | Warm hover / checked row |
| border | #E6DECE | Card border |
| border-input | #DDD2BE | Input border |
| border-divider | #EFE7D8 | Card divider |
| border-hover | #BFB199 | Input hover |
| text | #223020 | Default text |
| heading | #1F341C | Headings, strong price |
| muted-foreground | #615A4D | Descriptions; use `text-muted-foreground` |
| muted | #F7F2E7 | Muted surface; use `bg-muted`, not `text-muted` |
| text-secondary | #6F6554 | Metadata and secondary labels |
| text-label | #2D3827 | Form labels |
| primary | #2C4E27 | Main buttons, links, checks, progress |
| primary-hover | #20391C | Main button hover |
| primary-foreground | #FDFBF6 | Text on primary |
| selected | #EDF4E7 | Selected chips/options |
| selected-foreground | #1F3A1C | Selected chip text |
| hero | #1F351C | Hero fallback |
| hero-text | #FBF5E6 | Hero body on dark backdrop |
| hero-accent | #DFCB83 | Restrained warm gold accent |
| hero-cta | #F8F1E1 | Cream hero CTA |
| sidebar-mobile | #4F2B17 | Legacy/deep leather accent; shared header uses leather texture |
| sidebar-text | #3A3026 | Inactive navigation |
| sidebar-icon | #6C5944 | Inactive icon |
| sidebar-hover | #EDE4D1 | Parchment navigation hover |

Use forest green for actionable states, leather brown for the shared shell, cream for working surfaces and warm browns for secondary text. Use white sparingly for input surfaces and secondary buttons. Avoid using gold or brown as the default primary action.

### 2.3 Semantic feedback

| State | Foreground / icon | Background | Border |
| --- | --- | --- | --- |
| Success, within budget | #2C4E27 | #EDF4E7 | #C3DAB5 |
| Warning, insufficient budget, missing data | #704F18 / #9C6419 | #FBF3DF | #E5CFA3 |
| Error, invalid request, network failure | #982F22 | #FCF0ED | #E8BFB7 |
| Information, data caveat | #5E5446 | #F7F2E7 | #E6DECE |
| Disabled | Existing foreground with reduced opacity | Existing surface | Existing border |

Success and information backgrounds are standardized using colors already present in the PoC. A valid search without a feasible combination uses a warm warning card, not a destructive red error. Use meaningful text and/or icons as well as color. Keep disabled state distinguishable and accessible.

### 2.4 Budget allocation data colors

Preserve the exact sequence from PoC `src/lib/menuVisuals.ts`. Use the same mapping for a menu's allocation bar, legend, and card marker within the selected combination.

| Series | Hex |
| --- | --- |
| 1 — Forest green | #2C4E27 |
| 2 — Sage olive | #56783D |
| 3 — Sienna | #8C552C |
| 4 — Turmeric gold | #B47C2D |
| 5 — Espresso | #5A4636 |
| 6 — Moss teal | #3F6956 |
| Unallocated budget | #EEE7D8 |

Provide menu names, IDR values, and percentages beside the swatches. Use real proportional widths; do not visually inflate small allocations. Do not communicate categories or cost solely with color.

## 3. Typography

The PoC loads four Google Font families in index.html. Use the same families and available weights, with local fallbacks. Use a single font-loading configuration at the client root (self-host approved files if desired).

| Font token | Family | Role | Source weights |
| --- | --- | --- | --- |
| font-sans | DM Sans | Body, labels, buttons, tables | 400, 500, 600, 700; italic 400 |
| font-display | Plus Jakarta Sans | Page titles, headings, card titles | 500, 600, 700, 800 |
| font-serif | Fraunces | Mealytics wordmark, footer brand | 600, 700 |
| font-mono | JetBrains Mono | Currency, quantities, percentages, numeric inputs | 400, 500, 600 |

Use tabular numerals for comparable prices and quantities. The PoC requests bold monospace in some places but imports JetBrains Mono only up to 600; load weight 700 if the team needs true bold, otherwise use weight 600. This is an implementation clarification, not a new type direction.

### 3.1 Type scale

Values are based on actual component classes, with line-height recommendations to keep rendering consistent. A few sizes vary across PoC components; use the following as the shared defaults rather than creating new arbitrary sizes.

| Element | Mobile | Wider screen | Weight | Line height |
| --- | --- | --- | --- | --- |
| Home greeting H1 | 24 px | 30 px sm; 34 px lg | 700 | 1.25 |
| Hero title | 30 px | 40 px sm | 700 | 1.12 |
| Regular page H1 | 24 px | 30 px when space permits | 700 | 1.25 |
| Page section H2 | 18 px | 20 px | 700 | 1.4 |
| Panel/card heading | 16 px | 16 px | 700 | 1.4 |
| Featured card heading | 15 px | 15 px | 700 | 1.4 |
| Main body | 14 px | 14–15 px | 400–500 | 1.5 |
| Sidebar item | 13.5 px | 13.5 px | 600 | 1.5 |
| Form label | 14 px | 14 px | 600 | 1.4 |
| Input | 14–16 px | 14–16 px | 400–600 | 1.5 |
| Main button | 14 px | 14 px | 700 | 1.4 |
| Compact action | 12 px | 12–14 px | 600 | 1.4 |
| Metadata / table header | 12 px | 12 px | 400–600 | 1.5 |
| Small category label | 11 px | 11 px | 600 | 1.4 |
| KPI price | 18 px | 20 px | 600–700 | 1.3 |
| Sidebar wordmark | 26 px | 26 px | 700 | 1.0 |
| Shared header wordmark | 20 px | 24 px at sm | 700 | 1.4 |

Use tight tracking on display titles. Do not make all interface text serif. On small touch devices, prefer 16 px editable input text and avoid truncating important names, prices or CTA text.

## 4. Spacing, dimensions, radius and depth

Use Tailwind's default 4 px spacing scale (allow source-established half steps such as 14 px). Do not replace the approved layout with a generic 1,280 px dashboard template.

| Element | Reference specification |
| --- | --- |
| Content maximum width | max-w-6xl (72 rem / 1,152 px) |
| Desktop sidebar | 272 px open; 0 px closed; sticky below 56 px header |
| Sidebar spine | 28 px wide |
| Shared header | 56 px high; sticky top on desktop and mobile |
| Mobile drawer | 280 px max width; cap at 85vw |
| Main padding | 16 px horizontal / 24 px vertical; sm horizontal 28 px; lg horizontal 40 px and vertical 32 px |
| Main section gap | 24 px |
| Common stacked content gap | 20 px |
| Standard card padding | 20–24 px |
| Compact card | 14–16 px padding |
| Card grid gap | 16 px; quick actions 14 px |
| Table cell | 12 px vertical; 12–20 px horizontal |
| Border | 1 px warm neutral |
| Card radius | 16 px target (`rounded-panel`); shadcn preset radius utilities are relative to --radius, so use explicit panel token if necessary |
| Hero/outer sidebar radius | 22 px |
| Input/select radius | 12 px |
| Compact chip radius | 8–12 px |
| Standard action radius | Full pill |
| Desktop stepper | 40 px high; improve hit target to 44 px on touch |
| Standard icon | 16–20 px |
| Sidebar icon | 18 px |
| Brand chef-hat | 32 px desktop; 20 px mobile |
| Food card image | 4:3, object-cover |
| Recommendation thumbnail | 96 × 80 px mobile; 112 × 80 px sm |
| Hero minimum height | 268 px mobile; 296 px sm |
| Hero padding | 24 px mobile; 36 px sm; 40 px lg |

### Shadows (from source)

- Standard card: 0 2px 10px rgba(64, 46, 24, 0.05).
- Compact card: 0 2px 8px rgba(64, 46, 24, 0.04).
- Card hover: 0 8px 20px -8px rgba(40, 56, 30, 0.14).
- Hero: 0 12px 30px -12px rgba(31, 53, 28, 0.45).
- Sidebar: 4px 0 24px rgba(44, 24, 10, 0.22).

Restrict strong shadows to the decorative sidebar and hero. Prefer 150–200 ms subtle color transitions, short 1–2 px lift on actionable cards, and small image hover zoom (1.03). Honor reduced-motion settings.

## 5. Application shell and responsive layout

### Desktop (lg and above)

Use a shared sticky leather header, with book-open/book toggle on the left, centered Mealytics wordmark and chef-hat icon, and Planner shortcut on the right. The 272 px recipe-book sidebar is open by default below the header and collapses to 0 px when closed; no collapsed spine rail remains. The main workspace expands and retains centered max-width content and footer. The planner uses a 12-column grid: form 4 columns (sticky top 24 px where appropriate), results 8 columns; 24 px gap.

### Mobile and tablet (below lg)

Use the same sticky leather Header component and book icon, brand and Planner shortcut as desktop. The sidebar is a native dialog drawer below the header, closed by default; open it at width min(280px, 85vw) with black 45% backdrop and close action. Stack planner form above results, and remove sticky behavior when it would obstruct content. Close drawer on navigation. Preserve meaningful focus on close and return it to the trigger.

| Tailwind breakpoint | Width | Layout |
| --- | --- | --- |
| Base | below 640 px | Single column; shared header and mobile drawer; tables scroll locally |
| sm | 640 px | Home grids 2 columns; compact filter row where space permits |
| md | 768 px | Expand recipe details into image/details grid as width allows |
| lg | 1,024 px | Collapsible 272 px sidebar; planner 4/8 split |
| xl | 1,280 px | Home featured and quick-action grids 4 columns where they fit |
| 2xl | 1,536 px | Retain 1,152 px content maximum |

The source uses the standard Tailwind responsive names. Verify layout at 320, 390, 768, 1,024, and 1,440 px. Do not hide key information merely to prevent horizontal overflow; ensure tables use contained horizontal scrolling and forms remain operable.

### Recipe-book shell

The distinctive visual structure from Sidebar.tsx is approved:
1. Dark leather outer cover with right-rounded 22 px corners.
2. Dark 28 px spine with vertical dashed saddle stitch, plus four bronze binder rings.
3. Chef-hat icon and Fraunces wordmark, small leaf accent and description.
4. Inner rounded parchment navigation sheet, warm text and icons.
5. Active navigation item uses an irregular green brush edge and cream text; idle items use parchment hover.
6. Optional extra navigation groups only if their functionality is approved. Never show dead admin/login links.
7. Footer uses thin parchment border and Fraunces wordmark.

Use the existing CSS textures `.leather-surface`, `.leather-spine`, `.parchment-page`, `.brush-active-bg` and `.canvas-warm`; retain their values in client/src/index.css. Put decorative pieces inside the shared layout components instead of reproducing them in every page.

### Book animation (UI Foundation)

- Shared components: AppLayout.tsx, Header.tsx, Sidebar.tsx, BookCover.tsx and Footer.tsx. useSidebarNavigation.ts coordinates the responsive state and native dialog lifecycle using useMediaQuery.
- Cover has a gold frame and Mealytics title, left hinge, perspective 1200 px, backface hidden, rotating from 0deg closed to -110deg open. Opening: expand/slide for 200 ms, then rotate for 350 ms. Closing: rotate first for 350 ms, then collapse/slide for 200 ms. Total target 550 ms; desktop width ends at zero and header toggle remains available.
- Mobile drawer uses native dialog with 45% backdrop, backdrop/Escape close, closes on selecting navigation and switching to desktop. Use reduced-motion CSS to remove duration/delay; browsers without modern dialog transitions may fall back to immediate open/close. Keep hidden content inaccessible and preserve usable focus. The animation is decorative; it must not block navigation or cause overflow.

## 6. Page layout specifications

Source references describe visual structure, not permission to copy the PoC's data flow or widen the MVP. Suggested route paths below are implementation proposals; agree actual React Router routes together.

### 6.1 Beranda — suggested /

Reference: src/components/BerandaView.tsx.

- Greeting or neutral greeting when no user/profile feature exists, then short context copy.
- Wide 22 px dark-green hero with photo positioned right, strong left forest-green scrim, pale text, cream pill CTA, and small accessible slide controls. Preserve the approved home hero direction rather than adding a standard white hero.
- Quick actions: 1/2/4 responsive grid, left icon, action title, one short description. Show only available features.
- Featured/popular menu grid: 1/2/4 responsive, 4:3 food image, name, warm category chip, portions and estimated cost.
- A home page is a UI entry point, not a requirement for authentication. Use popularity only if the data supports it; otherwise label a curated list honestly.

### 6.2 Katalog Menu — /catalog

Reference: src/components/MenuCatalogView.tsx.

- Section heading and small count/description, where supported.
- Filter panel: search 6/12 columns, category 3/12, sorting 3/12 at sm when space permits; stack on mobile.
- The approved primary catalog is a **data table with expandable rows**, not a full image-card catalog. Use the warm card container, parchment header, muted row separators, and right-aligned numeric values.
- Columns: menu identity, category, likes if available, reference servings, recipe cost, cost per serving, actions. Do not invent a popularity field if absent.
- Expanded row: thumbnail/photo, description, portions and ingredient breakdown. Provide a dedicated recipe route only if required; it should preserve the same visual style.
- Add pagination if required by the feature contract. Use reset-filters empty state.

### 6.3 Recipe details (expanded catalog/result or dedicated route)

References: MenuCatalogView.tsx, MenuDetailCard.tsx.

- Preserve accordion-style recipe reveal with thumbnail, title, category, short reason, portion comparison and price.
- Expanded body separated with a warm horizontal divider, serving metrics, ingredient/quantity/price table and cooking steps only when real instructions exist.
- Use clear "Lihat bahan & harga" / "Tutup rincian bahan" actions; indicate expanded state with chevron.
- Real amounts use JetBrains Mono/tabular numerals. Show unknown data as unavailable, never fabricated.
- On narrow screens stack price/actions below title when necessary; no clipped food names or overlapping controls.

### 6.4 Meal Planner — suggested /planner

References: App.tsx, RecommendationForm.tsx, RecommendationResults.tsx.

- Page heading and compact context.
- Desktop left parameter card (4/12 columns), right live result region (8/12). On mobile the form comes first, then results.
- Budget: labeled IDR numeric entry with Rp prefix, formatted value and preset buttons (2 columns in narrow panel, 4 when space permits).
- People: minus / editable count / plus, visible bounds as approved by the API contract.
- Variations: segmented choice; source shows six grid columns. Supported values depend on the actual agreed algorithm/contract.
- Category multi-select chips with selection state and count when real counts available; accessible select-all action.
- Priority dropdown and green full-width pill CTA.
- Keep values on API errors. Submit loading state prevents duplicate requests and shows progress; don't simulate a completed response without actual results.

### 6.5 Results and budget adjustment (same planner page)

- Initial state: centered neutral card explaining the next action (source min-height 360 px).
- Success: four KPI values in a single parchment panel: Total Anggaran, Estimasi Biaya, Sisa Anggaran, Biaya / Orang. Two-column mobile, four where space allows.
- Show horizontal stacked allocation bar (14 px high) with colored segments and unallocated reserve, followed by a labeled clickable allocation legend (1/2 columns).
- Alternative switcher: wrapped compact option chips containing name/rank and cost; active chip green-tinted, others parchment. Choose another option without modifying the initial input.
- Show vertically stacked expandable recipe cards, not an unrelated full-screen recommendation dashboard. Provide expand/collapse all when useful plus Daftar Belanja CTA.
- Infeasible: warm amber-accented card, reason, minimum/estimated minimum budget only when supported, cheapest menu suggestion if known, and buttons to apply budget/people/variety adjustments. No false guarantee of optimality.
- Do not change a user's input silently. Apply suggestions explicitly, then regenerate with the accepted values.

### 6.6 Daftar Belanja — suggested /shopping-list

Reference: ShoppingListView.tsx.

- Header summary: selected plan, number of menus, people, unique ingredients and estimated total. Primary pill action Ekspor CSV plus optional reset checklist.
- Thin forest-green progress bar (10 px high) with actual checked count.
- Consolidated ingredient table: check, ingredient, total quantity, estimated cost, used in menus; keep numeric alignment and units.
- Checked item uses green checkbox, subtle parchment background and struck-through label. Implement with native checkbox or equivalent full keyboard behavior; do not copy a pointer-only clickable row.
- Warning banner for missing prices or incompatible units; do not silently aggregate incompatible records or show missing values as zero.
- Empty state CTA returns to planner when no selection exists.
- Export location (client or server) follows architecture and feature contract, not the visual PoC's implementation.

### 6.7 Separately approved UI screens and conditional PoC screens

Authentication UI, user dashboard UI and admin dashboard UI are separately approved presentation tasks. Reuse the shared theme and primitives; do not imply real authentication, authorization or backend data until integrated. The archive also contains HistoryView and DataAdminViews (management menus/ingredients, favorites, statistics, profile); history, favorites, profile and statistics remain conditional on explicit feature approval.

- History: compact two-column list/cards with date and summary; stack on mobile.
- Favorites: reuse featured food cards and empty state.
- Admin: existing parchment tables and labeled forms; statistics reuse warm KPI panels and data colors.
- Profile: compact form within max-w-2xl.
- Login/register UI: use labeled form fields, password controls where required, validation and loading/error states; no real login or authorization is introduced by UI-only implementation.

## 7. Shared components and UI states

Use shadcn/ui with Base UI/base-maia for shared primitives under components/ui/. The chosen current inventory includes badge, button, card, checkbox, empty, field, input-group, input, label, pagination, progress, radio-group, select, separator, skeleton, sonner, spinner, table, tabs, textarea. Add other registry components only when needed. Custom layout and feature compositions retain PascalCase. Check existing source before adding any duplicate.

| Component | Visual contract |
| --- | --- |
| AppLayout / Header / Sidebar / BookCover / Footer | Shared cookbook shell and animation specified above |
| PageHeader | Plus Jakarta Sans title; short muted subtitle |
| Button | Forest green primary pill; cream/white secondary with warm border; text/ghost tertiary; red only for destructive actions |
| Input / Select | White surface, warm border, rounded-xl, visible label + accessible error |
| BudgetPreset / FilterChip | Compact 8–12 px radius; selected green-tinted background and border |
| NumberStepper | 40 px visual controls; disabled at true bounds; at least 44 px touch hit area |
| Card / Panel | Parchment surface, 16 px radius, subtle warm shadow |
| MenuCard / RecipeAccordion | 4:3 or compact thumbnail, name, metadata and estimate, chevron and expandable content |
| DataTable | Parchment header, thin dividers, right-aligned prices, local overflow |
| AllocationBar / BudgetSummary | Exact amounts and percentages, data colors synchronized with menu cards |
| Progress / Checkbox | Forest green fill, parchment reserve, meaningful accessible state |
| Alert / EmptyState / Skeleton | Feedback palette, action to recover where possible, no fake data |
| Drawer / Dialog | Opaque parchment, warm frame, accessible close/focus behavior |

Common visual states:
- Default: readable labels and visible affordances.
- Hover: subtle warm background or darker green primary, no large animation.
- Focus-visible: 2 px brand-700 ring and 2 px parchment offset on interactive elements; ensure contrast on dark sidebar (use light ring there when necessary).
- Active/selected: show border/fill plus text/icon, aria-current or aria-pressed as appropriate.
- Disabled: truly disabled or aria-disabled when applicable, with clear reason where necessary.
- Loading: warm skeleton matching final layout; aria-busy, concise live announcements for results.
- Error: contextual message, preserve user input, retry only when useful.
- Empty: explain absence and provide next useful action.
- Infeasible: warning, not an API/network error.

## 8. Icons, imagery and language

- Use Lucide React (the PoC uses lucide-react) and configure components.json iconLibrary to lucide for future registry additions. Inspect existing generated imports; do not install alternative icon sets just for one component.
- Use 16–20 px outline icons for ordinary actions, 18 px sidebar icons, 1.75–2 stroke where specified. Reserve the PoC's decorative leaf, botanical art, leather stitching and binder rings for the shell and home visual treatment.
- Approved food-image references are in the archive's src/assets/images directory, e.g. hero_woku_dark_1798810148561.jpg, hero_indonesian_spread_1798652261541.jpg, dish_ayam_kecap_1798810150400.jpg, dish_ayam_mentega_1798810148495.jpg, and the supplied chicken/noodle images.
- Reuse the supplied assets when suitable and authorized. Load via Vite static imports or deliberate public asset paths, not hard-coded /src development URLs. Optimize large images and verify production build URLs.
- Use correct food photography where available. If a representative fallback is not the exact recipe, label it as illustration or use a neutral icon placeholder; do not write misleading alt text. Use decorative images with empty alt only when equivalent information is available nearby.
- Use natural editorial food shots with warm, appetizing tones; keep the dark hero scrim readable on all slides.
- Use shared formatCurrency and formatNumber utilities in client/src/utils/ (Intl.NumberFormat with id-ID) for Rupiah and agreed precision. Format quantity and percentage consistently, use real unit labels, and label costs as estimasi. Never use formatting as the source of calculation.

## 9. Tailwind CSS 4 and shadcn implementation reference

The complete current styling belongs in client/src/index.css; do not replace it with the old PoC stylesheet or a registry starter. Use the existing custom @theme for brand, parchment, leather, surface, hero, feedback, allocation colors, typography, radius and shadow tokens. Shadcn semantic variables belong in :root and map to Tailwind via @theme inline. Preserve all recipe-book textures and animation selectors.

| Shadcn variable | Value |
| --- | --- |
| background / foreground | #F6F1E6 / #223020 |
| card / card-foreground | #FDFBF6 / #223020 |
| popover / popover-foreground | #FDFBF6 / #223020 |
| primary / primary-foreground | #2C4E27 / #FDFBF6 |
| secondary / secondary-foreground | #F3EDE0 / #2C4E27 |
| muted / muted-foreground | #F7F2E7 / #615A4D |
| accent / accent-foreground | #EDF4E7 / #1F3A1C |
| destructive / destructive-foreground | #982F22 / #FFFFFF |
| border / input / ring | #E6DECE / #DDD2BE / #2C4E27 |
| chart-1 through chart-5 | First five allocation colors in section 2.4 |
| sidebar / sidebar-foreground | #FAF6EC / #3A3026 |
| sidebar-primary / sidebar-primary-foreground | #2C4E27 / #FDFBF6 |
| sidebar-accent / sidebar-accent-foreground | #EDE4D1 / #3A3026 |
| sidebar-border / sidebar-ring | #D5C7AD / #2C4E27 |
| radius | 0.75rem (shadcn relative radius scale) |

The shadcn sidebar tokens support generic primitives; the actual Mealytics sidebar uses its existing custom leather and parchment classes. The custom radius-panel (16px), radius-hero (22px) and radius-control (12px) remain independent of shadcn's radius scale.

Use bg-background/text-foreground, bg-card/text-card-foreground, bg-muted/text-muted-foreground, bg-primary/text-primary-foreground, border-border and ring-ring. The old text-muted utility is not a description color: muted is a background token. Keep custom utilities such as bg-canvas, bg-surface, text-heading, hover:bg-primary-hover, border-card-border and font-display where appropriate. Do not duplicate --color-foreground, --color-muted, --color-primary or --color-primary-foreground in custom @theme; those map from the semantic values. Example mapping:

```css
@theme inline {
  --font-heading: var(--font-display);
  --color-primary: var(--primary);
  --color-primary-foreground: var(--primary-foreground);
  --color-muted: var(--muted);
  --color-muted-foreground: var(--muted-foreground);
}
```

Keep @import "tailwindcss", @import "tw-animate-css", and @import "shadcn/tailwind.css" in the configured CSS. Fonts load through client/index.html (or approved local font files); do not reintroduce Figtree or its font-sans override. Keep light theme and remove the default neutral dark palette. Preserve the generated @custom-variant dark where needed by existing utility classes, without adding a dark mode feature.

Example of composition with the existing shared UI:

```tsx
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

<Card className="rounded-panel border-card-border bg-card shadow-panel">
  <CardHeader>
    <CardTitle className="font-display text-base font-bold text-heading">
      Parameter Rencana Menu
    </CardTitle>
  </CardHeader>
  <CardContent>
    <Button className="w-full">Cari Rekomendasi Menu</Button>
  </CardContent>
</Card>
```

Default Button uses forest green, full pill, bold 14px text, 44px height, darker green hover; outline uses white and warm border, secondary uses parchment, ghost uses selected green surface on hover and destructive uses solid red with white text. Other generated components inherit semantic colors but may need individual spacing/radius/accessibility adjustments to meet this document. Avoid blindly replacing customized component files when adding another registry item.

## 10. Accessibility and implementation acceptance

- Aim for WCAG AA text contrast: 4.5:1 normal text, 3:1 large text; interactive boundaries and focus indicator should be distinguishable. Check actual pairings (including text over photos) and adjust only if needed, retaining the warm palette. Some decorative/light secondary tones in the PoC are not appropriate for essential text.
- Keep 44 × 44 px effective touch target for primary controls and icon actions; increase the interactive target around source 32–40 px visuals without changing the design unnecessarily.
- Use accessible landmarks, form labels, native controls, semantic tables, named icon buttons, aria-current navigation, meaningful alt text, and screen-reader descriptions for progress and allocation.
- Support keyboard and Escape for the drawer/accordions, modal focus containment and return when relevant.
- Respect prefers-reduced-motion, no automatic hero slides unless an accessible pause mechanism is approved.
- Ensure mobile content and tables remain readable. Use responsive wraps for titles, options and actions, including long Indonesian dish names and large currency amounts.
- Compare core pages against the approved PoC at representative widths before merging. Test normal, loading, empty, inactive/selected, low-budget/infeasible, error, expanded/collapsed and checked states.
- Preserve existing PERN architecture: the PoC is a visual reference, not authorization to move recommendation algorithms or database queries into React. Replace direct Supabase/browser CSV data paths with agreed Axios + Express + Prisma integration. Reuse supplied UI/assets only as appropriate.
- A design system foundation issue is done when this document, centralized theme, shared shell, component inventory, global hooks/utilities and AGENTS.md references are aligned, temporary showcases are removed, and the client build and responsive interaction checks are completed. Individual features remain separately implemented and tested.

## 11. Source traceability

| Approved PoC file | Design information |
| --- | --- |
| src/index.css | Original palette, four font tokens, base styles, leather/parchment/brush/canvas textures |
| index.html | Font imports, document colors, selection style |
| src/App.tsx | App shell, content width/padding, 4/8 planner layout, footer, loading/error |
| src/components/Sidebar.tsx | Cookbook shell, brand, navigation, desktop/mobile dimensions |
| src/components/BerandaView.tsx | Home greeting, hero, quick actions, featured menu cards |
| src/components/MenuCatalogView.tsx | Search/filter, expandable catalog table |
| src/components/MenuDetailCard.tsx | Expandable recipe result card, thumbnails, details |
| src/components/RecommendationForm.tsx | Inputs, presets, steppers, variations and preference controls |
| src/components/RecommendationResults.tsx | Summary KPIs, allocation, ranked options and infeasible state |
| src/components/ShoppingListView.tsx | Shopping summary, checklist, progress and CSV action |
| src/components/HistoryView.tsx, DataAdminViews.tsx | Optional additional-screen visual references only |
| src/lib/menuVisuals.ts | Allocation palette and food image mapping |

Source inspection was used to extract the initial visual design; later UI Foundation decisions supersede the original shell and CSS reference as documented above. The supplied implementation snippets and reported progress informed this update; the live repository/build and pixel-level fidelity have not been independently verified.
