# Knox Home Remodeling: website redesign

Next.js + Tailwind CSS, exported as a static site.

```bash
npm install
npm run dev
```

`npm run build` writes the site to `out/`; that folder is published on the `gh-pages` branch. The preview is served from `/knox`. For the real domain, build with `NEXT_PUBLIC_BASE_PATH=""` and remove `robots` in `app/layout.tsx`.
