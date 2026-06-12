
# updot

A small Next.js app (TypeScript + app router) with reusable components and a carousel.

## Prerequisites

- Node 18 or newer
- pnpm (preferred package manager)

Install pnpm if you don't have it:

```bash
npm i -g pnpm
```

## Setup

1. Install dependencies

```bash
pnpm install
```

2. Run development server

```bash
pnpm dev
```

3. Build for production

```bash
pnpm build
pnpm start
```

## Repository Structure

- `app/` — Next.js app router files: layouts and pages.
- `components/` — Reusable UI components grouped by feature (e.g., `btn`, `HeroBanner`, `Carousel`).
- `public/` — Static assets (fonts, images). See `public/schein_sans`.
- `styles` / `globals.css` — Global CSS is in `app/globals.css`.
- `next.config.ts`, `tsconfig.json`, `package.json` — project config.

Key files and folders:

- `app/layout.tsx` — Root layout for the app.
- `app/page.tsx` — Main page entry.
- `components/btn/CtaButton.tsx` — Primary CTA button component.
- `components/btn/Carousel` — Carousel components and data.
- `components/HeroBanner` — Hero banner and related hook `useHeroBanner.ts`.

## Architecture Notes

- Framework: Next.js with the `app/` router (hybrid server/client components). Use server components by default and opt into client components when using hooks or browser-only APIs.
- TypeScript: project is typed; keep new components typed and export small, focused props.
- Styling: global styles live in `app/globals.css`. Prefer component-level CSS Modules or inline styles for isolated styles if added.
- Components: group related components in feature folders under `components/`. Keep small presentational components separate from container logic. Hooks (like `useHeroBanner.ts`) should live with the feature folder.
- Assets: put static fonts and images in `public/` and reference them via absolute paths (`/fonts/...`, `/images/...`).
- Carousel: the existing carousel lives under `components/btn/Carousel` and includes items and a `HeadphoneCarousal` component. Follow that pattern for other carousels.

## Development Tips

- Linting / formatting: add ESLint / Prettier if not present. Use the project's config files (`eslint.config.mjs`) as the baseline.
- New pages: add files under `app/` (async server components by default). For client-only behavior add `'use client'` at the top of the file.
- Environment: if you add env vars, add a `.env.local` and document keys here.

## Deployment

- Recommended: Vercel (first-class Next.js support). Build command: `pnpm build`. Output is the Next.js production build.

## Next Steps

- Add basic lint and format scripts if desired.
- Add tests (Jest/Playwright) and CI configuration.

---

If you want, I can also add `scripts` to `package.json` (lint, format, preview) or set up a basic GitHub Actions workflow for CI.
