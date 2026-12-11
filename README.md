# Fumadocs React Router Starter

A pre-configured **Fumadocs UI + React Router v7** starter designed for building multi-course notes portals and documentation sites (modeled on [bs-notes](https://github.com/ehtisham-hashim/bs-notes))—without Next.js.

## What's Included

- **Navbar Course Tabs + Mobile Drawer Switcher**: Root folders (`"root": true`) render as horizontal tabs on desktop and a clean dropdown switcher in the mobile drawer (`app/routes/docs.tsx`).
- **Solar Theme & Per-Course Accents**: Floating article surface (`solar.css`), 3-way theme toggle (`light | dark | system`), and per-course primary colors via `data-section` in `app/app.css`.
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
