# Segun Ayanloye: portfolio

Next.js, React, TypeScript and plain CSS.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Edit it

- All text, jobs, products and links: `app/content.ts`
- Colours and layout: `app/globals.css`
- CV and photo: replace the files in `public/`, keeping the same names

## Settings

Set these in Vercel under Project Settings, Environment Variables, then redeploy.

- `NEXT_PUBLIC_CONTACT_EMAIL`: the public email on the site. Without it, contact buttons go to LinkedIn.
- `NEXT_PUBLIC_SITE_URL`: optional. Only needed if Vercel picks the wrong domain for link previews.

## Test it

```bash
npx playwright install chromium
npm run build
npm run test:e2e
```

Each run saves its real results to `app/last-run.json`, which the site displays. Build again after testing to show them.
