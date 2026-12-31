# Segun Ayanloye — Personal Portfolio

A responsive, dark navy/blue personal portfolio built with Next.js, React, TypeScript and custom CSS.

## Run locally

1. Install Node.js 20.9 or newer.
2. Extract this folder and open it in VS Code.
3. In the project directory run:

```bash
npm install
npm run dev
```

4. Visit http://localhost:3000.

## Before publishing — personalise these details

Search `app/page.tsx` and update:
- `hello@ayanloyesegun.com` to your preferred public email (create this mailbox first).
- LinkedIn and GitHub links to your actual profile URLs.
- Your detailed employment history, job titles, dates and measurable achievements.
- Skills and certifications to reflect your verified experience.
- Product descriptions and links where needed.

The current page intentionally avoids inventing employer names, employment dates, certifications, or quantified achievements.

## Build for production

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Create a GitHub repository and push this project.
2. Import the repository at https://vercel.com.
3. Deploy using the default Next.js settings.
4. In Vercel, open Project Settings → Domains and add `ayanloyesegun.com` and `www.ayanloyesegun.com`.
5. At your domain registrar, add the DNS records Vercel displays. Use Vercel's current instructions rather than copying old DNS values.
6. Set the preferred canonical domain and verify HTTPS is active.

## Domain and email

Register `ayanloyesegun.com` with a reputable registrar after checking availability. Domain registration and hosting are separate: Vercel can host the website, while the registrar manages the domain. Set up a professional mailbox separately if you want an address such as `hello@ayanloyesegun.com`.

## Notes

- The contact link uses email (`mailto:`); it does not yet submit to a database.
- Social links are placeholders and must be replaced.
- No profile photograph is included yet. Add an approved professional portrait if desired.


## Portfolio assets
- `public/segun-profile.webp` — portrait used in the animated landing-page ID card.
- `public/Segun-Ayanloye-CV.pdf` — downloadable CV linked from the website.

The homepage includes a CSS-based ID-card drop and settling animation, a career timeline, training and certifications, company-name wordmarks, and CV-derived SEO metadata. Company names are shown as text wordmarks rather than unofficial logo artwork; replace them with approved logo files if you have them.
