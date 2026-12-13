# Hayden Chiu — Personal Homepage

Light-first, recruiter-ready personal portfolio built with **Next.js (App Router, static export)**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**.

Designed to deploy statically from `out/` directly to AWS S3 (`s3://hayden-homepage`) + CloudFront (`E1IZOVDGJQS54S`) with zero server runtime required.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Static Production Build

```bash
npx tsc --noEmit
npm run lint
npm run build
```

Static files are emitted to `out/`.

## Swapping In Real Screenshots & Photos

1. **Project Screenshots:** Drop optimized images into `public/images/projects/` and set the corresponding `src` field in `src/data/projects.ts` (e.g. `"/images/projects/dayarc-today.webp"`).
2. **Sony A7V Photo Gallery:** Drop curated photos into `public/images/photos/` and update the `src`, `title`, `cameraNote`, and `location` fields in `src/data/photos.ts`.
3. **Profile / Experience / Skills:** Edit `src/data/profile.ts`.
