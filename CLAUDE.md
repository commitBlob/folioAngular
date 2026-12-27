# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Wiki

For a dense map of this repo (directory ToC, convention/gotcha registry, file/test/fixture matrix) and 4 domain pages on routing/animation, the feature-page pattern (and its real deviations), shared infrastructure, and testing, start at **[docs/wiki/index.md](./docs/wiki/index.md)**. It is anchored to git SHAs and checked for staleness by `node docs/wiki/lint/lint.js` (see [docs/wiki/lint/README.md](./docs/wiki/lint/README.md)) — if that command reports `STALE` pages, treat their claims as unverified until re-checked against current code.

## Business logic

Plain-English business rules (what each page does and why, edge cases, legacy workarounds, open questions) are in **[docs/BUSINESS_LOGIC/README.md](./docs/BUSINESS_LOGIC/README.md)**, one file per domain. Rule IDs are permanent. Every rule is traced to code lines in the index's traceability appendix; check for drift with the CLARO `staleness_check.py` script before trusting it.

## Toolchain

Node 22.24.0 is the pinned toolchain version (`.nvmrc`, also read by CI); Angular CLI 22.3 needs `^22.22.3 || ^24.15.0 || >=26.0.0`. Run `nvm use` before installing. The lockfile is v2 (kept by npm 10).

## Commands

```bash
npm start              # Dev server on port 8888 (open, host 0.0.0.0)
npm run build          # Dev build → dist/
npm run build:prod     # Production build → dist/
npm run build:gh-pages # Production build with --base-href /folioAngular/ (used by CI)
npm test               # Jest unit tests
npm run test:watch     # Jest in watch mode
npm run test:ci        # Jest with coverage (CI mode; thresholds in jest.config.js)
npm run lint           # ESLint 10 (angular-eslint; flat config in eslint.config.js)
```

## Architecture

Angular 22.3 portfolio SPA (Ivy renderer, Angular CLI 22.3 with the `@angular/build` application builder (esbuild; output in `dist/`), RxJS 6 without `rxjs-compat`, TypeScript 6.0 (`strict: false`), Angular Material 22 with MDC components). The app is NgModule-based: every component, directive and pipe declared in a module needs `standalone: false` (the default is standalone from Angular 19; `angular.json` makes `ng generate` add the flag). Components are OnPush by default from Angular 22: every existing component declares `changeDetection: ChangeDetectionStrategy.Eager`, and a new one needs it too unless it is written for OnPush. Workspace config is `angular.json`. All data is static JSON fetched via `HttpClient` from `./assets/data/projectdissimilar/*.json` — there is no backend. HTTP is wired with `provideHttpClient()` in `AppModule`: an interceptor must be registered with `withInterceptors(...)`, because a class registered under `HTTP_INTERCEPTORS` is silently ignored.

### Feature modules (`src/app/+*-page/`)

Each page is a lazy-loaded feature module using the `+` prefix convention. Most page folders follow a four-file shape — `*.component.ts`, `*.module.ts`, `*.routes.ts`, `*.service.ts` — but several deviate (e.g. `+faqs-page` has no `faqs-page.component.ts`; `+portfolio-page/project-details` has no `.routes.ts` and is routed eagerly). See [feature-page-pattern.md](./docs/wiki/feature-page-pattern.md) for the full pattern and every deviation before assuming uniformity. Services fetch static JSON from `src/assets/data/`; components are presentational.

Routes are registered in `app.routes.ts` via dynamic-`import()` `loadChildren` with relative paths (the string form is removed in Angular 9). Each route carries a `data: { animation: '...' }` key consumed by the router animation in `app.component.ts`.

Templates use built-in control flow (`@if`, `@for`, `@switch`); `angular-eslint` fails lint on `*ngIf`/`*ngFor`/`ngSwitch`. The app stays zone-based: `main.ts` passes `provideZoneChangeDetection()` to the bootstrap.

### Shared infrastructure

- `SharedModule` — re-exports common deps (Material, Router, ReactiveFormsModule, NavigationModule, ProjectDetailsModule). Import this in feature modules instead of importing individual pieces.
- `MaterialModule` (`src/app/shared/materialModule.ts`) — centralises all Angular Material imports.
- `animations.ts` — defines `routerAnimation` (slide-in/out), applied at the `AppComponent` level.
- `BrowserDetectService` — checks for Chrome/Firefox; `AppComponent` shows `BrowserUnsupportedComponent` if unsupported.
- Navigation items are defined statically in `src/app/shared/navigation/navigation-items.ts`.
- Profile data (name, role title, current company, site URL/OG image) is defined once in `src/app/shared/profile/profile.ts`, consumed by `MetaTagsService` and `AboutPageComponent` — the two previously had independent, drifted copies.

### Styling

No component-level styles. All SCSS lives in `src/assets/styles/` and is loaded with `@use` from `src/assets/styles/main.scss` (the single entry point configured in `angular.json`). Sass modules do not share a global scope: each partial must `@use` the variables and mixins it needs (for example `@use '../base/color' as *;`). Structure: `base/`, `components/`, `layout/`, `pages/`, `themes/`, `utils/`, `vendors/`. FontAwesome is self-hosted in `src/assets/fonts/`.

### Testing

Unit tests use Jest (`jest.config.js`, Jest 30 with `jest-preset-angular` 16), bootstrapped via `src/setup-jest.ts` with browser-API mocks in `src/setup-jest-global-mocks.ts`. Shared test stubs live in `src/testing/`. `src/testing/content-images.spec.ts` checks every picture embedded in the content JSON: use a full `data:image/...;base64,` value for gallery pictures and icons, raw base64 for `mainImage`, and `"gallery": []` for a project with no pictures. Never add a placeholder.

### Visual regression

`tools/visual-regression/` captures full-page screenshots of every route at desktop and mobile widths, and pixel-diffs two runs (Playwright for Python driving the installed Edge). `capture.py` reloads per route; `nav_capture.py` walks all routes in one page load to catch styles lost or leaked between views. Take a baseline before any layout-affecting change, especially each Angular upgrade step, and diff both `ng serve` and a served `build:prod` against it. See its README.

### CI / Deployment / Releases

Single pipeline in `.github/workflows/ci.yml` (push + PR to `master`):

- **lint** and **test** run in parallel on Node 22 (`.nvmrc`).
- **build** (Node 22) runs `build:gh-pages`, adds `404.html` (copy of `index.html`, the GitHub Pages SPA fallback) and `.nojekyll`, and uploads the Pages artifact.
- **gallery-swipe** serves a `build:prod` bundle and runs `tools/visual-regression/gallery_swipe.py` and `image_check.py` (every picture on every page must draw) in the runner's Microsoft Edge (Playwright for Python); **build** and **release** wait for it.
- **deploy** (master pushes only) publishes to GitHub Pages: <https://commitblob.github.io/folioAngular/>.
- **release** (master pushes only, Node 22 — semantic-release needs ≥ 20) runs semantic-release via npx (deliberately *not* in devDependencies, to keep the app lockfile free of release tooling). Config in `.releaserc.json`: analyses Conventional Commits (preset `conventionalcommits`, loaded through an extra `-p` package on the `npx` line, plus rules that let `chore(upgrade)` and `chore(deps)` release), then creates a git tag `vX.Y.Z` and publishes a GitHub Release with auto-generated notes via `@semantic-release/github`. After tagging, `@semantic-release/exec` runs `scripts/set-version.js` to stamp the new version into `package.json` and `package-lock.json` (text replace of both version fields, so nothing else in the lockfile changes), and `@semantic-release/git` commits both as `chore(release): X.Y.Z [skip ci]`. `master` is protected (PR + code-owner review), so the job checks out and pushes with the `RELEASE_PAT` secret (an admin token; `enforce_admins` is off) instead of `GITHUB_TOKEN`. Never edit the `version` fields by hand — the release job owns them. Nothing in the app reads the version.

Use Conventional Commit messages (`fix:` and `perf:` → patch, `feat:` → minor, `feat!:`/`BREAKING CHANGE` → major). Dependency and toolchain upgrades are committed as `chore(upgrade):` (or `chore(deps):`): they also cut a patch release and are listed under "Dependency Upgrades" in the release notes. Other types (`chore:`, `docs:`, `test:`, …) trigger no release and do not appear in the notes.

- **Docker**: no `Dockerfile` or nginx config exists in this repo as of the current wiki anchor SHA — a prior version of this file described an nginx-based deployment that is not present in the tracked tree. Verify before relying on it; GitHub Pages (above) is the only deployment path currently wired in CI.

## Learning from feedback

Load the `folio-work` skill before changing anything here: it holds what earlier feedback taught. When the owner corrects you, or has to ask for something you should have done unprompted, record the lesson in the same change by following "Record a lesson" in the `folio-improve` skill. That skill also describes the scheduled review of pull request feedback. `npm run lint` checks that every recorded lesson is really in place.

## Definition of Done

- `npm run lint` exits 0.
- `npm run test:ci` exits 0 (enforces the coverage thresholds in `jest.config.js`).
- `node docs/wiki/lint/lint.js` exits 0 (no stale wiki anchors) if `docs/wiki/` or any file it anchors changed.
