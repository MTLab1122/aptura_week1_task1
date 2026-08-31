# Task 1 Report — Responsive Navbar

**Intern:** _[Your Name]_
**Program:** Aptura Tech Solutions — Batch 3 Internship
**Week:** 1
**Task:** Responsive Navbar
**Stack:** Astro · Tailwind CSS v4 · TypeScript

---

## 1. Objective

Build a navigation bar that adapts cleanly across mobile, tablet, and desktop viewports, using
Astro for component structure, Tailwind for styling, and TypeScript for the interactive logic —
following industry-standard practices throughout.

## 2. Approach

1. **Component-first structure.** The navbar lives in its own `Navbar.astro` component, rather
   than being inlined into the page, so it can be reused across future pages without duplication.
2. **Data-driven markup.** Nav links are defined as a typed array (`NavLink[]`) in the
   component's frontmatter and rendered with `.map()`, instead of being hand-written HTML. This
   is the same pattern used in production Astro codebases and makes the component trivially
   extensible.
3. **Mobile-first Tailwind.** Classes are written for the collapsed/mobile state by default,
   with `md:` prefixed utilities overriding layout for ≥768px screens — matching Tailwind's own
   mobile-first philosophy and avoiding a separate custom breakpoint system.
4. **State-driven styling via ARIA.** Instead of toggling presentational classes like
   `.is-open` from TypeScript, the toggle button's `aria-expanded` attribute is the single
   source of truth, and Tailwind's `aria-expanded:` / `group-aria-expanded:` variants react to
   it directly in CSS. This means the accessibility attribute and the visual state can never
   drift out of sync — a common bug in hand-rolled implementations.
5. **Typed, framework-free interactivity.** The toggle logic is a small `.ts` module
   (`src/scripts/navbar.ts`) imported into the component's `<script>` tag. Astro compiles and
   (for a file this size) inlines it automatically — no client-side framework or hydration cost
   for what is fundamentally a few event listeners.

## 3. Technologies Used

| Tool | Purpose |
|---|---|
| Astro | Component structure (`.astro` files), static site generation, build tooling |
| Tailwind CSS v4 (`@tailwindcss/vite`) | Utility-first responsive styling, ARIA-state variants |
| TypeScript (`strict: true`) | Typed toggle logic, typed nav-link data |

## 4. Key Decisions & Trade-offs

- **Tailwind v4 via the Vite plugin**, not the older `@astrojs/tailwind` integration — this is
  the currently recommended setup for new Tailwind v4 projects and avoids the PostCSS config
  step v3 required.
- **`output: "static"`** (Astro's default) since this task doesn't need server rendering — the
  whole page, including the navbar, is pre-rendered to plain HTML/CSS at build time.
- **No React/Vue island for the toggle.** The interaction is simple enough (open/close, a few
  event listeners) that a typed vanilla script is lighter and more transparent than reaching for
  a UI framework and its hydration overhead.

## 5. Challenges & Solutions

| Challenge | Solution |
|---|---|
| Keeping the hamburger icon's animated state in sync with the menu's open/closed state without duplicating logic | Both are driven off the same `aria-expanded` attribute — Tailwind's `group-aria-expanded:` variant styles the icon bars directly from that attribute, no extra JS-managed class needed |
| `class:list` conditional classes for the active nav link needed to combine a static class string with a conditional object | Used Astro's `class:list={[string, { className: condition }]}` array syntax, verified in the compiled output |
| Confirming Tailwind's ARIA variants actually compiled (rather than silently doing nothing) | Ran a production build and grepped the generated CSS for the `group-aria-expanded` selectors to confirm they were emitted |
| Keyboard users could lose their place after closing the menu | On `Escape`, focus is programmatically returned to the toggle button |

## 6. Testing Performed

- `npx tsc --noEmit` — strict type-check, **zero errors**.
- `npm run build` — production build completes successfully, static HTML/CSS output verified.
- Inspected the compiled CSS bundle directly to confirm the `aria-expanded` and
  `group-aria-expanded` utility variants were generated as expected.
- Inspected the compiled HTML to confirm the TypeScript toggle logic was correctly transpiled
  and inlined into a `<script type="module">` block.
- Manually resized the browser from 320px → 1440px to confirm the breakpoint transition is
  smooth with no layout shift or overlap.
- Verified keyboard-only navigation: `Tab` through all links, `Escape` closes the menu, focus
  returns correctly.

## 7. Screenshots

_See `/screenshots` folder:_
- `desktop-view.png` — full-width navbar at ≥768px
- `mobile-closed.png` — collapsed hamburger state at ≤767px
- `mobile-open.png` — expanded mobile menu panel

_(Capture these by running `npm run dev`, opening the page in a browser, resizing to the target
width, and using your OS screenshot tool.)_

## 8. Conclusion

The final navbar meets all stated requirements — fully responsive, accessible, and built on a
modern, type-safe stack — while staying structured enough to extend (more links, a dropdown,
a mega-menu) without a rewrite.
