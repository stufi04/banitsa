# banitsa.app

An online баница с късмети (Bulgarian New Year banitsa with fortunes) for families and friends who can't be at the same table. In Bulgarian, English and Spanish.

## Run it

```bash
npm install
npm run dev     # http://localhost:8787
npm test        # needs the dev server running
```

## Publish

```bash
npx wrangler login   # once per computer
npm run deploy       # goes live at banitsa.app
BASE=https://banitsa.app npm test
```

## Where things are

- `public/`: the website. All wording and fortunes are in `i18n.js`, the drawings in `charms.js`.
- `src/worker.js`: the server (Cloudflare Worker). Each shared banitsa is one Durable Object, deleted after 60 days.
- `test/api.mjs`: tests; they delete the banitsas they make.
- `solo/`: the original single-player version, kept for reference and not published.
- `wrangler.jsonc`: Cloudflare settings and domains.
