# Kunal Gupta

Personal portfolio for AI/ML engineering and data science. Built with React, TypeScript, Vite and Tailwind CSS.

## Local development

Use Node.js 24 and pnpm 11.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## Production build

```sh
pnpm build
pnpm preview
```

The build writes the static site to `dist/`. Serve that directory on a static host. Project case studies use URL fragments, so they work without server-side routing.

## Content

- `src/profile.ts` contains contact links, education and experience.
- `src/projectData.ts` contains case studies and project links.
- `src/credentialData.ts` contains research, skills and achievements.
- `public/Kunal-Gupta-Resume.pdf` is the downloadable résumé.
