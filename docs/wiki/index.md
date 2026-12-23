---
type: Index
title: folioAngular Wiki — Dense Map
description: One-pass map of the folioAngular Angular 20.3 portfolio SPA — directories, commands, conventions, and the file/test/fixture matrix.
resource: https://github.com/commitBlob/folioAngular/blob/c4391ece5b07a47b84f5591808f3588a37f9ea7c
tags: [index, map, angular, portfolio-spa]
timestamp: 2026-12-23T00:00:00Z
anchors:
  - package.json@cfe66eb
  - .browserslistrc@07cefe3f8a027ecd133c33c03c56c630cca685d0
  - .github/workflows/ci.yml@904b556
  - angular.json@cfe66eb
  - .releaserc.json@7ca86122bba7768d02af4eded82f38dd4cd65c14
  - src/index.html@c4391ece5b07a47b84f5591808f3588a37f9ea7c
  - src/app/app.routes.ts@b670ffd4cf1c46af1f319910c6ae57d6b0384402
  - src/app/app.component.ts@c6b4c2e
  - src/app/app.component.html@c4391ece5b07a47b84f5591808f3588a37f9ea7c
  - jest.config.js@52afd52
  - src/app/shared/shared.module.ts@4c781856104a1fcf733fa98c884bf22b02111640
  - src/app/shared/navigation/navigation-items.ts@c4391ece5b07a47b84f5591808f3588a37f9ea7c
  - src/app/shared/navigation/navigation.inteface.ts@c4391ece5b07a47b84f5591808f3588a37f9ea7c
  - src/app/shared/browser-detect/browser-detect.service.ts@cfe66eb
  - src/app/shared/meta-tags/meta-tags.service.ts@230150e
  - src/app/+about-page/about-page.service.ts@ef91dbc32e9816af0a2074aedf7b73ce0397bbe0
  - src/app/shared/profile/profile.ts@73eaf99e33f220552a4eb003b02186ded2c33715
---

# folioAngular — Dense Map

Angular 20.3 (Ivy, CLI 20.3 with the esbuild application builder, RxJS 6, TypeScript 5.8, Material 20 MDC) portfolio single-page app. No backend — every "API" call is `HttpClient.get()` against a static JSON file under `src/assets/data/projectdissimilar/`. 223 tracked files total; ~90 TypeScript sources under `src/app/`.

**Repo verdict:** small and highly greppable — one concept ≈ one small file for most of the tree. This map plus 4 domain pages is the whole wiki; do not expect (or add) a page per file.

Anchor SHA for this wiki build: `c4391ece5b07a47b84f5591808f3588a37f9ea7c` (branch `master`). Freshness is enforced by the linter — see [lint/README.md](./lint/README.md).

## Directory table of contents

| Path | What lives here |
|---|---|
| `src/app/+about-page/`, `+contact-page/`, `+experience-page/`, `+faqs-page/`, `+portfolio-page/`, `+skills-page/` | Lazy-loaded feature modules, one per route. See [feature-page-pattern.md](./feature-page-pattern.md). |
| `src/app/404-page/` | `PageNotFoundComponent` + `PageNotFoundModule`, eagerly imported into `AppModule` (not lazy). |
| `src/app/shared/` | Cross-cutting infra: `SharedModule`, `MaterialModule`, navigation, browser detection, meta tags. See [shared-infrastructure.md](./shared-infrastructure.md). |
| `src/app/app.routes.ts`, `animations.ts`, `app.component.*` | Root route table + router-transition animation wiring. See [routing-and-animation.md](./routing-and-animation.md). |
| `src/assets/data/projectdissimilar/*.json` | The entire "backend" — 10 static JSON fixtures fetched by feature services. |
| `src/assets/styles/` | All SCSS, as Sass modules: each partial `@use`s the variables and mixins it needs, and `main.scss` order is CSS order. Single entry point `src/assets/styles/main.scss` (wired via `angular.json:27-29`). **No component has `styleUrls`** — do not add one without checking this convention first. |
| `src/assets/fonts/` | Self-hosted FontAwesome webfonts. |
| `src/environments/` | `environment.ts` (`{production:false}`) / `environment.prod.ts` — only `production` flag, nothing else is read from it. |
| `src/testing/meta-stubs.ts` | Shared Jest stubs for `Meta`/`Title`/`MetaTagsService`, excluded from coverage. See [testing.md](./testing.md). |
| `.github/workflows/ci.yml` | Single pipeline: lint + test + gallery-swipe → build → deploy (Pages) / release (semantic-release). |
| `docs/wiki/` | This wiki. `docs/sass_structure.txt` is a pre-existing, unrelated note — leave as is. |

## Entry points + exact commands

Pinned to **Node 22.24.0** (`.nvmrc:1`, also read by CI); Angular CLI 20.3 needs `^20.19.0 || ^22.12.0 || >=24.0.0`. The lockfile is v2 (kept by npm 10). Run `nvm use` before `npm ci`.

| Purpose | Command | Source |
|---|---|---|
| Install | `npm ci` (after `nvm use`) | — |
| Dev server | `npm start` → `ng serve --open --port 8888` | `package.json:8` |
| Dev build | `npm run build` → `ng build` | `package.json:9` |
| Prod build | `npm run build:prod` → `ng build --configuration production` | `package.json:10` |
| CI/Pages build | `npm run build:gh-pages` → `ng build --configuration production --base-href /folioAngular/` | `package.json:11` |
| Unit tests | `npm test` → `jest` | `package.json:12` |
| Tests, watch | `npm run test:watch` → `jest --watch` | `package.json:13` |
| Tests, CI mode + coverage | `npm run test:ci` → `jest --ci --coverage --runInBand` | `package.json:14` |
| Lint | `npm run lint` → `ng lint` | `package.json:15` |

CI job graph (`.github/workflows/ci.yml`): `lint` and `test` run in parallel on Node 22 (`node-version-file: .nvmrc`); alongside them `gallery-swipe` serves `build:prod` with `spa_serve.py` and runs `gallery_swipe.py` (Python Playwright 1.66.1, the runner’s Edge) → `build` (`needs: [lint, test, gallery-swipe]`, Node 22, runs `build:gh-pages`, then copies `dist/` to `site/`, adds `site/404.html` = copy of `index.html` and `site/.nojekyll`) → `deploy` (`needs: build`, push-to-master only, `actions/deploy-pages@v4`). `release` (`needs: [lint, test, gallery-swipe]`, push-to-master only) runs on **Node 22** (pinned, not `.nvmrc`) via `npx --yes -p semantic-release@24.2.9 -p @semantic-release/exec@6.0.3 -p @semantic-release/git@10.0.1 semantic-release` — semantic-release is deliberately absent from `devDependencies` to keep release tooling out of the lockfile. The job runs in the `release` environment (branch-restricted to `master`) and checks out and pushes with the `RELEASE_PAT` secret because `master` is protected (`.github/workflows/ci.yml:63-87`).

## Convention / rule registry

Facts an agent cannot get from a single grep — read this before editing.

| Rule | Detail | Citation |
|---|---|---|
| Lazy route module syntax | Dynamic-`import()` `loadChildren`, form `() => import('./+X-page/x-page.module').then(m => m.XPageModule)` (path relative to `app.routes.ts`). The string form (`'app/+X-page/x-page.module#XPageModule'`) is removed in Angular 9; the Angular 8 migration rewrote it and kept bare `app/...` specifiers, which were then made relative so they do not depend on `baseUrl`. | `src/app/app.routes.ts:17,22,27,32,37,42` |
| `.routes.ts` export shape | Every feature `*.routes.ts` exports `const XRoutes: ModuleWithProviders<RouterModule> = RouterModule.forChild(routes)` (the generic is required from Angular 9/10; the 9 migration could not add it automatically here) — not a raw `Routes` array — and is imported straight into the module's `imports`. | `src/app/+about-page/about-page.routes.ts:6-12` |
| Services live in module `providers` | Never provided in a component; every feature module's `@NgModule({ providers: [XService] })`. | `src/app/+about-page/about-page.module.ts:18-20` |
| JSON fetch URLs | Always the literal relative string `'./assets/data/projectdissimilar/<name>.json'` passed to `HttpClient.get()` — not an environment-driven base URL. | `src/app/+about-page/about-page.service.ts:16,20` |
| Shared HTTP error handler | Every HTTP-backed service sets `private readonly handleError = handleHttpError` and uses `catchError(this.handleError)`. The shared function logs `'Whoops, something went wrong'` and rethrows an `Error` (not a string), so subscribers read `err.message`. Keep the `handleError` member name: the service specs call it. | `src/app/shared/http/handle-http-error.ts`, `src/app/+about-page/about-page.service.ts:6,11` (same alias in experience/faqs/portfolio/project-details/skills services) |
| RxJS 6 pipeable style, no `rxjs-compat` | Creation functions from `'rxjs'` (`of`, `throwError`, `forkJoin` (array form), `Subscription`), operators from `'rxjs/operators'` inside `.pipe(...)`. `rxjs-compat` is **not** installed, so RxJS 5 forms (`import 'rxjs/add/...'`, `Observable.of/throw/forkJoin`, `rxjs/Observable` deep imports, chained `.map()`/`.catch()`) will fail to compile. | `src/app/+about-page/about-page.service.ts:4-5` |
| Whitespace is stripped from templates | `preserveWhitespaces: false` (the Angular 6 default, also set explicitly) removes whitespace-only text between elements. Where a space or inline gap is visual, the container carries `ngPreserveWhitespaces`: about-page `.about-page-content` buttons, experience `@company` / `@school` lines, project-details `.dot_list` and `.gallery-hint`. Dropping the attribute reintroduces a pixel regression. | `src/tsconfig.app.json`, `src/app/+about-page/about-page.component.html:41`, `src/app/+experience-page/experience-page.component.html:18,57` |
| Social icon `type` drives link behaviour | `social_icons.json` entries are `in` (in-app `routerLink`, same tab), `ex` (external, `target=_blank` + `rel=noopener noreferrer`) or `dl` (CV download, the only link with `download`). Unknown types render no link and log a console error. The `dl` URL is relative to `<base href>` (`assets/…`, never `../assets/…`, which escapes `/folioAngular/` on GitHub Pages). Icon-only links need `aria-label`. | `src/app/+about-page/social-icon.ts`, `src/app/+about-page/about-page.component.html:33-39`, `src/assets/data/projectdissimilar/social_icons.json` |
| Angular 20 toolchain pins | Node 22.24.0, TypeScript `5.8.3` (exact pin; `@angular/compiler-cli@20.3` accepts `>=5.8 <6.0`), zone.js `~0.15.1`. `jest-preset-angular` 14 accepts Angular `<21`, and tests boot through its `setupZoneTestEnv()` (the `setup-jest` import is deprecated). Since Angular 14, entry points are resolved through `package.json` `exports` only (the nested `package.json` files are gone), which Jest 27 cannot read, so tests need Jest 29 with `ts-jest` 29 via `jest-preset-angular` 14; after any TypeScript or tsconfig change run `npx jest --clearCache` before trusting a coverage number. `jest.config.js` points `ts-jest` at `src/tsconfig.spec.json` through the preset’s `transform` entry, because the preset looks in the repo root. That tsconfig targets `es2016` / `commonjs` (Zone.js cannot patch native async/await) and overrides `moduleResolution` to `node`, because TypeScript rejects `bundler` with CommonJS. The preset’s transformer records constructor parameter types, so `emitDecoratorMetadata` is no longer set. `tsconfig.json` uses `moduleResolution: bundler` and `esModuleInterop` (so `moment` and `bowser` are default imports: `import * as` makes `moment` uncallable and stops `jest.spyOn` on Bowser), targets `ES2022` / module `es2020` with `useDefineForClassFields: false` (the CLI sets both itself; browser targets come from `.browserslistrc`) and sets `importHelpers: true`, so `tslib` must stay in `dependencies`. **Lint:** `ng lint` runs `@angular-eslint/builder` 20 with `typescript-eslint` 7, ESLint 8 and `eslint-plugin-deprecation` 3 (`.eslintrc.json`, which extends the two files in `tools/eslint/`: verbatim copies of the `ng-cli-compat` configs that angular-eslint 16 removed; effective rules unchanged by the 17 to 20 upgrades; angular-eslint 19 removed `no-host-metadata-property`, so `.eslintrc.json` keeps that ban with `no-restricted-syntax`); the rules mirror the old `tslint.json`, `deprecation/deprecation` is a warning, and type-aware rules read `src/tsconfig.lint.json`. The deprecation rule does not see deprecated keys inside object literals (router options, for example), so read the release notes as well. `@angular/cdk` must match the `@angular/material` version (20.2.x), and Material is imported per component (`@angular/material/button`, …). `themes/_theme.scss` uses `@use '@angular/material' as mat` (no `~`) and defines its own `$black-87-opacity` / `$white-87-opacity` (the deprecated `_theming` import is gone). **Material is MDC:** the theme uses the Material 2 API, which Material 18 and later prefix `m2-` (`m2-define-palette`, `m2-define-light-theme`), and takes a map with an explicit typography config that reproduces the pre-MDC type scale (15px panel headers, 14px panel content, no letter spacing). `styles/pages/_contact.scss` overrides internal MDC classes to keep underline-only, green-on-dark fields and a 38px submit button. The contact form is switched off (`contactDisabled = true`), so no screenshot or test covers those overrides: check them by hand (set the flag to `false` in the running dev page with `ng.getComponent`) after any Material upgrade. MDC does not float a `placeholder` as a label, so fields use `<mat-label>`; Material 17 antialiases those floating labels differently (accepted); its new `will-change: auto` on them explains about half of the pixel difference, the rest was not isolated. **Standalone:** Angular 19 makes declarations standalone by default, so every NgModule declaration carries `standalone: false`, and `angular.json` passes it to `ng generate`. `_theme.scss` includes `mat.elevation-classes()` and `mat.app-background()` (they replace `mat.core()`). **Templates:** since Angular 17 `@` and `}` are block syntax, so literal ones in text are written `&#64;` / `&#125;`. **Styles on destroy:** Angular 17 removes a component’s styles (Material’s included) when its last instance is destroyed; `capture.py` reloads per route and cannot see that, so also run `tools/visual-regression/nav_capture.py`. About-page buttons carry `mat-button` but that module does not import `MatButtonModule`, so they are plain styled buttons. The vendored Font Awesome partials call `math.div`. `polyfills.ts` contains only `import 'zone.js'`. **HTTP:** `AppModule` uses `provideHttpClient()` (`HttpClientModule` is deprecated), so class interceptors registered under `HTTP_INTERCEPTORS` are ignored; use `withInterceptors(...)`. `AppModule` imports `HammerModule` (plus `import 'hammerjs'`) for the gallery’s `(swipeleft)`/`(swiperight)` events; `angular.json` lists `bowser`, `hammerjs` and `moment` in `allowedCommonJsDependencies`, and `package.json` must keep `hammerjs` because some Material `ng update` runs delete it; the `gallery-swipe` CI job runs `tools/visual-regression/gallery_swipe.py` and fails if the swipe breaks. **Build:** the app uses the `@angular/build:application` builder (esbuild; the dev server is Vite). `angular.json` sets `outputPath: { base: "dist", browser: "" }`, which keeps the output in `dist/`; without the empty `browser` it moves to `dist/browser` and breaks CI’s `404.html` copy and `spa_serve.py dist`. It left the webpack `browser` builder because that one sets `ngDevMode`/`ngJitMode` only when minifying, so Angular 20 shipped its compiler code (1.10 MB initial against 984 kB). Production warns above an initial bundle of 1.05 MB. Angular 13 no longer builds an ES5 (`nomodule`) set; `.browserslistrc` (Chrome/Firefox only, matching `BrowserDetectService`) still drives CSS and JS targets. The CLI keeps a persistent build cache in `.angular/cache` (gitignored). `build:prod` and `build:gh-pages` use `--configuration production`; plain `npm run build` stays a dev build. Production builds inline critical CSS (`media="print" onload`). **Upgrade caveats:** run `ng update` from a clean tree with `NG_DISABLE_VERSION_CHECK=1`, naming `@angular-eslint/schematics` in the same command as core and CLI; npm 8 can fail with `ERESOLVE` over the old tree, in which case drop the `@angular*` and `typescript` entries from `node_modules` and the lockfile, `npm install`, then run each package’s `ng update --migrate-only` (no `--force`). Migrations also rewrite other worktrees under the project folder; restore those files. The contact form is a typed `FormGroup` built with `NonNullableFormBuilder`. `$fa-font-path` in `vendors/_variables.scss` is `../../fonts` because the CLI resolves `url()` from the imported partial. | `package.json`, `tsconfig.json`, `src/tsconfig.spec.json`, `.eslintrc.json`, `.browserslistrc` |
| No component styles | All SCSS routes through the single entry `src/assets/styles/main.scss` (`angular.json:27-29`); no `@Component` in the repo declares `styleUrls`. | `angular.json:27-29` |
| `faqs` and `**` routes have no `data.animation` | `getRouteAnimation()` returns `undefined` for these paths; the `'* <=> *'` transition still fires but with an undefined trigger value. Don't assume every route animates identically. | `src/app/app.routes.ts:40-43,49-52` |
| Route animation reads `activatedRouteData`, not `route.data` | `getRouteAnimation(outlet) { return outlet.activatedRouteData.animation; }`, called with the `#route="outlet"` template ref on `<router-outlet>`. | `src/app/app.component.ts:30-32`, `src/app/app.component.html:10-11` |
| Base href differs by build target | Dev/local: `<base href="/">` in `src/index.html:6`. GH Pages CI build overrides via `--base-href /folioAngular/` (`package.json:11`). Serving a `build:gh-pages` output at root (or vice versa) breaks all asset paths. | `src/index.html:6`, `package.json:11` |
| Coverage thresholds (global, hard gate) | `statements: 90, branches: 80, functions: 90, lines: 90`. `test:ci` (`jest --ci --coverage --runInBand`) fails the run if unmet. | `jest.config.js:22-29` |
| Coverage excludes | `*.module.ts`, `*.routes.ts`, `*.spec.ts`, `src/testing/**` are excluded from `collectCoverageFrom` — don't expect coverage numbers to include DI wiring. | `jest.config.js:15-21` |
| Conventional Commits drive releases | `fix:` and `perf:`→patch, `feat:`→minor, `feat!:`/`BREAKING CHANGE`→major (the semantic-release default rules, run with the `conventionalcommits` preset, whose package is added with an extra `-p` on the CI `npx` line); `chore(upgrade):` and `chore(deps):` are extra `releaseRules` that also give a patch and are listed under "Dependency Upgrades" in the notes (the notes generator's `types` list shows only feat, fix, perf, revert and those two scoped chores); every other prefix (`docs:`, `test:`, plain `chore:`, …) triggers no release and is left out of the notes. After tagging, `@semantic-release/exec` runs `scripts/set-version.js` (text replace in `package.json` and both version fields of the v2 `package-lock.json`) and `@semantic-release/git` commits both as `chore(release): X.Y.Z [skip ci]`. `master` is protected, so the push uses the admin `RELEASE_PAT`. Do not edit the version fields by hand. | `.releaserc.json:1-31`, `scripts/set-version.js` |
| `NavigationInteface` filename/identifier typo | File is `navigation.inteface.ts` (missing "r"), interface is `NavigationInteface`. Grepping for "interface" will miss it; new code must import the misspelled name to match. | `src/app/shared/navigation/navigation.inteface.ts:1` |
| Nav items ≠ full route set | `GlobalNavigation` (5 items: about/skills/experience/portfolio/contact) omits `faqs` entirely — `/faqs` is only reachable by direct URL. | `src/app/shared/navigation/navigation-items.ts:3-30` |
| `SharedModule` re-exports `FormsModule` without importing it | `exports: [..., FormsModule, ...]` while only `ReactiveFormsModule` is in `imports` — legal Angular (re-export doesn't require import) but easy to misread as a bug. `forRoot()` returns `{ ngModule: SharedModule, providers: [] }` — a no-op used only by `AppModule`; feature modules import plain `SharedModule`. | `src/app/shared/shared.module.ts:19-27,32-37` |
| `SharedModule` depends on a feature subfolder | `SharedModule` imports/exports `ProjectDetailsModule` from `../+portfolio-page/project-details/...` — shared infra reaching into a specific feature page. `ProjectDetailsComponent` is also routed **eagerly** (not lazy) directly from root `app.routes.ts:6,45-47`, unlike every other page. | `src/app/shared/shared.module.ts:10,24` |
| CLAUDE.md's "same four files" claim is not accurate | See [feature-page-pattern.md](./feature-page-pattern.md) for every deviation (faqs has no `*-page.component`; contact service does no HTTP; project-details has no `.routes.ts`; experience's nested components have no per-folder module). Code wins — treat the four-file shape as the common case, not an invariant. | n/a — cross-file finding |
| Docker deployment section in CLAUDE.md is unverified | CLAUDE.md (root) mentions `nginx-custom.conf` and an nginx Docker deployment; **no `Dockerfile` or `nginx*` file exists anywhere in the tracked tree** (confirmed via `git ls-files` glob, this run). Treat that CLAUDE.md paragraph as stale/aspirational until such a file is added. | n/a — absence confirmed against `git ls-files` |
| Page `<title>` vs `MetaTagsService.roleTitle` — resolved | Was flagged as two disagreeing sources of truth (`src/index.html:5` vs `meta-tags.service.ts:7`); fixed by extracting name/role/company/site-URL into `src/app/shared/profile/profile.ts`, which `MetaTagsService` and `AboutPageComponent` both read. `index.html` itself is static (outside Angular's DI, overwritten by `Title.setTitle` on bootstrap) so it still can't import the constant — it stays a manually-synced third copy, currently in sync. | `src/app/shared/profile/profile.ts`, `src/index.html:5`, `src/app/shared/meta-tags/meta-tags.service.ts:7-9` |
| Browser gate is a string-equality allowlist, not a UA regex | `BrowserDetectService.chromeOrFirefoxCheck()` uses Bowser's `getBrowserName()` and passes only for the literal strings `'Chrome'` or `'Firefox'` — every other browser (including Edge, Safari, Chromium forks Bowser doesn't label exactly "Chrome") renders `BrowserUnsupportedComponent` instead of the app. | `src/app/shared/browser-detect/browser-detect.service.ts:8-13` |

## File / test / fixture matrix

| Domain | Key source file(s) | Spec(s) | JSON fixture(s) consumed |
|---|---|---|---|
| About | `+about-page/about-page.component.ts`, `.service.ts` | `about-page.component.spec.ts`, `about-page.service.spec.ts` | `profile_pictures.json`, `social_icons.json` |
| Contact | `+contact-page/contact-page.component.ts`, `.service.ts` (no HTTP — `submitForm()` returns `Observable.of(null)`, `contact-page.service.ts:8-10`) | `contact-page.component.spec.ts`, `contact-page.service.spec.ts` | none |
| Experience | `+experience-page/experience-page.component.ts`, `.service.ts`, nested `experience-projects/experience-projects.component.ts`, `career-timeline/career-timeline.component.ts` (both declared directly in `experience-page.module.ts:17-20`, no per-folder module) | `experience-page.component.spec.ts`, `.service.spec.ts`, `experience-projects.component.spec.ts`, `career-timeline.component.spec.ts` | `projects.json` (wrapped `{payload: res}`, `experience-page.service.ts:13-17`), `positions.json`, `education.json`, `career_progression.json` |
| FAQs | `+faqs-page/faqs-block.component.ts` (page component — **not** named `faqs-page.component.ts`), `.service.ts` | `faqs-block.component.spec.ts`, `faqs-page.service.spec.ts` | `faqs_list.json` |
| Portfolio | `+portfolio-page/portfolio-page.component.ts`, `.service.ts` + nested `project-details/project-details.component.ts`, `.service.ts` (no `.routes.ts`; routed eagerly from root, see rule registry) | `portfolio-page.component.spec.ts`, `.service.spec.ts`, `project-details.component.spec.ts`, `.service.spec.ts` | `projects.json`, `project_details.json` (filtered client-side by `String(item.id) === String(projectId)`, `project-details.service.ts:15`) |
| Skills | `+skills-page/skills-page.component.ts`, `.service.ts`, `skills.interface.ts` (only service with a typed return: `Observable<SkillsInterface[]>`) | `skills-page.component.spec.ts`, `.service.spec.ts` | `skills_list.json`, `skills_content.json` |
| Navigation | `shared/navigation/navigation.component.ts`, `.service.ts`, `navigation-items.ts`, `navigation.inteface.ts` (typo'd filename) | `navigation.component.spec.ts`, `.service.spec.ts` | none (static in-memory array) |
| Browser gate | `shared/browser-detect/browser-detect.service.ts` (Bowser-based), `shared/browser-unsupported/browser-unsupported.component.ts` | `browser-detect.service.spec.ts`, `browser-unsupported.component.spec.ts` | none |
| Meta tags | `shared/meta-tags/meta-tags.service.ts` | `meta-tags.service.spec.ts`; consumers use `src/testing/meta-stubs.ts` (`metaSpy`, `titleSpy`, `metaTagsServiceStub`) | none |
| App shell | `app.component.ts/html`, `app.module.ts`, `app.routes.ts`, `animations.ts` | `app.component.spec.ts` | none |
| 404 | `404-page/page-not-found.component.ts` (eager, `PageNotFoundModule` imported directly in `AppModule`, `app.module.ts:15,32`) | `page-not-found.component.spec.ts` | none |

Full JSON fixture inventory (`src/assets/data/projectdissimilar/`): `career_progression.json`, `education.json`, `faqs_list.json`, `positions.json`, `profile_pictures.json`, `project_details.json`, `projects.json`, `skills_content.json`, `skills_list.json`, `social_icons.json`.

## Domain pages

| Page | Type | Covers |
|---|---|---|
| [feature-page-pattern.md](./feature-page-pattern.md) | Convention | The canonical component/module/routes/service shape and every deviation from it across the 6 feature-page folders. |
| [routing-and-animation.md](./routing-and-animation.md) | ControlFlow | How `app.routes.ts` → `app.component.html` → `app.component.ts` → `animations.ts` cooperate to animate route transitions; the eager `ProjectDetailsComponent` route. |
| [shared-infrastructure.md](./shared-infrastructure.md) | Subsystem | `SharedModule`/`MaterialModule` composition, navigation-vs-routes mismatch, browser gate, meta-tags quirks. |
| [testing.md](./testing.md) | Playbook | Jest config, coverage thresholds, jsdom mock rationale, canonical service-spec and component-spec patterns to copy for new tests. |

Not documented as separate pages (greppable in one file, or a single CI/config file already fully described above): individual feature components/templates, the SCSS tree, `angular.json`/`.releaserc.json`/`tsconfig*.json` contents beyond what's in this map, `environments/*.ts`.

## Provenance

See [repos.json](./repos.json) for machine-readable provenance and [log.md](./log.md) for the append-only change history. Staleness is enforced by [lint/lint.js](./lint/lint.js) — see [lint/README.md](./lint/README.md).
