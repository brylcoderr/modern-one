# Astro Portfolio

Professional personal portfolio built with Astro, Tailwind CSS and React components. This repository contains a fast, accessible, and easily-deployable portfolio starter you can customize to showcase projects, skills and contact information.

## Overview

- **Framework:** Astro
- **Styling:** Tailwind CSS
- **UI:** Astro components + React components for interactive parts
- **Language:** TypeScript
- **Extras:** Firebase utilities for optional features (see `src/firebase.ts`)

## Features

- Clean, responsive portfolio layout
- Reusable components in `src/components/` and `src/layouts/`
- Interactive React components (see `src/pages/React/`)
- Ready for static export or SSR-capable hosting

## Tech Stack

- Astro
- Tailwind CSS
- React (for small interactive widgets)
- TypeScript

## Project Structure (high level)

- [src/pages/index.astro](src/pages/index.astro) — Home page and main entry
- [src/components/](src/components/) — Page sections and UI components (e.g., `home.astro`, `nav.astro`, `projects.astro`, `contact.astro`)
- [src/layouts/Layout.astro](src/layouts/Layout.astro) — Site layout wrapper
- [src/pages/React/](src/pages/React/) — React components like `LikeButton.tsx`, `LetterGlitch.tsx`, `SkillsList.tsx`
- [src/firebase.ts](src/firebase.ts) — Firebase helper (optional)
- [public/](public/) — Static assets (images, svgs)
- `astro.config.mjs`, `tailwind.config.mjs`, `tsconfig.json`, `package.json` — build and tooling config

## Local Development

Prerequisites: Node.js (>=16), pnpm is recommended (this repo includes `pnpm-lock.yaml`).

Install dependencies:

```bash
pnpm install
```

Run the dev server:

```bash
pnpm dev
```

Build for production:

```bash
pnpm build
```

Preview the production build locally:

```bash
pnpm preview
```

## Deployment

This site can be deployed to Vercel, Netlify, or any static host that supports Astro builds. Typical steps:

- Connect the repository to Vercel/Netlify
- Set the build command to `pnpm build` and the publish directory to `dist`

If you use Firebase services or other environment-dependent features, set environment variables in your hosting provider.

## Customization

- Replace placeholder content (name, bio, projects) in `src/pages/index.astro` and components under `src/components/`.
- Add or remove components from `src/layouts/Layout.astro` to change site sections.
- Update Tailwind configuration in `tailwind.config.mjs` to adjust design tokens.

## Contributing

This is intended as a personal portfolio template. Contributions are welcome — open an issue or submit a pull request with improvements.

## License

This repository is provided without an explicit license. Add a `LICENSE` file if you wish to make reuse terms explicit.

---

If you'd like, I can:

- Replace placeholders (name, bio) with your details
- Add deployment instructions for a specific host (Vercel, Netlify)
- Generate a short demo README blurb for social links

Replace this README content as needed to personalize the portfolio.

