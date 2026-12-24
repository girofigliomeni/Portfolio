# Giro Figliomeni

[Personal engineering hub](https://girofigliomeni.com/) with technical field notes, hands-on software demos and a map of my home lab.

The site uses React, TypeScript, Tailwind CSS and Framer Motion. Vite builds static assets for Cloudflare. Fonts and illustrations are served locally.

## Development

Use Node.js 24 and run `npm ci`, then `npm run dev`.

- `npm run lint` checks the source with Oxlint.
- `npm run build` runs strict TypeScript checks and builds the site in `dist`.
- `npm run preview` serves the production build.

## Content

Edit `src/data.ts` to change the projects and skill descriptions. Each project contains selectable skills and examples of how they were used. The About timeline is defined in `src/App.tsx`.

## Interactive examples

- Select hardware on the cover to explore an illustrated home lab. The network project replays two recorded checks against different management interfaces.
- The What Breaks demo models a single import path from this portfolio. Removing a file only changes the illustration.
- Payment Risk Lab uses synthetic attempts within one five-minute window and demonstrates the velocity rule in isolation.

The examples run locally in the browser. They do not connect to lab devices, change files or process payments.

## Publishing notes

Add a trusted MDX file to `src/notes/` using the metadata in `imports.mdx` as a template. The filename becomes the shareable slug, for example `#notes/imports`. The index and topic filters populate at build time. The Now page is maintained in `src/Hub.tsx`.

## Lab archive

The Cloudflare Worker serves the static build and a read-only `GET /api/lab` endpoint. By default, the endpoint and offline preview use the recorded checks in `src/checks.ts`. The archive contains historical results only.

To manage the public records separately, bind a Cloudflare D1 database as `LAB_DB` in the Worker configuration and apply `migrations/0001_lab.sql` to that database. Only rows explicitly marked published are returned. Keep private device information and credentials out of this archive. No device polling or inbound lab connectivity is required.
