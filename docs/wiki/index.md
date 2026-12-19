---
type: Index
title: folioAngular Wiki — Dense Map
description: One-pass map of the folioAngular Angular 10.2 portfolio SPA — directories, commands, conventions, and the file/test/fixture matrix.
resource: https://github.com/commitBlob/folioAngular/blob/81f40a98f5cdb372133e22aa668e9ef8770c046e
tags: [index, map, angular, portfolio-spa]
timestamp: 2026-07-08T00:00:00Z
anchors:
  - package.json@81f40a98f5cdb372133e22aa668e9ef8770c046e
  - .browserslistrc@81f40a98f5cdb372133e22aa668e9ef8770c046e
  - .nvmrc@81f40a98f5cdb372133e22aa668e9ef8770c046e
  - tsconfig.json@81f40a98f5cdb372133e22aa668e9ef8770c046e
  - src/assets/styles/vendors/_variables.scss@81f40a98f5cdb372133e22aa668e9ef8770c046e
  - .github/workflows/ci.yml@7ca86122bba7768d02af4eded82f38dd4cd65c14
  - angular.json@4c781856104a1fcf733fa98c884bf22b02111640
  - .releaserc.json@7ca86122bba7768d02af4eded82f38dd4cd65c14
  - src/index.html@c4391ece5b07a47b84f5591808f3588a37f9ea7c
  - src/app/app.routes.ts@b670ffd4cf1c46af1f319910c6ae57d6b0384402
  - src/app/app.component.ts@c4391ece5b07a47b84f5591808f3588a37f9ea7c
  - src/app/app.component.html@c4391ece5b07a47b84f5591808f3588a37f9ea7c
  - jest.config.js@1acd38236a0e26f9ede919d4e74e11ca6122ad6e
  - src/app/shared/shared.module.ts@4c781856104a1fcf733fa98c884bf22b02111640
  - src/app/shared/navigation/navigation-items.ts@c4391ece5b07a47b84f5591808f3588a37f9ea7c
  - src/app/shared/navigation/navigation.inteface.ts@c4391ece5b07a47b84f5591808f3588a37f9ea7c
  - src/app/shared/browser-detect/browser-detect.service.ts@c4391ece5b07a47b84f5591808f3588a37f9ea7c
  - src/app/shared/meta-tags/meta-tags.service.ts@73eaf99e33f220552a4eb003b02186ded2c33715
  - src/app/+about-page/about-page.service.ts@ef91dbc32e9816af0a2074aedf7b73ce0397bbe0
  - src/app/shared/profile/profile.ts@73eaf99e33f220552a4eb003b02186ded2c33715
---

# folioAngular — Dense Map

Angular 10.2 (Ivy, CLI 10.2, RxJS 6, TypeScript 4.0, Material 10) portfolio single-page app. No backend — every "API" call is `HttpClient.get()` against a static JSON file under `src/assets/data/projectdissimilar/`. 189 tracked files total; ~90 TypeScript sources under `src/app/`.

**Repo verdict:** small and highly greppable — one concept ≈ one small file for most of the tree. This map plus 4 domain pages is the whole wiki; do not expect (or add) a page per file.

Anchor SHA for this wiki build: `81f40a98f5cdb372133e22aa668e9ef8770c046e` (branch `feature/angular-10.2-upgrade`, not yet on `master`; anchors must be re-pointed at the merged commit if the merge rewrites SHAs, or `lint.js` fails in CI). Freshness is enforced by the linter — see [lint/README.md](./lint/README.md).

## Directory table of contents

| Path | What lives here |
|---|---|
| `src/app/+about-page/`, `+contact-page/`, `+experience-page/`, `+faqs-page/`, `+portfolio-page/`, `+skills-page/` | Lazy-loaded feature modules, one per route. See [feature-page-pattern.md](./feature-page-pattern.md). |
| `src/app/404-page/` | `PageNotFoundComponent` + `PageNotFoundModule`, eagerly imported into `AppModule` (not lazy). |
| `src/app/shared/` | Cross-cutting infra: `SharedModule`, `MaterialModule`, navigation, browser detection, meta tags. See [shared-infrastructure.md](./shared-infrastructure.md). |
| `src/app/app.routes.ts`, `animations.ts`, `app.component.*` | Root route table + router-transition animation wiring. See [routing-and-animation.md](./routing-and-animation.md). |
| `src/assets/data/projectdissimilar/*.json` | The entire "backend" — 10 static JSON fixtures fetched by feature services. |
| `src/assets/styles/` | All SCSS. Single entry point `src/assets/styles/main.scss` (wired via `angular.json:23-25`). **No component has `styleUrls`** — do not add one without checking this convention first. |
| `src/assets/fonts/` | Self-hosted FontAwesome webfonts. |
| `src/environments/` | `environment.ts` (`{production:false}`) / `environment.prod.ts` — only `production` flag, nothing else is read from it. |
| `src/testing/meta-stubs.ts` | Shared Jest stubs for `Meta`/`Title`/`MetaTagsService`, excluded from coverage. See [testing.md](./testing.md). |
| `.github/workflows/ci.yml` | Single pipeline: lint + test → build → deploy (Pages) / release (semantic-release). |
| `docs/wiki/` | This wiki. `docs/sass_structure.txt` is a pre-existing, unrelated note — leave as is. |

## Entry points + exact commands

Pinned to **Node 12.22.12** (`.nvmrc:1` = `12.22.12`, also read by CI). Angular 10 needs Node 12 or later (the upgrade guide's minimum; `@angular/cli@10` engines say ≥ 10.13). node-sass is not installed; SCSS compiles with dart-sass. Run `nvm use` before `npm ci`.

| Purpose | Command | Source |
|---|---|---|
| Install | `npm ci` (after `nvm use`) | — |
| Dev server | `npm start` → `ng serve --open --port 8888` | `package.json:8` |
| Dev build | `npm run build` → `ng build` | `package.json:9` |
| Prod build | `npm run build:prod` → `ng build --prod` | `package.json:10` |
| CI/Pages build | `npm run build:gh-pages` → `ng build --prod --base-href /folioAngular/` | `package.json:11` |
| Unit tests | `npm test` → `jest` | `package.json:12` |
| Tests, watch | `npm run test:watch` → `jest --watch` | `package.json:13` |
| Tests, CI mode + coverage | `npm run test:ci` → `jest --ci --coverage --runInBand` | `package.json:14` |
| Lint | `npm run lint` → `ng lint` | `package.json:15` |

CI job graph (`.github/workflows/ci.yml`): `lint` and `test` run in parallel on Node 12.22.12 (`node-version-file: .nvmrc`) → `build` (`needs: [lint, test]`, Node 12.22.12, runs `build:gh-pages`, then copies `dist/` to `site/`, adds `site/404.html` = copy of `index.html` and `site/.nojekyll`) → `deploy` (`needs: build`, push-to-master only, `actions/deploy-pages@v4`). `release` (`needs: [lint, test]`, push-to-master only) runs on **Node 22** (pinned, not `.nvmrc`) via `npx --yes -p semantic-release@24.2.9 -p @semantic-release/exec@6.0.3 -p @semantic-release/git@10.0.1 semantic-release` — semantic-release is deliberately absent from `devDependencies` to keep the lockfile clean. The job runs in the `release` environment (branch-restricted to `master`) and checks out and pushes with the `RELEASE_PAT` secret because `master` is protected (`.github/workflows/ci.yml:63-87`).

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
| Angular 10 toolchain pins | Tests run on Jest 24 with `ts-jest` 24 via `jest-preset-angular` 7 (ts-jest 23.1 transpiled without types, so every constructor parameter showed an unreachable branch and CI's coverage differed from a warm local cache); after any TypeScript or tsconfig change run `npx jest --clearCache` before trusting a coverage number. `typescript` is pinned to `4.0.8` because `@angular/compiler-cli@10.2.5` accepts `>=3.9 <4.1` (the 10.2 guide asks for 3.9; 4.0 is inside the peer range and the suite passes on it, but `ts-jest` 24 declares only a Jest peer). `tsconfig.json` targets `es2015` / module `es2020` (set by the 10 migration) and sets `importHelpers: true`, so `tslib` (now `^2`) must stay in `dependencies`; `src/tsconfig.spec.json` keeps `target: es5` / `commonjs` for Jest. `codelyzer` is `^6.0.2` (Angular `<13`, tslint `^5 || ^6`; 5.x stops at Angular 9 and had to be bumped by hand). `tslint` is `~6.1.0`; the 10 migration removed the `no-use-before-declare` rule and added a `deprecation` rule at warning severity (seven `subscribe(next, error)` warnings in specs). `zone.js` is `~0.10.3` to match the core peer. `@angular/cdk` and `@angular/material-moment-adapter` must match the `@angular/material` version (10.2.x), and Material is imported per component (`@angular/material/button`, …). SCSS is compiled by dart-sass (build-angular 0.1002); node-sass is no longer installed. Ivy is the default renderer and Jest needs no extra ngcc step (verified on a fresh `npm ci` with no build). `polyfills.ts` contains only `zone.js`: the core-js ES6 shims were removed because the app targets only the last two Chrome/Firefox versions. `AppModule` imports `HammerModule` (plus `import 'hammerjs'`) for the gallery's `(swipeleft)`/`(swiperight)` events; check it with `tools/visual-regression/gallery_swipe.py` after any Angular or Material upgrade. **Differential loading:** the CLI reads `.browserslistrc` (renamed from `browserslist` by the 10 migration, content unchanged) to decide whether an ES5 (`nomodule`) bundle set is built next to the ES2015 one. The file is narrowed to `last 2 Chrome versions`, `last 2 Firefox versions`, `Firefox ESR` because `BrowserDetectService` admits only those browsers, so a single bundle set is built (about 1.1 MB JS instead of 2.6 MB); if the allowlist widens, revisit it. **Upgrade caveats:** `ng update` from CLI 7 resolves peers against today's registry (Angular 22) and, with `--force`, rewrites core/RxJS/TypeScript to latest; CLI 8's `ng update` re-launches the registry's latest CLI (needs Node 16+) and ignores any skip variable, so it was run from a patched scratch copy; CLI 9 honours `NG_DISABLE_VERSION_CHECK=1`, so a clean scratch copy of the target CLI works. Always run `ng update` from a scratch copy, and restore any other worktrees under the project folder that the migrations rewrite (they edit `app.routes.ts` there too). | `package.json`, `tsconfig.json`, `browserslist`, `tslint.json` |
| Font Awesome `url()` paths are relative to the partial | `src/assets/styles/vendors/_variables.scss` sets `$fa-font-path: "../../fonts"`, relative to `styles/vendors/` where the `fa-*.scss` partials live, not to `main.scss`. Angular 10's `resolve-url-loader` rebases each `url()` against the root stylesheet. With `"../fonts"` the output became `./fonts/…` and the build failed with `Can't resolve './fonts/fa-solid-900.eot'`. Keep the comment in that file. | `src/assets/styles/vendors/_variables.scss:4-6` |
| No component styles | All SCSS routes through the single entry `src/assets/styles/main.scss` (`angular.json:23-25`); no `@Component` in the repo declares `styleUrls`. | `angular.json:23-25` |
| `faqs` and `**` routes have no `data.animation` | `getRouteAnimation()` returns `undefined` for these paths; the `'* <=> *'` transition still fires but with an undefined trigger value. Don't assume every route animates identically. | `src/app/app.routes.ts:40-43,49-52` |
| Route animation reads `activatedRouteData`, not `route.data` | `getRouteAnimation(outlet) { return outlet.activatedRouteData.animation; }`, called with the `#route="outlet"` template ref on `<router-outlet>`. | `src/app/app.component.ts:29-31`, `src/app/app.component.html:10-11` |
| Base href differs by build target | Dev/local: `<base href="/">` in `src/index.html:6`. GH Pages CI build overrides via `--base-href /folioAngular/` (`package.json:11`). Serving a `build:gh-pages` output at root (or vice versa) breaks all asset paths. | `src/index.html:6`, `package.json:11` |
| Coverage thresholds (global, hard gate) | `statements: 90, branches: 80, functions: 90, lines: 90`. `test:ci` (`jest --ci --coverage --runInBand`) fails the run if unmet. | `jest.config.js:15-22` |
| Coverage excludes | `*.module.ts`, `*.routes.ts`, `*.spec.ts`, `src/testing/**` are excluded from `collectCoverageFrom` — don't expect coverage numbers to include DI wiring. | `jest.config.js:8-14` |
| Conventional Commits drive releases | `fix:` and `perf:`→patch, `feat:`→minor, `feat!:`/`BREAKING CHANGE`→major (the semantic-release default rules, run with the `conventionalcommits` preset, whose package is added with an extra `-p` on the CI `npx` line); `chore(upgrade):` and `chore(deps):` are extra `releaseRules` that also give a patch and are listed under "Dependency Upgrades" in the notes (the notes generator's `types` list shows only feat, fix, perf, revert and those two scoped chores); every other prefix (`docs:`, `test:`, plain `chore:`, …) triggers no release and is left out of the notes. After tagging, `@semantic-release/exec` runs `scripts/set-version.js` (text replace in `package.json` and `package-lock.json`, so the v1 lockfile is untouched) and `@semantic-release/git` commits both as `chore(release): X.Y.Z [skip ci]`. `master` is protected, so the push uses the admin `RELEASE_PAT`. Do not edit the version fields by hand. | `.releaserc.json:1-31`, `scripts/set-version.js` |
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
| 404 | `404-page/page-not-found.component.ts` (eager, `PageNotFoundModule` imported directly in `AppModule`, `app.module.ts:15,33`) | `page-not-found.component.spec.ts` | none |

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
