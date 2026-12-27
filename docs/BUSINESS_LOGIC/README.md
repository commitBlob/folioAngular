# Business Logic: folioAngular (Maro Radovic's portfolio site)

| Field | Value |
|-------|-------|
| Generated | 2026-12-13 |
| Model | Claude Sonnet 5.5 |
| Test suite | Jest unit tests: 25 test files, 167 tests, all passing at the time of the latest update (2026-12-23) |
| Confidence ceiling | **High** (most behaviour is evidenced by tests; visual-only behaviour such as hover effects is evidenced by code and styles only) |

## Table of Contents

1. [What This System Is](#what-this-system-is)
2. [Domain Map](#domain-map)
3. [PROF — Profile and Landing](PROF.md)
4. [CONT — Contact](CONT.md)
5. [EXPR — Experience](EXPR.md)
6. [FAQS — FAQs](FAQS.md)
7. [PORT — Portfolio and Project Details](PORT.md)
8. [SKIL — Skills](SKIL.md)
9. [SITE — Site-wide Behaviour](SITE.md)
10. [REL — Delivery Rules](REL.md)
11. [Cross-Domain Findings](#cross-domain-findings)
12. [Open Questions](#open-questions)
13. [Coverage](#coverage)
14. [Traceability Appendix](#traceability-appendix)

## What This System Is

A personal portfolio website for Maro Radovic, a senior AI engineer. Visitors read about him, his career, his skills and his projects, and can download his CV. It has no server, no accounts and no database: every page reads fixed content files that ship with the site, and the site collects nothing from visitors. It does not take enquiries any more, because the contact form has been switched off in favour of a LinkedIn link and an email address. It is published as a public website and is meant for recruiters, clients and colleagues.

## Domain Map

| Mnemonic | Domain | Files / approx. lines | Rules |
|----------|--------|-----------------------|-------|
| `PROF` | Profile and Landing (About page, social links, CV download) | 6 files, ~200 lines | 12 |
| `CONT` | Contact (switched-off form and its validation) | 5 files, ~210 lines | 12 |
| `EXPR` | Experience (employers, career timeline, education) | 9 files, ~270 lines | 15 |
| `FAQS` | FAQs (question list) | 5 files, ~110 lines | 7 |
| `PORT` | Portfolio and Project Details (project grid, gallery) | 9 files, ~340 lines | 13 |
| `SKIL` | Skills (capabilities, Claude Skills, certifications and toolkit) | 6 files, ~310 lines | 11 |
| `SITE` | Site-wide Behaviour (browser check, menu, page transitions, 404, page titles, error handling) | ~20 files, ~410 lines | 14 |
| `REL` | Delivery Rules (quality gates, publishing, version numbers) | 4 files plus pipeline, ~130 lines | 14 |

Total: 98 rules (98 Active, 0 Retired). Because there are eight domains, this document uses the split layout and will stay split on future runs.

The thirteen content files that feed the pages (about 11 MB, mostly pictures and long text) are data, not logic. Their structure and flags were checked; where a rule depends on a flag in that data it is stated in the relevant domain.

## Cross-Domain Findings

| # | Finding | Domains | Recommended action for the reviewer |
|---|---------|---------|------------------------------------|
| XD-1 | **Projects marked inactive are hidden from the Portfolio grid but remain reachable.** Five projects are inactive. The Experience page still lists them under their employer, and any project opens if its address is typed. Nothing says whether "inactive" means "hide everywhere" or "hide from the grid only". | PORT, EXPR | Decide the intent. If the projects should be hidden, filter them out of the Experience list and the detail page too. |
| XD-2 | **Two different LinkedIn profile addresses are in use.** The About page icon links to one profile; the Contact page's "unavailable" message links to another. At most one can be right. | PROF, CONT | Confirm the correct address and use one shared source. |
| XD-3 | **Visitors never see an error when content fails to load.** A failed load is logged for developers only. The About page then stays on its loading state with no photos or icons; the Experience page stays empty; other pages show nothing. | SITE, PROF, EXPR, FAQS, PORT, SKIL | Decide on a visible "could not load" message, or accept as a risk (the content ships with the site, so failure is unlikely). |
| XD-4 | **Two entry points lead to a dead end.** The menu item "Contact" and the About-page contact icon both open a page that says the form is unavailable. | SITE, PROF, CONT | Decide whether to keep a Contact page, or point both straight at the LinkedIn/email options. |
| XD-5 | **Dates and durations depend on the visitor's device clock.** Age, skill experience and "years" labels are worked out in the visitor's browser, so a wrong device date shows wrong figures. | PROF, SKIL | Accept as a low risk, or compute at publish time. |
| XD-6 | **The same identity facts are kept in several places that must agree by hand.** Name and job title live in one shared place used by page titles and the About page, but the static page title in the site shell is a separate copy; the employer name "Version 1" is repeated in the shared profile, in the career-progression data and in the rule that decides when the timeline shows. | SITE, EXPR, PROF | Treat as a drift risk; list them in a checklist when the job title or employer changes. |
| XD-7 | **Unfinished or dead features remain in the code.** The contact form (switched off, with a send step that does nothing), the "highlight after jump" on the Experience page (never turned on, no style), and two FAQ fields (`active`, `position`) that nothing reads. | CONT, EXPR, FAQS | Decide to finish, or remove, each. Dead code makes the tests describe behaviour that does not exist. |

## Open Questions

| # | Question | Domain | Priority |
|---|----------|--------|----------|
| OQ-1 | Is the contact form meant to come back? It would need a mail service or similar, because the site has no server. | CONT | High |
| OQ-2 | Which LinkedIn address is correct, `…/in/maro-398715a1/` (About page icon) or `…/in/maro-radovic/` (Contact page text)? | PROF, CONT | High |
| OQ-3 | Should inactive projects be visible from the Experience page and by direct address, or hidden everywhere? | PORT, EXPR | High |
| OQ-4 | Why do projects 9, 10 and 11 say "active" in the project details file but "inactive" in the project list? Which file is meant to be the source of truth? | PORT | Medium |
| OQ-5 | What were the FAQ `active` and `position` fields for (hiding and ordering)? All thirteen are active and in order today. | FAQS | Medium |
| OQ-6 | Is it intentional that skills still in use show whole years but retired skills show one decimal (7 y versus 6.5 y for the same 78 months)? | SKIL | Medium |
| OQ-7 | Why are only Chrome and Firefox allowed? Should Edge (also Chromium-based) be admitted? | SITE | Medium |
| OQ-8 | What was the "highlight" on the Experience card meant to look like, and should it be built or removed? | EXPR | Low |
| OQ-9 | Is it intended that clicking a menu item flips the menu state even when the menu is always visible on wide screens? | SITE | Low |
| OQ-10 | Should shared links to pages other than About also carry Open Graph and Twitter sharing details? Only the About page sets them. (The site shell has none.) | SITE | Low |
| OQ-11 | Branch protection (pull request plus code-owner review on the main branch) is described in project documents but is a setting held in GitHub, not in the repository. Is it still in force? | REL | Medium |
| OQ-12 | Is the site expected to keep working if Chrome/Firefox user-agent strings change (the check reads the browser's self-reported name)? | SITE | Low |

## Coverage

**Paths:**

| Path / module | Coverage | Reason if not full |
|---|---|---|
| `src/app/` (pages, shared services, routing) | Full | Every non-test source file read |
| `src/app/**/*.spec.ts` (test files) | Sampled | All test titles read; assertions read for Experience, Contact and About where intent was unclear |
| `src/assets/data/projectdissimilar/` | Sampled | Structure, flags, counts and cross-references checked by script. Long free text and embedded pictures were not read |
| `src/assets/styles/` | Sampled | Searched only for rules that change behaviour (highlight style, send animation). Visual styling not reviewed |
| `src/index.html` | Full | Short page shell |
| `.github/workflows/ci.yml`, `.releaserc.json`, `scripts/`, `jest.config.js` | Full | |
| `CLAUDE.md`, `docs/wiki/` | Sampled | Read for context and for documented release rules; not treated as the source of truth where code differs |
| `tools/visual-regression/` | Skipped | Developer test tooling, not site behaviour (its README confirms the Chrome/Firefox-only check) |
| `node_modules/`, `dist/`, `coverage/`, `screenshots/` | Skipped | Third-party or generated |

**Source types per domain:**

| Domain | Tests | DB layer | App code | Config/flags |
|---|---|---|---|---|
| PROF | Mined | Not applicable (no database) | Mined | Mined (content-file link types) |
| CONT | Mined | Not applicable | Mined | Mined (form switched off by a fixed setting) |
| EXPR | Mined | Not applicable | Mined | Mined (content flags) |
| FAQS | Mined | Not applicable | Mined | Mined (content flags) |
| PORT | Mined | Not applicable | Mined | Mined (content flags) |
| SKIL | Mined | Not applicable | Mined | Mined (content flags) |
| SITE | Mined | Not applicable | Mined | Mined |
| REL | None present (the pipeline itself is not tested) | Not applicable | Mined (version script) | Mined (pipeline, release and coverage settings) |

## Traceability Appendix

| Rule ID | File(s) | Key lines / evidence |
|---|---|---|
| PROF-BR-001 | `src/app/+about-page/about-page.component.ts:101-103`, `src/app/+about-page/about-page.component.html:10-16` | age counted from a fixed birth date; headline shows name, age and job title |
| PROF-BR-002 | `src/app/+about-page/about-page.component.html:13-13`, `src/app/+about-page/about-page.component.html:17-30`, `src/app/+about-page/about-page.component.ts:40-46` | two pictures; hover on name toggles the back picture; test bounceImage toggles… |
| PROF-BR-003 | `src/app/+about-page/about-page.component.ts:52-64`, `src/app/+about-page/about-page.component.html:17-17`, `src/app/+about-page/about-page.component.html:32-32` | pictures and icons wait for both loads |
| PROF-BR-004 | `src/app/+about-page/about-page.component.html:32-56`, `src/assets/data/projectdissimilar/social_icons.json:1-26` | one list of four icons |
| PROF-BR-005 | `src/app/+about-page/about-page.component.html:40-48`, `src/app/+about-page/about-page.component.spec.ts:184-187` | only the CV has download |
| PROF-BR-006 | `src/app/+about-page/about-page.component.html:44-44`, `src/app/+about-page/about-page.component.spec.ts:203-210` | new tab, no opener |
| PROF-BR-007 | `src/app/+about-page/about-page.component.html:40-48`, `src/app/+about-page/about-page.component.spec.ts:212-218` | accessible names |
| PROF-BR-008 | `src/app/+about-page/about-page.component.html:57-63` | four shortcut buttons |
| PROF-BR-009 | `src/app/+about-page/about-page.component.ts:74-99` | sharing tags set on this page only |
| PROF-EC-001 | `src/app/+about-page/about-page.component.ts:66-72`, `src/app/+about-page/about-page.component.html:37-51`, `src/app/+about-page/about-page.component.spec.ts:80-91`, `src/app/+about-page/about-page.component.spec.ts:220-226` | unknown type: no link, console error |
| PROF-EC-002 | `src/app/+about-page/social-icon.ts:1-6`, `src/assets/data/projectdissimilar/social_icons.json:20-25`, `src/app/+about-page/about-page.component.spec.ts:195-201` | CV path relative to site base |
| PROF-EC-003 | `src/app/+about-page/about-page.component.ts:55-63`, `src/app/shared/http/handle-http-error.ts:8-13` | no error handler on the load |
| CONT-BR-001 | `src/app/+contact-page/contact-page.component.html:5-26` | unavailable message with LinkedIn and email |
| CONT-BR-002 | `src/app/+contact-page/contact-page.component.ts:102-106`, `src/app/+contact-page/contact-page.component.spec.ts:50-54` | three required fields |
| CONT-BR-003 | `src/app/+contact-page/contact-page.component.ts:49-67`, `src/app/+contact-page/contact-page.component.spec.ts:89-109` | email messages |
| CONT-BR-004 | `src/app/+contact-page/contact-page.component.ts:108-111`, `src/app/+contact-page/contact-page.component.spec.ts:151-164` | 800 ms wait (debounce test) |
| CONT-BR-005 | `src/app/+contact-page/contact-page.component.ts:45-47`, `src/app/+contact-page/contact-page.component.ts:69-71`, `src/app/+contact-page/contact-page.component.html:46-50`, `src/app/+contact-page/contact-page.component.html:69-73` | errors after touch |
| CONT-BR-006 | `src/app/+contact-page/contact-page.component.html:67-74` | 500 character limit and counter |
| CONT-BR-007 | `src/app/+contact-page/contact-page.component.ts:73-94`, `src/app/+contact-page/contact-page.component.html:78-80` | send disabled until valid |
| CONT-BR-008 | `src/app/+contact-page/contact-page.component.ts:81-92`, `src/app/+contact-page/contact-page.component.html:28-37` | animation then response screen |
| CONT-BR-009 | `src/app/+contact-page/contact-page.component.ts:96-98` | back to About |
| CONT-EC-001 | `src/app/+contact-page/contact-page.service.ts:7-9`, `src/app/+contact-page/contact-page.component.html:9-9`, `src/app/+contact-page/contact-page.component.html:31-31` | send returns nothing; response screen reads it |
| CONT-EC-002 | `src/app/+contact-page/contact-page.component.ts:88-91` | error shown as a response screen |
| CONT-LH-001 | `src/app/+contact-page/contact-page.component.ts:31-31`, `src/app/+contact-page/contact-page.component.html:5-39`, `src/app/+contact-page/contact-page.service.ts:7-9` | fixed switch true |
| EXPR-BR-001 | `src/app/+experience-page/experience-page.component.html:9-13`, `src/assets/data/projectdissimilar/positions.json` | data order, newest first |
| EXPR-BR-002 | `src/app/+experience-page/experience-page.component.ts:38-40`, `src/app/+experience-page/experience-page.component.spec.ts` | Present suffix (generatePeriod) |
| EXPR-BR-003 | `src/app/+experience-page/experience-page.component.html:26-35` | expandable description |
| EXPR-BR-004 | `src/app/+experience-page/experience-page.component.html:36-47`, `src/app/+experience-page/career-timeline/career-timeline.component.html:1-19` | timeline content |
| EXPR-BR-005 | `src/app/+experience-page/career-timeline/career-timeline.component.ts:21-23`, `src/app/+experience-page/career-timeline/career-timeline.component.spec.ts` | "here" marker |
| EXPR-BR-006 | `src/app/+experience-page/experience-page.component.ts:46-53`, `src/app/+experience-page/experience-page.component.spec.ts:74-94` | jump to card |
| EXPR-BR-007 | `src/app/+experience-page/experience-projects/experience-projects.component.ts:25-43`, `src/app/+experience-page/experience-projects/experience-projects.component.html:1-12` | related projects |
| EXPR-BR-008 | `src/app/+experience-page/experience-page.component.html:56-78`, `src/assets/data/projectdissimilar/education.json` | education list |
| EXPR-BR-009 | `src/assets/data/projectdissimilar/positions.json`, `src/assets/data/projectdissimilar/career_progression.json` | "via Version 1" naming |
| EXPR-EC-001 | `src/app/+experience-page/experience-page.component.ts:42-44`, `src/app/+experience-page/experience-page.component.spec.ts:60-72` | exact name match |
| EXPR-EC-002 | `src/app/+experience-page/experience-projects/experience-projects.component.ts:29-33`, `src/assets/data/projectdissimilar/projects.json` | inactive included |
| EXPR-EC-003 | `src/app/+experience-page/experience-projects/experience-projects.component.ts:29-33`, `src/assets/data/projectdissimilar/projects.json` | personal has no card |
| EXPR-EC-004 | `src/app/+experience-page/experience-page.component.ts:57-67` | all four loads needed |
| EXPR-LH-001 | `src/app/+experience-page/experience-page.component.ts:23-23`, `src/app/+experience-page/experience-page.component.ts:27-27`, `src/app/+experience-page/experience-page.component.html:13-13`, `src/app/+experience-page/experience-page.component.spec.ts:74-94` | highlight never set; no style |
| EXPR-LH-002 | `src/app/+experience-page/experience-page.service.ts:14-19`, `src/app/+experience-page/experience-page.component.ts:63-63` | wrapper object |
| FAQS-BR-001 | `src/app/+faqs-page/faqs-block.component.html:9-22` | numbered accordion |
| FAQS-BR-002 | `src/app/+faqs-page/faqs-block.component.html:18-18` | answers keep formatting |
| FAQS-BR-003 | `src/app/+faqs-page/faqs-block.component.ts:28-32`, `src/app/+faqs-page/faqs-block.component.spec.ts` | back one step (navigateBack) |
| FAQS-EC-001 | `src/app/shared/navigation/navigation-items.ts:3-30`, `src/app/app.routes.ts:40-43` | not in menu; no animation key |
| FAQS-EC-002 | `src/app/+faqs-page/faqs-block.component.ts:34-40`, `src/assets/data/projectdissimilar/faqs_list.json` | flags never read |
| FAQS-LH-001 | `src/app/+faqs-page/faqs-block.component.ts:36-39`, `src/app/+faqs-page/faqs-block.component.spec.ts` | 500 ms pause (fakeAsync test) |
| FAQS-LH-002 | `src/app/+faqs-page/faqs-block.component.ts:28-32` | list cleared before leaving |
| PORT-BR-001 | `src/app/+portfolio-page/portfolio-page.component.ts:21-23`, `src/app/+portfolio-page/portfolio-page.component.spec.ts` | active only (activeProjects, "does not render inactive") |
| PORT-BR-002 | `src/app/+portfolio-page/portfolio-page.component.html:12-29`, `src/app/+portfolio-page/portfolio-page.component.ts:36-38` | tile behaviour |
| PORT-BR-003 | `src/app/+portfolio-page/project-details/project-details.service.ts:14-19`, `src/app/+portfolio-page/project-details/project-details.service.spec.ts:41-52` | matched by id |
| PORT-BR-004 | `src/app/+portfolio-page/project-details/project-details.component.ts:35-74`, `src/app/+portfolio-page/project-details/project-details.component.ts:112-123`, `src/app/+portfolio-page/project-details/project-details.component.html:16-20` | gallery with wrap-around |
| PORT-BR-005 | `src/app/+portfolio-page/project-details/project-details.component.ts:76-85`, `src/app/+portfolio-page/project-details/project-details.component.html:11-11`, `src/app/shared/swipe/swipe.directive.ts:30-42` | swipe direction |
| PORT-BR-006 | `src/app/+portfolio-page/project-details/project-details.component.ts:87-100` | arrow keys |
| PORT-BR-007 | `src/app/+portfolio-page/project-details/project-details.component.html:21-27` | hint with 2 or more images |
| PORT-BR-008 | `src/app/+portfolio-page/project-details/project-details.component.ts:102-106`, `src/app/+portfolio-page/project-details/project-details.component.html:48-63` | stack icons |
| PORT-BR-009 | `src/app/+portfolio-page/project-details/project-details.component.html:68-75`, `src/assets/data/projectdissimilar/project_details.json` | link only if present |
| PORT-BR-010 | `src/app/+portfolio-page/project-details/project-details.component.ts:108-110` | back in history |
| PORT-EC-001 | `src/app/+portfolio-page/project-details/project-details.component.ts:112-123`, `src/app/+portfolio-page/project-details/project-details.component.html:6-7` | unknown id shows empty page |
| PORT-EC-002 | `src/app/+portfolio-page/project-details/project-details.service.ts:14-19`, `src/app/app.routes.ts:44-48` | no active check |
| PORT-EC-003 | `src/assets/data/projectdissimilar/projects.json`, `src/assets/data/projectdissimilar/project_details.json` | flags disagree for 9, 10, 11 |
| SKIL-BR-001 | `src/app/+skills-page/skills-page.component.ts:13-19`, `src/app/+skills-page/skills-page.component.ts:44-48`, `src/app/+skills-page/skills-page.component.html:94-127` | group order and membership |
| SKIL-BR-002 | `src/app/+skills-page/skills-page.component.html:116-118`, `src/assets/data/projectdissimilar/skills_list.json` | live date versus stored months |
| SKIL-BR-003 | `src/app/+skills-page/skills-page.component.ts:50-75`, `src/app/+skills-page/skills-page.component.spec.ts` | label wording (convertMonths, calculateExperience) |
| SKIL-BR-004 | `src/app/+skills-page/skills-page.component.html:116-118` | always shown when recorded |
| SKIL-BR-005 | `src/app/+skills-page/skills-page.component.html:3-8`, `src/assets/data/projectdissimilar/skills_content.json` | heading and intro text |
| SKIL-BR-006 | `src/app/+skills-page/skills-page.component.html:10-34`, `src/assets/data/projectdissimilar/ai_capabilities.json` | evidence links |
| SKIL-BR-007 | `src/app/+skills-page/skills-page.component.html:60-92`, `src/assets/data/projectdissimilar/certifications.json` | certifications by issuer |
| SKIL-BR-008 | `src/app/+skills-page/skills-page.component.html:36-58`, `src/assets/data/projectdissimilar/claude_skills.json` | description and usage only |
| SKIL-BR-009 | `src/app/+skills-page/skills-page.component.html:36-127`, `src/app/+skills-page/skills-page.component.spec.ts` | closed by default, with counts |
| SKIL-EC-001 | `src/app/+skills-page/skills-page.component.ts:58-58`, `src/app/+skills-page/skills-page.component.ts:72-72` | decimal versus whole years |
| SKIL-EC-002 | `src/assets/data/projectdissimilar/skills_list.json`, `src/app/+skills-page/skills-page.component.html:116-118` | retired figure is stored |
| SITE-BR-001 | `src/app/shared/browser-detect/browser-detect.service.ts:8-13`, `src/app/app.component.html:1-3`, `src/app/shared/browser-unsupported/browser-unsupported.component.html:1-9` | allowlist |
| SITE-BR-002 | `src/app/app.routes.ts:9-14` | root to About |
| SITE-BR-003 | `src/app/shared/navigation/navigation-items.ts:3-30`, `src/app/shared/navigation/navigation.component.html:3-13` | menu items |
| SITE-BR-004 | `src/app/shared/navigation/navigation.component.ts:24-27`, `src/app/app.component.ts:23-29`, `src/app/app.component.html:5-8` | menu state |
| SITE-BR-005 | `src/app/animations.ts:9-41`, `src/app/app.component.html:11-12`, `src/app/app.component.ts:31-33` | page transitions |
| SITE-BR-006 | `src/app/app.routes.ts:49-52`, `src/app/404-page/page-not-found.component.html:1-3`, `src/app/404-page/page-not-found.component.ts:14-16` | 404 page |
| SITE-BR-007 | `src/app/shared/meta-tags/meta-tags.service.ts:14-16`, `src/app/shared/profile/profile.ts:1-7` | title format |
| SITE-BR-008 | `src/app/shared/meta-tags/meta-tags.service.ts:18-22`, `src/app/+contact-page/contact-page.component.ts:120-124`, `src/app/+skills-page/skills-page.component.ts:98-102` | descriptions |
| SITE-BR-009 | `src/app/shared/profile/profile.ts:1-7`, `src/app/shared/meta-tags/meta-tags.service.ts:10-12` | one shared source |
| SITE-BR-010 | `src/app/+about-page/about-page.service.ts:15-21`, `src/app/+skills-page/skills-page.service.ts:17-35` | static files only |
| SITE-EC-001 | `src/app/shared/browser-detect/browser-detect.service.ts:8-13`, `tools/visual-regression/README.md:5-5` | Edge blocked |
| SITE-EC-002 | `src/app/shared/meta-tags/meta-tags.service.ts:28-30` | wrong tag field |
| SITE-EC-003 | `src/app/shared/http/handle-http-error.ts:8-13` | logged only |
| SITE-LH-001 | `src/index.html:5-5`, `src/app/shared/profile/profile.ts:3-3` | static title copy |
| REL-BR-001 | `.github/workflows/ci.yml:14-23`, `.github/workflows/ci.yml:41-44`, `.github/workflows/ci.yml:62-65` | lint required |
| REL-BR-002 | `.github/workflows/ci.yml:25-34`, `jest.config.js:22-29` | tests and coverage floors |
| REL-BR-003 | `jest.config.js:15-21` | coverage exclusions |
| REL-BR-004 | `.github/workflows/ci.yml:3-7`, `.github/workflows/ci.yml:93-96` | publish from main only |
| REL-BR-005 | `.github/workflows/ci.yml:51-51`, `package.json:11-11` | base path |
| REL-BR-006 | `.releaserc.json:1-31`, `CLAUDE.md` | versions from commit messages (CI / Releases section) |
| REL-BR-007 | `.releaserc.json:24-28`, `scripts/set-version.js:19-31` | version stamp and bot commit |
| REL-BR-008 | `.github/workflows/ci.yml:66-91` | admin token, restricted environment |
| REL-BR-009 | `.github/workflows/ci.yml:9-11` | concurrency |
| REL-BR-010 | `scripts/set-version.js:10-14`, `scripts/set-version.js:26-29` | version format check |
| REL-BR-011 | `.github/workflows/ci.yml:18-21`, `.github/workflows/ci.yml:80-82`, `.nvmrc` | Node versions |
| REL-BR-012 | `.browserslistrc:8-12`, `src/app/shared/browser-detect/browser-detect.service.ts:8-13`, `src/polyfills.ts:21-30` | build targets match the browser allowlist; no compatibility shims |
| REL-BR-013 | `.github/workflows/ci.yml:108-128`, `tools/visual-regression/gallery_swipe.py:57-66` | gallery swipe gate |
| REL-LH-001 | `.github/workflows/ci.yml:52-57` | 404 copy, no-Jekyll marker |

<!-- baseline: f2cc0a8 -->
