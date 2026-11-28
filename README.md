# Amanuel Asmare Tegegne — Portfolio

A single-page portfolio built with React, Vite, strict TypeScript and CSS Modules. Content is typed in `src/data/content.ts`; all visible UI text is translated through `src/locales/en.json` and `src/locales/am.json`.

## Requirements

- Node.js `^20.19.0` or `>=22.12.0`
- npm

Check your versions:

```bash
node --version
npm --version
```

## Install and run locally

```bash
npm install
npm run dev
```

`npm run dev` starts Vite and prints the local URL. This branch renders the development design showcase, so use the production preview to see the actual portfolio:

```bash
npm run build
npm run preview
```

`npm run preview` serves the built site in `dist`.

## Quality checks

Run these before committing:

```bash
npm run typecheck
npm run lint
npm run check:i18n
npm run check:contrast
npm run build
```

- `check:i18n` enforces the same keys in both locale files and rejects unapproved identical English/Amharic values.
- `check:contrast` verifies every token colour pair used for text meets 4.5:1 in both themes.
- `npm run build` also runs `postbuild`, which conditionally injects social-image metadata.

## Deploy to Vercel

### Via GitHub import

1. Push this repository to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Vercel should detect Vite. Confirm:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Deploy.

No `vercel.json` is included: the site has one `index.html`, no client-side routes and no rewrite rules to configure.

### Via CLI

```bash
npx vercel login
npx vercel
```

Use `npx vercel --prod` when you are ready to promote to production. These commands create external deployments, so they are not run as part of local verification.

## Metadata and public files

| File | Purpose |
|---|---|
| `index.html` | Title, description, theme colours, Open Graph, Twitter and favicon tags. |
| `public/favicon.svg` | Original SVG favicon using the initials **AAT**. |
| `public/robots.txt` | Allows crawling. Add a `Sitemap:` line only after the production URL is known. |
| `public/sitemap.xml` | Intentionally has no `<url>` entries until a production URL is supplied. |
| `public/og-image.png` | Optional social preview image. Recommended size: 1200 × 630 PNG. |

When `public/og-image.png` exists, `npm run build` adds `og:image`, `og:image:type`, `og:image:alt` and a `summary_large_image` Twitter card. When it does not exist, the build uses a `summary` card and adds no image tags.

Canonical and `og:url` tags are intentionally omitted because no domain was supplied. After the first Vercel deployment, add the real URL to `index.html`, add the same URL inside `<url><loc>…</loc></url>` in `public/sitemap.xml`, and add `Sitemap: <production-url>/sitemap.xml` to `public/robots.txt`.

## Files to edit for content

| File | Edit for |
|---|---|
| `src/data/content.ts` | Profile, links, experience, education, certificates, skills and projects. |
| `src/locales/en.json` | Every visible English string. |
| `src/locales/am.json` | Every visible Amharic string. Keep names, organisations, URLs and product names in their original form. |
| `public/cv.pdf` | The real CV file. Set `profile.cvAvailable` to `true` only after this exists. |
| `public/portrait.jpg` (or another format) | A real portrait. Set `profile.portraitUrl` to its public path. |
| `public/og-image.png` | A real social preview image; no content edit is needed. |

If you add a new proper noun with exactly the same value in both languages, add that value to the allowlist in `scripts/check-i18n.mjs`.

After any content change, run:

```bash
npm run check:i18n
npm run typecheck
npm run lint
npm run build
```

## How to add content

### Add a project

1. In both locale files, add `project.<id>.name`, `project.<id>.summary`, `project.<id>.problem` and `project.<id>.solution`. Add `project.<id>.role` only if you want a role line.
2. Use an existing `statusKey` such as `project.status.underDevelopment`, or add `project.status.<id>` to both locale files.
3. In `src/data/content.ts`, append an object to `projects`:
   - `id`: unique slug, for example `new-project`
   - `nameKey`, `summaryKey`, `problemKey`, `solutionKey`: the locale keys from step 1
   - `status`: `under-development`, `completed` or `planned`
   - `statusKey`: the status translation key
   - `technologies`: array of real technology names
   - `roleKey`: locale key or `null`
   - `links`: optional array of `{ id, url, labelKey, ariaLabelKey, external }`
   - `screenshot`: `/filename.ext` in `public`, or `null`
4. Run the quality checks.

### Add a skill

1. In `src/data/content.ts`, find the relevant category in `skillCategories`.
2. Append `{ id, name, status: 'current' | 'learning' }`. `name` is a technology or skill name and stays in its original form, so no locale key is needed.
3. To create a new category, add a `titleKey` to both locale files and append a category object with a unique `id`.
4. Run the quality checks.

### Add a certificate

1. Add `certificate.<id>` to both locale files.
2. In `src/data/content.ts`, append `{ id, nameKey, issuer }` to `certificates`.
3. Add `url: 'https://…'` only if you have a real verification URL; the button appears only when `url` exists.
4. Run the quality checks.

### Add a job

1. In both locale files, add:
   - `experience.role.<id>`
   - start/end date keys if the dates are known
   - one key for each responsibility
   - optional achievement keys
2. In `src/data/content.ts`, append an object to `experiences`:
   - `id`: unique slug
   - `kind`: `'job'` or `'volunteer'`
   - `organisation`: real organisation name
   - `roleKey`: the role translation key
   - `dates`: optional `{ startKey, endKey }`; use `experience.date.present` for a current role
   - `responsibilities`: array of translation keys
   - `achievements`: optional array of translation keys
3. Run the quality checks.

### Add a CV

1. Put the real PDF at `public/cv.pdf`.
2. In `src/data/content.ts`, set `profile.cvAvailable: true`.
3. Run `npm run build`; the Download CV button will point to `/cv.pdf`. Do not enable the flag without the real file.

### Add a portrait

1. Put the real image in `public`, for example `public/portrait.jpg`.
2. In `src/data/content.ts`, set `profile.portraitUrl: '/portrait.jpg'`.
3. The translated alt text already lives at `hero.portrait.alt` in both locale files.
4. Run `npm run build`; the abstract visual is replaced by the image.

## Still needed from me

Certificate URLs are optional and currently omitted rather than `null`; the CV flag is currently `false`. Both are covered in the steps above. Derived from the values currently set to `null` in `src/data/content.ts`:

- Email address — `profile.email` is `null`.
- Portrait image — `profile.portraitUrl` is `null`.
- Featured project role text — `projects[0].roleKey` is `null`.
- Featured project screenshot — `projects[0].screenshot` is `null`.
