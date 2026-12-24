# Giro Figliomeni

[Portfolio](https://girofigliomeni.com/) for my software development and cybersecurity work.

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
