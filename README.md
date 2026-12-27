# Ali Khan — Developer Portfolio

A responsive one-page portfolio built with **Next.js (App Router) + TypeScript**, animated with **GSAP**, **ScrollTrigger** and **@gsap/react**.

## Run it locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev        # development server → http://localhost:3000
```

If port 3000 is busy, use another one: `npx next dev -p 4321`.

Other scripts:

| Command | What it does |
| --- | --- |
| `npm run build` | Production build |
| `npm start` | Serve the production build (`npm start -- -p 4321` for another port) |
| `npm run lint` | ESLint (Next.js core-web-vitals + TypeScript rules) |
| `npm run typecheck` | TypeScript check |

## Edit the content

Almost everything you'll want to change is in **`content/site.ts`**:

- **Confirmed details** — name, role, introduction, About text, services.
- **Contact details** — `contact` (phone, email, WhatsApp, location) and the `socials` URLs. Empty values are hidden automatically.
- **Skills** — please confirm or edit the list.
- **Projects** — real client work: title, category, a one-line description, 3 highlights, screenshot, live `url` and `slug`. Each project needs a matching entry in **`content/case-studies.ts`**, which becomes the page at `/work/<slug>`.
- **Experience and FAQs** — `experience` and `faqs`. State only what is true today. When homepage text changes, also update `seo.updated`.
- **Marquee** — the words in the scrolling band under the hero.
- **Testimonials** — the section stays hidden until you add real, permission-given quotes.
- **Workspace gallery** — illustrative stock photos; swap in your own when ready.

Images live in `public/images/`. Give each one its real `width`/`height` and a descriptive `alt`. Photo credits are in `ASSETS.md`.

Styling is in `app/globals.css` (colors at the top). Animations are in `components/Motion.tsx` and use GSAP with ScrollTrigger, SplitText, ScrambleText and CustomEase (all included in the free `gsap` package).

## Contact form

The form posts to `app/api/contact/route.ts`, which sends email through [Resend](https://resend.com).
Until it is configured, the form clearly says it isn't connected and **never** shows a "sent" message.

1. Create a Resend account and an API key, and verify a sending domain.
2. Copy `.env.example` to `.env.local` and fill in `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and `CONTACT_FROM_EMAIL`.
3. Restart the dev server, or rebuild. The setup notice disappears once all three are set.

Secrets are used only on the server and are never sent to the browser.

## Deploy to Vercel

1. Push this folder to a GitHub, GitLab or Bitbucket repository.
2. In Vercel, choose **Add New → Project** and import the repository. The defaults (framework: Next.js) need no extra configuration.
3. Optional: under **Settings → Environment Variables**, add the contact-form variables from `.env.example`, including `NEXT_PUBLIC_SITE_URL=https://www.itsalikhan.pro`. Redeploy after changing them.

Canonical, sitemap, robots.txt, structured-data and social-sharing links use `NEXT_PUBLIC_SITE_URL` if set, otherwise `https://www.itsalikhan.pro` from `lib/site-url.ts`. The old `alikhan-dev.vercel.app` address permanently redirects there (see `next.config.ts`).

## Motion and accessibility

- Animations use only transforms, opacity and clip-path, and are scoped with `useGSAP` so they clean up automatically.
- Parallax and the layered hero exit run only on screens 1024px and wider; magnetic buttons and the 3D screenshot tilt run only with a mouse.
- With **reduced motion** turned on, nothing animates and all content shows immediately.
- If JavaScript or GSAP fails, a 3-second fallback guarantees the hero is visible. Other content is never hidden by CSS.
- Includes a skip link, an accessible mobile menu (Escape closes it), visible keyboard focus, and sticky-header-aware anchor links.
- The blue (`#4F72C8`) is slightly deeper than the reference's `#5377CC` so that small white text meets WCAG AA contrast.
