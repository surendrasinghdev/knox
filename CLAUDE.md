# Knox Home Remodeling site

Next.js (static export) + Tailwind CSS + TypeScript. Always use the latest stable releases.

- `npm run dev` for local work. `npm run build` writes `out/`, which is published to the `gh-pages` branch (with a `.nojekyll` file). Live at https://surendrasinghdev.github.io/knox/
- Pages: home, services (+ one per service), work, about, reviews, blog (+ one per post), contact. Text, services, before/after pairs, posts and contact details live in `lib/data.ts`; full reviews in `lib/reviews.json`; gallery captions in `lib/photos.json`; photos in `public/img`. Use only the client's own photos and facts.

## Design preferences from the owner
- The only orange is the logo orange, `org` (#f7941e), for buttons, backgrounds, icons and lines. Text and icons on it are always white; the owner chose this over a darker shade. Keep that text bold and large, since contrast is low. Never set small orange text on white.
- Selects never use the browser arrow: use `Field select`, which keeps space to the right of the chevron.
- Form fields, contact details and social links carry icons. Social links are icons, not text lists.
- Services opens a mega menu on desktop: simple, good looking, never a plain dropdown list.
- Links to other sites (social icons, maps, review sites) open in a new tab.
- Header always has a quote button next to the phone number, and a sticky estimate button stays on screen.
- Footer ends with "Developed by Surendra" on the right, with no gap below it.
