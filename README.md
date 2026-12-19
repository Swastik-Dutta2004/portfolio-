# Swastik Dutta — Portfolio

A single-page portfolio built with Next.js 16 (App Router), TypeScript, Tailwind CSS 4,
shadcn/ui, GSAP, and Lenis.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Editing content

Most visible content is typed and centralized in `data/portfolio.ts`:

- `site` — name, role, email, phone, resume URL, navigation, and social links.
- `hero` — hero name and pitch.
- `about` — bio, education, and animated stat counters.
- `techStack` — technology names and their icon keys.
- `projects` — project descriptions, images, tech badges, and external links.
- `experiences` — timeline entries and highlights.
- `contact` — contact section copy.

Items marked `TODO` in `data/portfolio.ts` are intentional placeholders for details
that were not present in the source resume. Replace those strings with verified
stack, metrics, and links before publishing.

### Assets

- `public/resume.pdf` — downloadable resume. Replace this file to update it.
- `public/projects/*.png` — local project mockups. Replace with real screenshots when available.
- `app/icon.png` — favicon.
- `app/opengraph-image.png` and `app/twitter-image.png` — social preview images.

### Appearance

- `app/globals.css` — Slate/Light and Midnight/Dark theme tokens, shared layout classes,
  marquee, and reduced-motion rules.
- `app/layout.tsx` — fonts, SEO metadata, theme provider, smooth scroll, and global effects.
- `components/ui/` — shadcn/ui components added through the MCP registry.
- `components/sections/` — one component per page section.
- `components/providers/` — Lenis/ScrollTrigger sync, scroll progress, and custom cursor.

### Contact form

The validated form uses `react-hook-form`, `zod`, and shadcn `Field` components. It does
not send data to a server: submitting opens a prefilled message in the visitor's email
client. Connect an API route or form service here if you want server-side delivery.

### Animation notes

- GSAP plugins are registered once in `lib/gsap.ts`.
- Section animations use scoped `useGSAP` hooks with cleanup.
- Heavy motion is gated by `prefers-reduced-motion`; the custom cursor and tilt effects
  require a fine pointer.
- Lenis is driven by GSAP's ticker and synced with ScrollTrigger in
  `components/providers/smooth-scroll.tsx`.

Press `d` to toggle the theme, or use the navbar button.

## Deploying to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import it in Vercel. The framework preset should detect Next.js automatically.
3. Add an environment variable named `NEXT_PUBLIC_SITE_URL` set to the production URL,
   for example `https://your-domain.com`.
4. Deploy. No additional build command is required; Vercel runs `npm run build`.

If you use a custom domain, update `NEXT_PUBLIC_SITE_URL` after the domain is attached
so canonical metadata and social previews point to the right URL.
