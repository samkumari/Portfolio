# Sowmya Kumari — Portfolio Deployment & Customization Guide

## 1. Updating Content Without Touching Components

All editable portfolio content lives in a single centralized configuration file:

- `src/data/portfolio.ts`

You can easily update:
- **GitHub URL** → `socials.github`
- **Coding Profile Links** → `achievements.codingProfiles[].url`
- **Project GitHub / Live Demo Links** → `projects[].githubUrl` and `projects[].liveDemoUrl`
- **Authentic Photographs** → Place files inside `public/images/` and set:
  - `personal.portraitUrl`
  - `personal.aboutPhotoUrl`
  - `achievements.academicAward.imageUrl`
  - `achievements.hackathon.imageUrl`
  - `achievements.gallery`
  - `leadership.photos`
  - `certifications[].imageUrl` and `certifications[].credentialUrl`
- **Resume PDF** → Replace `public/resume/Sowmya_Kumari_Resume.pdf` with your latest resume PDF (the filename matches `personal.resumeUrl`).

Unavailable photographs are automatically hidden instead of displaying fabricated imagery.

## 2. Local Development

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## 3. Production Build

```bash
npm run build
npm start
```

## 4. Deploying to Vercel

1. Push this folder to a GitHub repository.
2. Import the repository in [Vercel](https://vercel.com).
3. Configure environment variables (see `.env.example`):
   - `NEXT_PUBLIC_SITE_URL` — Your live domain (used for sitemap, robots.txt, and Open Graph metadata)
   - `NEXT_PUBLIC_FORMSPREE_ENDPOINT` — Your Formspree form URL (e.g. `https://formspree.io/f/xxxxxxxx`)
4. Click **Deploy**.

## 5. Contact Form Setup (Formspree)

1. Sign up at [Formspree](https://formspree.io) and create a new form targeting `sowmyakumari612@gmail.com`.
2. Copy the generated endpoint URL (`https://formspree.io/f/<your-id>`).
3. Either set `NEXT_PUBLIC_FORMSPREE_ENDPOINT` in `.env.local` (and in Vercel Project Settings → Environment Variables), **or** paste it directly into `contact.formspreeEndpoint` in `src/data/portfolio.ts`.
4. The form includes Zod validation, a hidden `_gotcha` spam honeypot, loading state, success confirmation, and Formspree error handling.
