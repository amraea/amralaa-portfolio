# Amr Alaa portfolio

An Astro static site with Tailwind CSS 4 and typed Astro Content Collections. Content is maintained as validated JSON entries under `src/content/`; page components render that content at build time.

## Development

```sh
pnpm install
pnpm dev
```

## Static build

```sh
pnpm build
pnpm preview
```

The generated site is written to `dist/`. Unknown optional profile and content values are represented by absent JSON keys. Project delivery type is explicit, and program or team recognition is stored separately from education and certifications.

## Content editing with Pages CMS

The repository-root `.pages.yml` configures Pages CMS for safe routine editing of the existing JSON files under `src/content/`. GitHub remains the source of truth: CMS changes are Git changes, and `src/content.config.ts` remains the validation authority. After content edits, run `pnpm build` before merging or deploying.

Project filenames are application IDs. They determine project URLs, Astro entry IDs, cross-content references, and the narrative lookup in `src/content/caseStudies.ts`. The CMS therefore allows editing existing projects but disables project creation, renaming, and deletion. Adding a project requires a coordinated source change and matching case-study narrative.

The profile is one fixed file. Its resume path is not exposed in the CMS; the stable CV route is `/assets/cv.pdf`, which is intentionally outside CMS-managed media. Do not upload or manage the CV through Pages CMS.

The current homepage sorts the three programs using a hardcoded ID-to-order map in `src/pages/index.astro`. Program creation is disabled because new IDs do not automatically receive a deliberate homepage position. Update that map in a reviewed source change if program ordering changes.

Unknown optional values must be absent from JSON, not explicit `null`. A successful CMS save can remove omitted `null` fields; `settings.content.merge: true` is retained for content merging but is not relied on to preserve hidden null values. Optional plain-text fields are exposed where their absence is safe. Optional email and URL fields are protected from routine editing because a cleared CMS control may serialize as an empty string, which Astro's email/URL validators reject. Use a reviewed JSON change for those fields, and keep non-empty email/URL values valid. Profile content is editable in one fixed file, not a multi-entry collection. Its resume path, project IDs/filenames, and optional URL fields are not routine CMS controls. Project creation, renaming, and deletion remain disabled because a project ID also determines its route and narrative mapping. Experience creation is disabled because generated filenames depend on free-text roles; program creation is disabled because homepage ordering is keyed to the existing program IDs. Certifications, education, and skills can be created using their configured required fields; deletion and renaming remain disabled. Cross-content selectors store exact Astro entry IDs; update their fixed choices if IDs change.

For normal editing, use a content branch and review/build before merging. Do not treat the CMS form as a substitute for Astro build validation.

## Blog and Learn SAP FI

Pages CMS lists English articles under **Articles (English)** (`src/content/blog/`) and Arabic articles under **Articles (Arabic)** (`src/content/blog/ar/`). A new Arabic article takes its file name from the *Web address name* field; use the English article's file name so the two versions link to each other. Home page wording and section switches are in **Site settings > Home page** (`src/content/home/home.json`); an empty field keeps the built-in wording in `HomePage.astro`. The admin page `/admin/` links to Pages CMS for admins.

Articles live in `src/content/blog/*.md` and SAP FI lessons in `src/content/lessons/*.md`, both as Markdown with YAML front matter. Courses are JSON files in `src/content/courses/`. All three are editable in Pages CMS under **Blog & Learn SAP FI**; images go to `public/images/blog`.

- Routes: `/blog/`, `/blog/<file-name>/`, `/learn/`, `/learn/<course>/`, `/learn/<course>/<lesson-file-name>/`.
- Lessons are grouped by `module` + `moduleOrder` and ordered by `order`. A course appears only once it has at least one visible lesson.
- `draft: true` entries are built only when `SITE_ENV=preview` (the preview workflow) or in `pnpm dev`. The live build skips them, and draft pages carry `noindex`.
- Set `lang: ar` for an Arabic article or lesson; the page is rendered right to left.
- To add a course: create it in Courses, then add its file name to the `course` select options for lessons in `.pages.yml`.

A project appears on the homepage and gets a case-study page only when its narrative exists in `src/content/caseStudies.ts`.

## Production deployment (amralaa.site)

`.github/workflows/production-deployment.yml` publishes the site to amralaa.site. It is manual only and stays off until all of these are set:

1. Repository secrets `PROD_FTP_HOST`, `PROD_FTP_PORT`, `PROD_FTP_USER`, `PROD_FTP_PASSWORD` for an FTP account whose root is the folder that serves amralaa.site.
2. A `production` environment (Settings > Environments) with yourself as a required reviewer.
3. The repository variable `PRODUCTION_DEPLOY_ENABLED` set to `true`.

Preview updates by itself on every push to `rebuild/astro`, including saves from Pages CMS. Run production from Actions on branch `rebuild/astro` and type `amralaa.site` to confirm. Before uploading it checks that no public page has noindex and no draft is included, saves the live files it will replace as a 30 day artifact, then uploads without deleting anything. It never changes DNS or the domain.
