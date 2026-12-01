# Work with Kamsi

Portfolio site for Kamsi. React, Vite, TypeScript, Tailwind CSS.

## Running it

```bash
npm install
npm run dev
npm run build
```

## Editing content

Text, packages, terms, links and images are in `src/data/portfolio.ts`.
Images live in `public/images/`, the media kit PDF in `public/files/`.

## Deploying

Import the repo in Vercel; it picks up Vite automatically. Once the site has a domain,
update `og:image` and `twitter:image` in `index.html` to the full URL so link previews work.
