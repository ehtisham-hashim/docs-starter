# Fumadocs React Router Starter

A pre-configured **Fumadocs UI + React Router v7** starter designed for building multi-course notes portals and documentation sites (modeled on [bs-notes](https://github.com/ehtisham-hashim/bs-notes))—without Next.js.

## What's Included

- **Spacious Layout + Block TOC**: Built-in sidebar subject dropdown on desktop and mobile, integrated search trigger, floating content panel, and animated block-style **On this page** TOC (`app/routes/docs.tsx`).
- **Centralized Subject Color Schemes**: Define light/dark accent colors per subject in `SECTION_COLOR_SCHEMES` (`app/lib/themes.ts`) without editing CSS.
- **2 Ready-to-Copy Sample Courses + Starter Guide**: `Theory of Automata`, `Linear Algebra`, and `Starter Guide` under `content/docs/`.
- **Centralized Landing Config**: Edit `app/lib/shared.ts` (`appName`, `defaultDocsRoute`, `gitConfig`, `siteConfig`) to update branding, hero copy, and home cards.
- **Pre-registered MDX Components**: `Callout`, `Tabs`, `Steps`, `Accordions`, `Files`, `TypeTable`, `DocsCategory`, and `WeekOverview` (`app/components/mdx.tsx`).
- **Search, RSS, OG Images & LLMs Exports**: `/api/search`, `/rss.xml`, `/og/docs/*`, and `/llms*.txt` ready out of the box.

## Development

```bash
pnpm install
pnpm dev
```

Open `http://localhost:5173`.

## Scripts

```bash
pnpm types:check   # React Router typegen + TypeScript check
pnpm lint         # Biome check
pnpm format       # Biome format
pnpm build        # Static prerendered production build
```
