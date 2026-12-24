# Giro Figliomeni

[Portfolio](https://girofigliomeni.com/) for my software development and cybersecurity work.

The site uses React, TypeScript, Tailwind CSS and Framer Motion. Vite builds static assets for Cloudflare. Fonts and illustrations are served locally.

## Development

Use Node.js 24 and run `npm ci`, then `npm run dev`.

- `npm run lint` checks the source with Oxlint.
- `npm run build` runs strict TypeScript checks and builds the site in `dist`.
- `npm run preview` serves the production build.

## Content

Edit `src/data.ts` to change the projects and skill descriptions. Each project contains selectable skills and examples of how they were used. Project illustrations in `src/Artwork.tsx` are illustrative examples, including the sample payment activity chart.
