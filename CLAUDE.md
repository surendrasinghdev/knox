# Knox Home Remodeling site

Next.js (static export) + Tailwind CSS + TypeScript. Always use the latest stable releases.

- `npm run dev` for local work. `npm run build` writes `out/`, which is published to the `gh-pages` branch (with a `.nojekyll` file). Live at https://surendrasinghdev.github.io/knox/
- Text, reviews and contact details live in `lib/data.ts`; photos in `public/img`. Use only the client's own photos and facts.

## Design preferences from the owner
- Text and icons on orange are always white. Use `fire` (#c45500) as the fill; `org` (#f7941e, the logo orange) is for lines and marks only, since white on it is unreadable.
- Selects never use the browser arrow: use `Field select`, which keeps space to the right of the chevron.
- Form fields, contact details and social links carry icons. Social links are icons, not text lists.
- Header always has a quote button next to the phone number, and a sticky estimate button stays on screen.
- Footer ends with "Developed by Surendra" on the right, with no gap below it.
