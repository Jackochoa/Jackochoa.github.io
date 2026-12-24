# CLAUDE.md

Guidance for Claude Code when working in this repository.

## Commands

```bash
npm run dev                                 # dev server
npm run verify                              # typecheck, lint, tests, build (same gate as CI)
npx vitest run lib/content.test.ts          # one test file
npx vitest run -t "maps equivalent"         # one test by name
npm run images                              # convert new PNG/JPEG in public/images to WebP (deletes the originals)
```

The site is a static export (`out/`). A push to `main` deploys to GitHub Pages; other branches get Vercel previews.

## Architecture

- **Two locales, two route trees.** Spanish is the default at `/` (`app/(es)`), English lives under `/en/` (`app/(en)/en`). Route files are thin: each renders a page component from `components/` with a `locale` prop. `app/(legacy)` keeps old URLs alive; do not delete those routes. Path mapping is in `getLocalizedPath` and `getEnglishPathFromSpanish`.
- **All copy and case studies live in `lib/content.ts`.** Both locales must say the same thing. That module reaches client components, so it cannot import runtime dependencies; the Zod schema stays in `content.schema.ts`, loaded only by tests. A compile-time check fails if the type and the schema drift.
- **`project.frame` picks how the captures are composed** (`components/project-frame.tsx`): a fan of windows, a computer with a phone, terminal, phone, and so on. It uses the first one or two `media` entries, so order them accordingly in both locales.
- **Project order is relevance order.** The home shows the first five; `/proyectos/` and `/en/work/` show all.
- **Icons come from a sprite** (`app/icons.svg/route.ts`). Never import `simple-icons` in a client component: it adds megabytes to the bundle.
- **Helix** (`components/tech-helix.tsx`): fixed background on every page, driven by scroll, positioned by writing SVG attributes from one animation loop. Its bases become the tools of whatever is on screen (`stacks` prop of `PageShell`); only the icons change, never the strand. It must cover the viewport at both ends of the scroll.
- **Chapter stage** (`components/chapter-stage.tsx`): sticky section on the home; native scroll swaps the panels. It publishes the step on screen on `<html data-chapter data-chapter-label>`; the header and the helix read it through `lib/use-chapter.ts`.
- **Palettes** (`app/globals.css`): one per project, skills panel, and process. `data-chapter` applies them on the home and `data-tint` on `<main>` on case pages. A new project needs one; `content.test.ts` checks that it exists and passes AA.

## Design rules

- Keep the helix constant and scroll-driven. No hover or click interactions on it, and never intercept wheel or touch.
- Paper and ink until a project is on screen; then the whole page takes its palette. Only the page background and the header fade; never animate the palette variables on `:root`, which restyles every element on every frame.
- Every stack entry has an icon. Tools without an official logo use the closest official one (Axum uses Tokio's).
- Styling is hand-written CSS with tokens in `app/globals.css`. Headings use `--font-display`, everything else `--font-sans`.
- The stage pin has `overflow: hidden`, so content that does not fit is unreachable. After changing a panel, check 360x640, 390x844, 1280x640, and 1440x900.
- No eyebrow labels above headings, decorative arrows or glyphs, or section numbers.
- Copy states what a product does. Avoid slogans, and do not add claims or metrics that are not already evidenced.

## Publishing captures

Follow `docs/content-governance.md`. Before adding a screenshot, zoom in and mask client names, people, hostnames, and container names. Client projects use generic titles; `content.test.ts` rejects known client names. `public/images` is served verbatim.
