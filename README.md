# Swastik Dutta — Portfolio

A single-page portfolio built with Next.js 16 (App Router) and the shadcn/ui
`b1G3MtotU` preset.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Checks

```bash
npm run typecheck
npm run lint
npm run build
```

## Where things live

- `app/page.tsx` — portfolio content and section order
- `app/layout.tsx` — fonts, metadata, and theme provider
- `app/globals.css` — shadcn preset theme tokens
- `app/portfolio.css` — portfolio layout and visual identity
- `components/ui/button.tsx` — generated shadcn button
- `components/copy-email.tsx` — copy-to-clipboard button

The active theme can be toggled with the `d` key, as provided by the preset.
