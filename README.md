# Jeel Talsaniya — Personal Portfolio (v2.0)

Personal developer portfolio and digital studio showcase for **Jeel Talsaniya** — focused on Full-Stack Development, AI Automation, and Data Analytics.

Built with **React**, **Vite**, **Node.js (tooling)**, **Tailwind CSS**, **Motion for React**, and **Lucide React**. No Astro, no Next.js, and no database or paid CMS required.

---

## Commands

Run all commands from the `Portfolio` directory:

```bash
npm install
npm run dev
```

- `npm run dev` — Start Vite development server (default `http://localhost:5173`)
- `npm run build` — Build optimized static production bundle into `dist/`
- `npm run preview` — Preview the production `dist/` bundle locally

---

## Project Structure

```text
Portfolio/
  public/
    projects/            # Real project screenshots (Jeel Elegant Surfaces)
    favicon.svg          # JT. architectural monogram icon
    resume.pdf           # Starter résumé PDF (replace with final PDF before launch)
    _redirects           # SPA fallback rule for static hosts
  src/
    components/          # Navbar, ProjectCard, ProjectVisual, HeroComposition, Tag
    sections/            # Hero, Work, Expertise, Journey, About, Contact
    pages/               # Portfolio, ProjectCaseStudy, NotFound
    data/
      profile.js         # Identity, bio, expertise, journey, socials & email config
      projects.js        # Central project registry & full case-study content
    styles/index.css     # Design tokens (#090B0F / #F5F6F0 / #C4F56D / #777CFF)
    App.jsx              # Router & MotionConfig (prefers-reduced-motion)
    main.jsx
  index.html             # Fonts (Space Grotesk, Inter, IBM Plex Mono) & SEO meta
  vite.config.js
  package.json
```

---

## Editing Content

1. **Personal details, links, email, expertise, and timeline:** Edit `src/data/profile.js`.
2. **Projects & case studies:** Edit `src/data/projects.js` and place new screenshots in `public/projects/`.
3. **Résumé PDF:** Replace `public/resume.pdf` with Jeel's final PDF file (keep the filename `resume.pdf` or update `PROFILE.resume.url` in `src/data/profile.js`).

---

## Pre-Launch Checklist (Section 08)

Before publishing to a live domain, supply and verify these items in `src/data/profile.js`, `src/data/projects.js`, and `public/`:

- [ ] **Professional email:** Set `PROFILE.contact.email` in `src/data/profile.js` (activates clickable `mailto:` and Copy Email).
- [ ] **LinkedIn & GitHub URLs:** Set `href` entries inside `PROFILE.socials` in `src/data/profile.js`.
- [ ] **Final Résumé PDF:** Replace the starter `public/resume.pdf` with the final PDF.
- [ ] **Additional project screenshots:** Add live captures for `Bajrang QR Ordering`, `HydraFit Gym OS`, and `ClipForge` into `public/projects/` and attach `screens` entries in `src/data/projects.js`.
- [ ] **Sineva AI details:** Confirm exact internship dates and written permission before adding screenshots or product details.
- [ ] **AIVA Labs URL & preferred domain:** Update `PROFILE.socials` (`aiva-labs`) and canonical OG metadata in `index.html`.

---

## Static Deployment

Run `npm run build` and deploy the generated `dist/` folder to any static hosting provider (Netlify, Cloudflare Pages, Vercel static output, GitHub Pages, or Hostinger static hosting). Ensure SPA fallback routes unknown paths (such as `/work/:slug`) to `index.html`.
