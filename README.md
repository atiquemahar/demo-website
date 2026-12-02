# Royal Palace Sukkur — Independent Website Design Concept

This repository contains a six-page, static Astro website concept prepared independently for presentation to The Royal Palace Sukkur. It is not commissioned, approved, or operated by the venue. Business information is intentionally left unconfigured unless it has been verified.

The concept includes Home, About, Halls & Venues, Gallery, Packages, Contact, and a branded 404 page. The enquiry form is a browser-only demonstration. It does not submit, transmit, or store entries. Visitors are told not to enter real personal information.

## Technology

- Astro 7 with TypeScript strict mode
- Tailwind CSS 4 through the existing Vite plugin
- Static output; no server adapter, backend, database, paid API, or form service
- Astro image optimization for local images in `src/assets/images/`
- Node.js 22.23.4, pinned in `.nvmrc`

## Local setup

Install Node.js 22.23.4 or a compatible later version, then install the locked dependencies:

```sh
npm ci
```

Start the local development server:

```sh
npm run dev
```

Build and preview the static production output:

```sh
npm run build
npm run preview
```

The production site is written to `dist/`.

## Project structure

```text
.
├── public/
│   ├── favicon.ico
│   └── favicon.svg
├── src/
│   ├── assets/images/       # Local source photos optimized by Astro
│   ├── components/          # Shared page, gallery, hall, and package components
│   ├── config/venue.ts      # Central venue-specific content and contact data
│   ├── layouts/             # Shared document layout and site metadata
│   ├── pages/               # Six pages and the 404 page
│   ├── styles/global.css    # Shared colors, typography, layout, and responsive rules
│   └── types/venue.ts        # Strict TypeScript venue content types
├── .nvmrc                   # Node.js version for local/hosted builds
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Customizing venue information

Edit `src/config/venue.ts`. This is the single source for the venue identity, description, contact information, halls, facilities, gallery, packages, and social links. Pages and shared components read from that configuration.

Only enter information confirmed by venue management. Optional phone, email, WhatsApp, address, and map fields are blank by default. The Contact page hides their actions when values are not configured. Hall, facility, and package collections are empty until details are confirmed; the site displays a clear pending message instead of invented offers or capacities.

Keep the independent-concept notice in `identity.independentDemoNotice` while presenting this unauthorized concept. Do not imply venue ownership, commission, approval, or endorsement.

## Replacing and crediting images

1. Add replacement image files to `src/assets/images/` and import them in `src/config/venue.ts`. Use `public/` for non-processed static files such as favicons.
2. Update the relevant `GalleryItem` with meaningful `alt`, `caption`, and `category` values.
3. Set `illustrative` accurately. Keep stock imagery clearly labeled as illustrative and never suggest it depicts the venue.
4. Preserve the creator, source, and license information in `sourceCredit`, `sourceUrl`, and `license`. Keep a direct source link for licensed stock images.
5. Use venue photographs only after management has supplied or approved them and their use has been confirmed. This repository does not independently verify image rights or licensing.

Components use Astro's image pipeline to generate responsive WebP assets. Keep the original image source in `src/assets/images/`; avoid remote image URLs and hotlinked photos.

## Preparing an authorized client website

Before production, confirm the venue's preferred identity, contact channels, address and map, hall/facility details, package content, social links, photography, and image-use permissions with management. Update the central configuration and review every page, caption, attribution, and SEO description against those confirmed details. Connect a real enquiry channel only through a separately approved implementation; the current form is intentionally disconnected.

This project sets `noindex, nofollow` on every page and does not define a canonical domain or fabricated LocalBusiness structured data. Keep that setting for this demonstration. Only after the venue authorizes an official launch should the project owner review the robots directive, configure a verified canonical domain and indexing settings, and publish the approved site.

## Cloudflare Pages deployment preparation

This project builds as a static Astro site, so it needs no Cloudflare adapter, Pages Function, Wrangler package, or server configuration. For a Git-connected Cloudflare Pages project, use:

| Setting | Value |
| --- | --- |
| Framework preset | Astro |
| Root directory | Repository root (default; no monorepo subdirectory) |
| Production branch | `main` (or the branch selected for the project) |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node.js version | `22.23.4` from `.nvmrc` |

Connect the approved GitHub repository in the Cloudflare dashboard, select the build settings above, and deploy only after review and authorization. Cloudflare Pages can build Astro projects with `npm run build` and `dist`; its build image supports a project-pinned Node.js version via `.nvmrc` or `NODE_VERSION` ([build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/), [build image](https://developers.cloudflare.com/pages/configuration/build-image/)).

No deployment has been performed from this repository.
