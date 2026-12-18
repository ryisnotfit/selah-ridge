# Selah Ridge Residential Care Home

Website for a small residential care home in Denton, Texas. Rebuilt from Squarespace as a fast static site served by a Cloudflare Worker.

**Live preview:** https://selah-ridge.ryanscott32.workers.dev

## Highlights
* Warm, home focused design using the client's own photos and original wording
* Photo gallery with a keyboard friendly lightbox
* Contact form handled by the Worker with spam protection
* Every original URL kept, structured data for the business

## Stack
Plain HTML, CSS and JavaScript built by `build.mjs` from `src/pages`. Cloudflare Worker (`worker/index.js`) serves assets, handles redirects and the contact form.

```
node build.mjs
npx wrangler dev
```

Designed and built by [Claratech](https://claratechlv.com/).
