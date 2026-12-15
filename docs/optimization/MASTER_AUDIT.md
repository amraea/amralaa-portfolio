# amralaa.site · Master Website Optimization

**2026-12-15 · Local review only.** Astro static site on rebuild/astro at b2b01ab59695dc88fd1cba7ffc2369d96ca301ca; candidate branch feature/master-website-optimization. The independent GA4 V1 candidate 33dc65f was not applied or changed.

## Architecture and boundaries

- Astro renders full documents from typed content collections, with English/Arabic routes and shared layouts. Pagefind indexes the built output. Shared i18n, page templates and CSS are the source-level control points.
- Preview publishing is tied to rebuild/astro; production is a separate manual FTPS workflow. The optimization branch has not been pushed. Only the static verification shell step was run locally.
- Supabase-backed sign-in, comments, exams and syncing were not edited. Guest browser routes, practice completion and reload are covered. Real authenticated sync, comment publication/moderation, timed submissions, email/OAuth integration and the owner’s OAuth verification require approved staging or owner action.
- The current deployed commit was not verified with hosting. Public observations and source baseline are reported separately. No dependency, hostname, database, authentication, configuration, or tracking-tag changes were made.

## Findings

| ID | Status | Evidence and effect |
|---|---|---|
| SEO-01 | Owner action | Public GET for /sitemap.xml returned HTTP 500. The linked /sitemap-index.xml and child sitemap returned 200. The conventional alias is not a static build output. Apache/proxy rewrite, missing-file handling and ErrorDocument behavior cannot be separated without hosting configuration/logs. Keep the submitted index. |
| SEO-02 | Implemented locally | Both internal search pages were in the baseline sitemap. Marked this utility pair noindex, excluded only their exact routes from the sitemap, and adjusted the verifier to permit their intentional noindex. The language switch reaches the matching search route. Search remains accessible to users and crawlers. |
| SEO-03 | Verified in local artifacts | Self-canonical and reciprocal hreflang checks are recorded in each URL row. No locale rewrite was warranted. A crawl cannot establish actual Google indexing; the owner’s Search Console discovery count is not an indexed count. |
| SEO-04 | Implemented locally | More specific bilingual titles for the course hub and P01 practice phase. Existing URLs, H1s and publication dates are preserved. No broad keyword rewrites. |
| SEO-05 | Implemented locally | JSON-LD BreadcrumbList uses the visible linked ancestors on article and lesson templates. BlogPosting adds the canonical article ID and real cover image when one exists, without fabricating modified dates. Person entries remain. Google validation and rich-result appearance are not confirmed; course schema is deferred pending feature-specific review. |
| UX-01 | Implemented locally | Brand wraps and nav controls retain their accessible names and hit size at compact widths. The mobile hero puts the name and value proposition ahead of metrics, with less top padding and no initial fade on mobile. Desktop identity is preserved. |
| UX-02 | Implemented locally | Mobile article content comes before course navigation both visually and in DOM order. Added a keyboard-accessible jump to the original, still-rendered list; no duplicate DOM or hidden course URLs. |
| UX-03 | Implemented locally | Fixed the Arabic 17-hour grammar in the shared formatter. Course/lesson durations are labelled study estimates rather than measured reading or practice time; numbers were not invented. |
| A11Y-01 | Implemented locally | Selected teal/white CTA and share states use existing dark teal; selected active/hover nav text uses a darker accent. Local interaction checks do not certify WCAG conformance. Scope a shared skip-link rollout and assistive-technology test after coordinating reusable main landmarks. |
| SAP-01 | Implemented locally | EN/AR BP: explain the optional Same Number rule, account-group mapping and edition-dependent navigation; distinguish FI/AP, FI/AR, MM and SD roles. Link official SAP sources and P09. The training environment may intentionally assign the same number. |
| SAP-02 | Implemented locally | EN/AR Universal Journal article and ledger lesson: multiple journal lines and ledgers, BKPF/BSEG, entry/G/L view, integration scope and surviving reconciliation controls. Add a worked example and article/lesson/course links. |
| SAP-03 | Implemented locally | EN/AR Joule licensing distinguishes SAP’s published standard and advanced rates and BTP eligibility from exact tenant terms. The Q2 official release link was already correct and was not changed. |
| PERF-01 | Measured, partial | Reproducible local Chromium metrics and before/after geometry are in the delivery. Local LCP is not field p75; no INP, ranking, or passing Core Web Vitals is claimed. |
| PERF-02 | Deferred | Public HTML samples used no-store; fingerprinted CSS already had a long TTL. A targeted Google Fonts fetch did not reproduce the earlier failure. Verify actual requests under real conditions before proposing a self-host or locale font change. Never broadly cache personal/auth routes. |
| CONTENT-01 | Partial | The corrected material now cites official references. The reviewed lesson corpus already had practice sections; few lessons had a distinct Sources heading. This is a cue for editorial review, not proof of accuracy across all lessons or executable SAP validation. |
| AUTH-01 | Pending owner | Gated exams, quiz practice, accounts and moderation remain excluded intentionally. Real auth/workflow QA is pending. OAuth branding remains separate; no identity or database settings were changed. |
| GA-01 | Deferred, isolated | No GA4 code, bundle or helper was applied. Any later combined integration must reconcile the two exact search-page verifier exceptions with the separate collector exception. Reassess the expected GA4 behavior on noindex search pages and coordinate shared layout, CSS, consent and privacy pages. |

## Priority backlog

1. Get hosting evidence for the alias 500 only if the owner wants to repair it. Continue to use the working index; do not blanket-request indexing.
2. Validate approved staging authenticated journeys and Chrome/Firefox/native Safari, keyboard and assistive-technology coverage. Repeat controlled mobile performance with actual fonts and real deployment headers. Never treat lab figures as Search Console data.
3. Review narrow SAP fixes and then audit open-item claims, legacy transaction availability, FI-AA, CO, exercise edition assumptions and AI release status. Link every high-priority lesson to a reproducible sandbox check and a current source.
4. Establish actual Search Console performance by page, query, country/device and index coverage when authorized. Expand the existing clusters before creating URLs. Use the keyword map as an intent hypothesis, not a ranking claim.
5. Review before any commit is pushed, merged or deployed. Retain the previous approved full artifact. Roll back through the existing reviewed workflow, then recheck metadata, both languages, auth entry points, search and absence of GA4 changes.

References: [Google breadcrumb markup](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb), [Google localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions), [Google noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing), [Google Search Console monitoring](https://developers.google.com/search/docs/monitor-debug/search-console-start/), [WCAG contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [Web Vitals field vs lab](https://web.dev/articles/vitals), [SAP BP settings](https://learning.sap.com/courses/customizing-core-settings-in-financial-accounting-in-sap-s4hana/managing-business-partners), [SAP Universal Journal FAQ](https://help.sap.com/docs/SAP_S4HANA_ON-PREMISE/3eb1567cf97543c08087efb0936964e6/8b8e5695c4dc4749a706f9fa2f6bda92.html), [SAP Business AI pricing](https://www.sap.com/products/artificial-intelligence/pricing.html).

## Reproduce

Build the reviewed baseline and candidate in separate directories using Node 24, pnpm install --frozen-lockfile, and pnpm build. Keep the generated folders separate.

- Static crawl: python scripts/audit-site.py --dist dist --output /tmp/master-local-evidence
- Authorized public crawl: python scripts/audit-site.py --workers 4 --output /tmp/master-public-evidence
- Local browser comparison: EVIDENCE_DIR=/tmp/master-browser-evidence node scripts/website-browser.cjs BASELINE_DIST CANDIDATE_DIST

The browser harness needs Playwright and Chromium (PLAYWRIGHT_MODULE and CHROMIUM_PATH can point to locally provisioned copies). It blocks all external browser requests. The crawler inventories external links without following shares or authenticating, and samples public asset headers. Run the production verifier shell step offline, never the FTPS job, for local QA.
