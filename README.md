# R/T Automotive & Transmission

The website for R/T Automotive & Transmission, 349 Main St, Wadsworth, Ohio: https://www.rtwadsworth.com

Vite, React and TypeScript, prerendered to plain HTML. Pushing `main` publishes to Netlify through GitHub Actions.

```
npm install
npm run dev               # http://localhost:5247
npm run build             # writes dist/, sitemap.xml and robots.txt
node scripts/serve.mjs    # serves dist/ the way Netlify does, on http://localhost:5248
```

- All content is in `src/data/site.ts`. Titles and search data are in `src/lib/seo.ts`.
- The 3D gearset is in `src/gear`. After changing it, run `node scripts/stills.mjs` to retake its still pictures.
- The request form posts to Netlify Forms as `service-request`. Keep its name and field names: the notifications and the ALM Hub use them.
- The Google rating comes from `netlify/functions/reviews.mts`, which needs `GOOGLE_PLACES_API_KEY`.
- Photos are the shop's own. Please don't add stock photos.
- See `DESIGN.md` for the thinking behind the look.
