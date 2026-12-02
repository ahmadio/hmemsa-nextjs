This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Pre-push gate (read before pushing to main)

Vercel deploys `main` automatically, so a broken build on `main` means a
failed production deployment. Before pushing, run the same checks CI runs:

```bash
pnpm install --frozen-lockfile
pnpm lint
pnpm exec tsc --noEmit --incremental false
pnpm build
```

Notes:

- Node and pnpm versions are pinned (`.nvmrc` / `engines` in
  `package.json`, and `packageManager`). Use them locally so your build
  matches Vercel's.
- The build must also pass with **no env vars set**. In Dec 2026 a
  production deploy failed because module-level code threw when hosting
  env vars were absent during `next build` page-data collection. Stripe
  and Sanity clients are therefore initialized lazily / with public
  defaults — keep it that way: never throw at module scope on a missing
  env var.
- GitHub Actions (`.github/workflows/ci.yml`) runs lint, typecheck, and
  both builds on every push to `main` and on pull requests. If a deploy
  fails, read the CI logs first (`gh run view --log-failed`), then check
  the Vercel commit status:
  `gh api repos/ahmadio/hmemsa-nextjs/commits/<sha>/status`.
