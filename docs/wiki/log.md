---
type: Log
title: Wiki Change Log
description: Append-only history of wiki builds and re-anchors for docs/wiki.
resource: https://github.com/commitBlob/folioAngular/blob/c4391ece5b07a47b84f5591808f3588a37f9ea7c/docs/wiki
tags: [log]
timestamp: 2026-07-08T00:00:00Z
anchors: []
---

# Wiki Change Log

Append entries to the top... no — append to the **bottom**, newest last, so `grep "^## \[" log.md | tail` shows the most recent entries. Every entry starts with `## [YYYY-MM-DD] <op> | <summary>`.

## [2026-07-08] build | Initial wiki build, anchor c4391ece5b07a47b84f5591808f3588a37f9ea7c

Scope: `INGEST_SCOPE=root`, full repo (189 tracked files, ~90 TS sources under `src/app/`). Repo assessed as small/highly-greppable (operating principle 6) — produced the dense `index.md` map plus 4 domain pages that each clear the N_COMPRESS=3 bar:

- `feature-page-pattern.md` — spans 6 feature-page folders (~30 files); corrects CLAUDE.md's false "same four files" claim.
- `routing-and-animation.md` — non-obvious control flow across 4 files (`app.routes.ts`, `app.component.ts/html`, `animations.ts`).
- `shared-infrastructure.md` — coupling invisible from any single file across 6 files under `src/app/shared/`.
- `testing.md` — Jest config + jsdom mock rationale + spec patterns spanning ~25 spec files + 4 infra files.

Also updated root `CLAUDE.md` to link to this wiki, fix the "same four files" overstatement, and correct/flag the Docker/nginx paragraph (referenced files not present in the tracked tree as of this SHA).

Flagged as UNKNOWN / discrepancy (code wins, doc did not match):
- `nginx-custom.conf` / `Dockerfile` referenced by prior `CLAUDE.md` — absent from `git ls-files` at this SHA.
- `src/index.html:5` page `<title>` role string vs `MetaTagsService.roleTitle` (`meta-tags.service.ts:7`) — two disagreeing sources of truth, not resolved by this run.
- `MetaTagsService.setTwitterCard()` uses `value` instead of `content` (`meta-tags.service.ts:25-27`) — flagged, not changed (documentation task, not a bug-fix task).

## [2026-08-15] fix | Consolidated name/roleTitle/currentCompany/siteUrl into src/app/shared/profile/profile.ts

Resolved the `index.html`-vs-`MetaTagsService.roleTitle` mismatch flagged in the 2026-07-08 build entry above. New file `src/app/shared/profile/profile.ts` (plain exported const, no DI) is now the single source for `name`, `roleTitle`, `currentCompany`, `siteUrl`, `ogImage`. `MetaTagsService` and `AboutPageComponent` both read from it instead of hardcoding their own copies. Also fixed two stale values discovered in the process: `currentCompany` was `'Ntegra'` (a 2019–2021 job per `positions.json`), corrected to `'Version 1'`; and `about-page.component.ts`'s OG/Twitter tags hardcoded the retired `http://maro.guru` domain four times, corrected to the actual GitHub Pages host `https://commitblob.github.io/folioAngular/`. `src/index.html:5` still can't import the constant (static shell, outside Angular's DI) — left as a manually-synced copy, currently in sync. Updated `index.md`'s gotcha table and this page's `shared-infrastructure.md` section accordingly; anchor SHAs for touched files still need bumping to this change's commit hash (see `docs/wiki/lint/README.md` re-anchoring step).

## [2026-08-15] fix | Wiki linter now line-ending agnostic; dead type annotation fixed in project-details

Two unrelated fixes from the same bug-hunt session.

1. `docs/wiki/lint/lint.js`'s frontmatter parser assumed bare-LF line endings (`^---\n` fence regex). This repo has `core.autocrlf=true`, so every wiki page is CRLF on a Windows checkout — the regex silently failed to match `---\r\n`, and `parseFrontmatter` returned `null` for every page, producing a false `ERROR ... missing or invalid frontmatter (no \`type\`)` for all 6 pages regardless of actual staleness. Invisible on the LF-checkout CI runners this repo actually uses, but broke the linter for any Windows contributor — even though root `CLAUDE.md`'s Definition of Done calls for running it whenever `docs/wiki/` changes. Fixed by normalizing CRLF→LF immediately after every `fs.readFileSync` and after the `git show` output used for historical comparison, so all downstream regex/split logic in the file operates on one consistent convention regardless of checkout platform. `docs/wiki/lint/README.md` gained one sentence documenting this. Re-running the fixed linter against the real (CRLF) working tree surfaced two **genuine**, previously-masked stale anchors, left unresolved by this entry (out of scope — re-anchoring is a deliberate separate step per the linter's own README): `feature-page-pattern.md ← src/app/+about-page/about-page.component.ts` (changed in `73eaf99`) and `index.md ← package.json` (changed in `6997297`).
2. `src/app/+portfolio-page/project-details/project-details.component.ts:24` declared `activeImageTitle: '';` — a type annotation (frozen `""` string-literal type), not the initialiser (`= ''`) every sibling field around it uses. Field was actually `undefined` at runtime despite the type claiming only `''` was valid; only compiled because `galleryList = []` is untyped `any[]`, so assignments to it were always `any`. Fixed to `activeImageTitle = '';`, which also let two pre-existing `as any` casts in `project-details.component.spec.ts` be removed as no longer necessary. Not referenced anywhere in `docs/wiki/`; `project-details.component.ts` is not anchor-pinned in any wiki page's frontmatter, so no re-anchoring needed.

Both verified via `npm run lint`, `npm run test:ci` (133/133 passing, coverage above `jest.config.js` gate), and `npm run build`.

## [2026-12-13] update | Angular 5.2 → 6.1 upgrade; social-icon fix; shared HTTP error handler; release version sync

Anchors re-verified and bumped to `ef91dbc`. `.angular-cli.json` is gone, so the index now anchors `angular.json`. Changes reflected in the wiki: RxJS 6 pipeable style without `rxjs-compat`; `preserveWhitespaces: false` with `ngPreserveWhitespaces` on five containers; `handleHttpError` replaces six copied `handleError` methods (`src/app/shared/http/handle-http-error.ts`, rethrows an `Error`); the social icon `type` contract (`in`/`ex`/`dl`, base-relative CV URL); and the release job now stamps `package.json`/`package-lock.json` and pushes with `RELEASE_PAT` from the `release` environment.

Verified with `npm run lint`, `npm run test:ci` (149/149), `npm run build:gh-pages`, and `tools/visual-regression` (0.000% against the 5.2 baseline).

## [2026-12-13] update | Angular 6.1 → 7.2 upgrade (core/CLI 7.3, TypeScript 3.2, Material 7.3)

`package.json` anchor bumped to `5fd3075`; version claims in `index.md`, `shared-infrastructure.md`, `CLAUDE.md` and `README.md` now say Angular 7.2. New `index.md` row "Angular 7 toolchain pins" (TypeScript `>=3.1.1 <3.3`, `importHelpers` + `tslib`, codelyzer 4.5, matching Material/CDK versions, and why `ng update` on CLI 7 must not be used with `--force`). Local Node was found to be 9.11.2 while `.nvmrc`/CI use Node 10; the upgrade was verified on Node 10.24.1.

Verified with `npm run lint` (0 warnings), `npm run test:ci` (150/150, branches 62/62 after the Jest 24 upgrade below), `npm run build:gh-pages` and `build:prod`, and `tools/visual-regression` against the 6.1 baseline: worst screen 0.101% for both `ng serve` and the prod bundle, smoke 6/6. Known gap: 25 production advisories on `@angular/*` 7.x have no patched 7.x release; they clear only by moving up.

## [2026-12-13] fix | Jest 24, ts-jest 24, jest-preset-angular 7 (CI coverage gate)

CI failed the 80% branch gate at 79.91% (175/219) while a local warm run said 81.97%. Cause: ts-jest 23.1 transpiled without types, so every constructor parameter and decorated member emitted an unreachable `typeof X === "function" ? X : Object` fallback (44 uncovered branches), and a stale Jest cache had hidden it locally. Moved to Jest 24.9, ts-jest 24.3 and jest-preset-angular 7.1.1 (type-aware emit); `jest.config.js` now uses `setupFilesAfterEnv` and the preset's own ts-jest globals. Thresholds unchanged. `testing.md` and the `index.md` toolchain row updated and re-anchored to `1acd382`. Verified cold-cache: 150/150 tests, statements 98.66%, branches 62/62, lint clean, `build:gh-pages` OK.

## [2026-12-13] update | Angular 7.2 → 8.2 upgrade (core/CLI 8.3, TypeScript 3.5, Material 8.2)

Anchors re-verified and bumped to `b670ffd` (`package.json`, `app.routes.ts`, `materialModule.ts`, new `browserslist`). Changes reflected: lazy routes use dynamic `import()` with relative paths (`index.md`, `routing-and-animation.md`, `feature-page-pattern.md`); Material is imported per component (`shared-infrastructure.md`); the toolchain row now covers TypeScript 3.5.3, es2015 target, dart-sass, codelyzer 5, and differential loading with `browserslist` narrowed to Chrome/Firefox (one bundle set, JS 2640 KB to 1127 KB); the `ng update` caveat now includes CLI 8's re-launch of the registry's latest CLI. `CLAUDE.md` and `README.md` versions updated.

Verified cold-cache with `npm run lint`, `npm run test:ci` (150/150, branches 62/62, statements 97.03%), `build:prod`, `build:gh-pages`, and `tools/visual-regression` against the 7.2 baseline: all 22 screens 0.000% for both `ng serve` and the production bundle, smoke 6/6. Known gap: `npm audit --production` still reports 9 moderate / 15 high advisories on `@angular/*` with no patched 8.x release.

## [2026-12-19] update | Angular 8.2 → 9.1 upgrade (Ivy; core/CLI 9.1, TypeScript 3.8, Material 9.2)

Anchors re-verified and bumped to `4c78185` (`package.json`, `angular.json`, `shared.module.ts`, `app.module.ts`, the `*.routes.ts` and service-spec anchors). Changes reflected: Ivy is the default renderer; `*.routes.ts` and `SharedModule.forRoot()` use `ModuleWithProviders<…>` (the migration could not type the six routes files); service specs use `TestBed.inject`; `AppModule` imports `HammerModule` for the gallery swipe, checked by the new `tools/visual-regression/gallery_swipe.py`; `polyfills.ts` is zone.js only (core-js ES6 shims removed); the toolchain row now covers TypeScript 3.8.3, zone.js 0.10, codelyzer 5.1, Material 9.2, and that CLI 9 honours `NG_DISABLE_VERSION_CHECK=1` (CLI 8 did not). The Node note no longer blames node-sass, which has not been installed since 8.2 (the pin is `.nvmrc` plus CI; CLI 9.1 needs Node ≥ 10.13). `CLAUDE.md` and `README.md` versions updated.

Verified cold-cache and from a fresh `npm ci` with no prior build (what CI does): `npm run lint`, `npm run test:ci` (150/150, branches 62/62, statements 97.03%), `build:prod`, `build:gh-pages`, and `tools/visual-regression` against the 8.2 baseline: all 22 screens 0.000% for both `ng serve` and the production bundle, smoke 6/6, gallery swipe passes on 8.2 and 9.1. JavaScript 1127 KB to 1093 KB (polyfills 96 KB to 36 KB, main 926 KB to 1021 KB). Known gap: `npm audit --production` still reports 9 moderate / 15 high advisories on `@angular/*` with no patched 9.x release.

## [2026-12-19] update | Angular 9.1 → 10.2 upgrade (core/CLI 10.2, TypeScript 4.0, Material 10.2, Node 12)

Anchors re-verified and bumped to `07cefe3` (`package.json`, `angular.json`, new `.browserslistrc` replacing `browserslist`, and `about-page.service.spec.ts`). Changes reflected: Node 12 is the pinned toolchain (`.nvmrc`, CI); TypeScript 4.0.8 (`ts-jest` 24 and `jest-preset-angular` 7 predate it but pass); `tslint` 6.1 with the migration's `deprecation` rule, so specs pass the error handler as `subscribe({ error })`; `codelyzer` 6; `$fa-font-path` is `../../fonts` because CLI 10 resolves `url()` from the imported partial; `angular.json` allows the `hammerjs` CommonJS dependency and `package.json` keeps `hammerjs` after the Material 10 HammerJS migration removed it; CLI 10 honours `NG_DISABLE_VERSION_CHECK=1`. `CLAUDE.md` and `README.md` versions updated.

Verified cold-cache: `npm run lint` (no warnings), `npm run test:ci` (167/167, branches 62/62, statements 97.03%), `build:prod`, `build:gh-pages`, and `tools/visual-regression` against the 9.1 baseline: all 22 screens 0.000% for both `ng serve` and the production bundle, smoke 6/6, gallery swipe passes. StrykerJS 4.6.0 mutation score 82.52% before and after (387/469 killed, 469 mutants matched, verdict PASS). JavaScript 1093 KB to 1082 KB; CSS 163 KB to 169 KB (Material 10). `npm audit --production`: 8 moderate / 15 high (the 9.1 entry's 9 moderate / 15 high, so no worse); not triaged against 10.x patch releases.

## [2026-12-19] update | Release rules: scoped upgrade commits release and appear in the notes

Anchors for `.releaserc.json` and `.github/workflows/ci.yml` bumped to `7ca8612`. `chore(upgrade)` and `chore(deps)` now cut a patch release and are listed under "Dependency Upgrades"; the analyser and notes generator use the `conventionalcommits` preset (package added to the CI `npx` line). Other chores, docs and tests still neither release nor appear in the notes. Checked: config is valid JSON, the preset's writer matches types by type and scope (read from the package source). Dry-run with semantic-release 24.2.9 on Node 22.24.0 in a scratch clone (GitHub plugin removed, it needs a token): the branch as it stands gives no release; adding `chore(upgrade)` and `chore(deps)` commits gives a patch (1.3.7) whose notes list only those two under "Dependency Upgrades", with plain `chore` and `docs` left out; adding `feat`, `fix` and `perf` gives a minor with their usual sections and `test` left out.

## [2026-12-19] update | Angular 10.2 → 11.2 upgrade (core/CLI 11.2, Material 11.2, TypeScript 4.0.8 and Node 12 unchanged)

Anchors re-verified and bumped to `a3b6b0d` (`package.json`, `angular.json`, `app.module.ts`). Changes reflected: `AppModule` passes `relativeLinkResolution: 'legacy'` (written by the v11 router migration, a no-op here, so `app.module.ts` line citations moved by two); `angular.json` lost `extractCss` (the default now); `ng lint` prints CLI 11's TSLint-deprecation notice but exits 0; the Material 11 HammerJS migration again removed `hammerjs`, restored at 2.0.8; CLI 11 honours `NG_DISABLE_VERSION_CHECK=1`; `compiler-cli@11.2` admits TypeScript `>=4.0 <4.2`. `CLAUDE.md` and `README.md` versions updated.

Verified cold-cache: `npm run lint`, `npm run test:ci` (167/167, branches 62/62, statements 97.03%), `build:prod`, `build:gh-pages`, and `tools/visual-regression` against the 10.2 baseline: all 22 screens 0.000% for both `ng serve` and the production bundle, smoke 6/6, gallery swipe passes. StrykerJS 4.6.0 mutation score 82.52% before and after (387/469 killed, 469 mutants matched, verdict PASS). JavaScript main 1010 KB to 1002 KB; CSS 173 KB to 171 KB. `npm audit --production`: 8 moderate / 15 high, unchanged from 10.2; not triaged against 11.x patch releases.

## [2026-12-19] update | Angular 11.2 → 12.2 upgrade (core/CLI 12.2, Material 12.2, TypeScript 4.3.5, zone.js 0.11, webpack 5; Node 12 unchanged)

Anchors re-verified and bumped to `dcbf2c5` (`package.json`, `angular.json`). Changes reflected: build-angular 12 moves the builder to webpack 5; `ng update` also moved the v12 default build options into `angular.json`, changed `import 'zone.js/dist/zone'` to `import 'zone.js'`, replaced `--prod` with `--configuration production` in the two build scripts, and removed `emitDecoratorMetadata` from `tsconfig.json`. That last removal broke 139 of 167 specs (ts-jest has no Angular transformer, so TestBed needs `design:paramtypes`), so it is set again in `src/tsconfig.spec.json` only. The Material 12 migration moved `themes/_theme.scss` to `@use ... as mat` (the legacy `_theming` import stays, the palettes need its variables) and again removed `hammerjs` (restored at 2.0.8). `compiler-cli@12.2` admits TypeScript `>=4.2.3 <4.4`. Four slash divisions in the vendored Font Awesome partials now use `math.div` (the built CSS is byte-identical). Production builds inline critical CSS (`index.html` 0.9 KB to 2.9 KB). The optional `production-by-default` migration was skipped on purpose. `CLAUDE.md` and `README.md` versions updated; the stale "Angular CLI needs Node ≥ 10.13" wording replaced by the CLI 12 range (`^12.14.1 || >=14`).

Verified cold-cache: `npm run lint`, `npm run test:ci` (167/167, branches 62/62, statements 97.03%), `build:prod` and `build:gh-pages` with zero warnings, a fresh `npm ci` in a throwaway worktree followed by lint and `test:ci` with no prior build, and `tools/visual-regression` against the 11.2 baseline: all 22 screens 0.000% for both `ng serve` and the production bundle, smoke 6/6, gallery swipe passes. StrykerJS 4.6.0 mutation score 82.52% before and after (387/469 killed, 469 mutants matched, verdict PASS). JavaScript main 1002 KB to 1015 KB; CSS 171 KB to 173 KB; polyfills 36.0 KB to 33.1 KB. `npm audit --production`: 8 moderate / 15 high, unchanged from 11.2; not triaged against 12.x patch releases.

## [2026-12-20] update | Angular 12.2 → 13.4 upgrade (core/CLI 13, Material 13.3, TypeScript 4.6.4, Node 16.20.2, Jest 27, ESLint)

Anchors re-verified and bumped to `230150e` (`package.json`, `angular.json`, `jest.config.js`, `src/setup-jest.ts`, `meta-tags.service.ts`, `about-page.service.spec.ts`). Node moved 12 → 16.20.2, so the lockfile is v2 and `scripts/set-version.js` now stamps both version fields. TSLint and codelyzer were replaced by angular-eslint (the `tslint` builder is gone in Angular 13). Angular ships ES modules only, so Jest moved 24 → 27 and `emitDecoratorMetadata` is no longer needed. The Material migration dropped the `~` prefix from theme imports. `package.json` `overrides` stops a second `nx` install.

Verified: `npm run lint`, `npm run test:ci` (167/167; statements 96.49%, branches 52/52, functions 118/118, lines 96.51%), `build:prod` and `build:gh-pages`, a fresh `npm ci` in a throwaway worktree followed by lint and `test:ci`, and `tools/visual-regression` against the 12.2 baseline: all 22 screens 0.000% for both `ng serve` and the production bundle, smoke 6/6, gallery swipe passes, no console errors. StrykerJS 5.6.1 mutation score 82.33% before and after (382/464). JavaScript main 1015 KB to 978 KB; CSS 173 KB to 176 KB. `npm audit --omit=dev`: 11 (7 moderate, 4 high); not comparable with the npm 6 count recorded for 12.2.

## [2026-12-20] update | gallery swipe check runs in CI

Anchor `.github/workflows/ci.yml` bumped to `904b556`. New job `gallery-swipe` serves a `build:prod` bundle and runs `tools/visual-regression/gallery_swipe.py` in the runner’s Microsoft Edge; `build` and `release` now wait for it. Verified locally on Windows: passes on the current code (Edge and Chrome), fails 4 of 7 steps with the swipe handlers removed and with `import 'hammerjs'` removed. Not yet run on a GitHub runner.

## [2026-12-20] update | Angular 13.4 → 14.3 upgrade (core/CLI 14, Material 14.2, Jest 29; Node 16.20.2 and TypeScript 4.6.4 unchanged)

Anchors re-verified and bumped to `52afd52` (`package.json`, `angular.json`, `jest.config.js`, `app.module.ts`). Jest 27 cannot resolve Angular 14 entry points, so Jest moved 27 → 29 with `jest-preset-angular` 13 and the ts-jest options moved from `globals` to `transform`. The `@nrwl/cli` override went (angular-eslint 14 does not use `nx`). `tsconfig.json` targets es2020. The contact form is typed and the deprecated `relativeLinkResolution` router option is removed. `bowser` and `moment` are declared CommonJS dependencies.

Verified: `npm run lint`, `npm run test:ci` (167/167; statements 96.49%, branches 52/52, functions 118/118, lines 96.51%), a fresh `npm ci` in a throwaway worktree followed by lint, `test:ci` and `build:gh-pages` (output identical to the main checkout), and `tools/visual-regression` against the 13.4 baseline: all 22 screens 0.000% for both `ng serve` and the production bundle, smoke 6/6, gallery swipe 7/7. StrykerJS 7.3.0 (5.6.1 cannot drive Jest 29, so both sides were re-run) 82.48% before, 82.44% after. JavaScript main 978 KB to 991 KB; CSS 176 KB to 177 KB. `npm audit --omit=dev`: 11 (7 moderate, 4 high), unchanged.

## [2026-12-20] update | unused date picker and moment date adapter removed

Anchors re-verified and bumped to `6028c2d` (`package.json`, `materialModule.ts`). `MatDatepickerModule`, the three date providers and `@angular/material-moment-adapter` are gone. `moment` left `main` for a lazy chunk shared by about and skills.

Verified: `npm run lint`, `npm run test:ci` (167/167), `build:prod`, and `tools/visual-regression`: all 22 screens 0.000% for both the production and development bundles (the development bundle was built and served statically, not through `ng serve`), smoke 6/6, gallery swipe 7/7. Initial bundle 1.18 MB to 806.89 kB raw (239.58 to 175.19 kB transfer); `main` 991.14 to 593.56 kB. About and skills now fetch a 390.95 kB (62.86 kB transfer) `moment` chunk, so a first visit to `/about`, the default route, transfers about the same as before.

## [2026-12-20] update | Angular 14.3 → 15.2 upgrade (core/CLI 15, Material 15 MDC, TypeScript 4.9.5; Node 16.20.2 unchanged)

Anchors re-verified and bumped to `5a1f0f4` (`package.json`, `angular.json`). Material moved straight to the MDC components: `mat-label` replaces floating placeholders, the theme carries the pre-MDC type scale, contact-form overrides target the MDC DOM, and the deprecated `_theming` import is gone. `tsconfig.json` targets ES2022 with `useDefineForClassFields: false`. Built on top of the date picker removal.

Verified: `npm ci`, `npm run lint`, `npm run test:ci` (167/167), `build:prod`, `build:gh-pages`, `tools/visual-regression` against the 14.3 baseline (worst screen 0.022%, contact; all others 0.000%), smoke 6/6, gallery swipe 7/7, the hidden contact form checked by hand. StrykerJS 7.3.0 82.44% before and after. Initial bundle 896.65 kB raw (the date picker removal alone had taken 1.18 MB to 806.89 kB; MDC components and CSS add the difference). `npm audit --omit=dev`: 10 (6 moderate, 4 high).


## [2026-12-20] update | Angular 15.2 → 16.2 upgrade (core/CLI 16, Material 16, zone.js 0.13, Node 18.20.8; TypeScript 4.9.5 unchanged)

Anchors re-verified and bumped to `4c42ae8` (`package.json`). angular-eslint 16 removed the `ng-cli-compat` shared configs, so they are copied into `tools/eslint/` (effective rules for TypeScript and HTML files identical). The unused SystemJS typing `src/typings.d.ts` is gone. Material's migrations changed no source. No application code changed. The README's Docker section was removed: there is no Dockerfile.

Verified: `npm run lint`, `npm run test:ci` (167/167; coverage unchanged), `build:prod`, a fresh `npm ci` in a throwaway worktree followed by lint, `test:ci` and `build:gh-pages`, `tools/visual-regression` against the 15.2 baseline (all 22 screens and 8 contact-form states 0.000%, both `ng serve` and the production bundle), smoke 6/6, gallery swipe 7/7. StrykerJS 7.3.0 82.44% before and after. Initial bundle 896.65 kB to 894.73 kB raw (`main` +22 kB, CSS -24 kB). `npm audit --omit=dev`: 10 (6 moderate, 4 high), unchanged. Not yet run on a GitHub runner.

## [2026-12-20] update | unused core-js dependency removed

Anchor `package.json` re-verified and bumped to `d2fd2f8`. `core-js` 2 was a direct dependency that nothing imported since the polyfills were dropped. Verified: `npm ci`, `npm run lint`, `npm run test:ci` (167/167), `build:prod` (bundle file names and hashes identical, so the visual and mutation checks were not re-run) and the dev build.

## [2026-12-20] update | Angular 16.2 → 17.3 upgrade (core/CLI 17, Material 17, TypeScript 5.4.5, zone.js 0.14, Node 20.20.2)

Anchors `package.json` and `angular.json` re-verified and bumped to `e1e1490`. `ng update` renamed `browserTarget` to `buildTarget` and escaped literal `@` in two templates; `RouterTestingModule` (deprecated in 17) was replaced in the one spec that used it. New `tools/visual-regression/nav_capture.py` walks every route in one page load, because Angular 17 removes a destroyed component's styles.

Verified: `npm run lint` (effective rules identical to Angular 16), `npm run test:ci` (167/167; coverage unchanged), `build:prod`, a fresh `npm ci` in a throwaway worktree followed by lint, `test:ci` and `build:gh-pages`, `tools/visual-regression` against the 16.2 baseline (all 22 screens and the 28-stop navigation walk 0.000%, both `ng serve` and `build:prod`; hidden contact form labels differ by up to 0.62% on mobile, accepted), smoke 6/6, gallery swipe 7/7. StrykerJS 7.3.0 82.44% before and after. Not yet run on a GitHub runner.

## [2026-12-20] update | Angular 17.3 → 18.2 upgrade (core/CLI 18, Material 18, jest-preset-angular 14, Node 22.24.0)

Anchors `package.json`, `app.module.ts`, `setup-jest.ts` and `about-page.service.spec.ts` re-verified and bumped to `2404cec`. `HttpClientModule` became `provideHttpClient()` and the service specs use `provideHttpClientTesting()`; the Material schematic renamed the theming APIs with an `m2-` prefix; TypeScript stays 5.4.5.

Verified: `npm run lint` (effective rules identical to Angular 17), `npm run test:ci` (167/167; coverage unchanged), `build:prod`, a fresh `npm ci` in a throwaway worktree followed by lint, `test:ci` and `build:gh-pages`, `tools/visual-regression` against the 17.3 baseline (22 screens, 28-stop navigation walk and 8 contact-form states all 0.000%), smoke 6/6, gallery swipe 7/7. StrykerJS 7.3.0 82.44% before and after. Initial bundle 956.40 kB to 961.16 kB raw. `npm audit --omit=dev`: 10 (6 moderate, 4 high), unchanged. Not yet run on a GitHub runner.

## [2026-12-23] update | Angular 18.2 → 19.2 upgrade (core/CLI 19, Material 19, TypeScript 5.8.3, zone.js 0.15; Node 22 unchanged)

Anchors re-verified and bumped to `c6b4c2e` (`package.json`, `angular.json`, `app.component.ts`, `about-page.component.ts`, `faqs-block.component.ts`). Changes reflected: NgModule declarations carry `standalone: false`; `ng generate` passes it; `mat.core()` replaced by two mixins; the host-metadata lint ban moved to `.eslintrc.json`; component line citations shifted by one. Verified: lint, 167 tests, `build:prod`, screenshots 0.000% on dev and served prod bundles, gallery swipe 7/7, mutation score 82.44% before and after.

## [2026-12-23] update | Angular 19.2 → 20.3 upgrade and switch to the application builder (core/CLI 20.3, Material 20.2; Node 22 and TypeScript 5.8.3 unchanged)

Anchors re-verified and bumped to `cfe66eb` (`package.json`, `angular.json`, `browser-detect.service.ts`, `about-page.component.ts`). Changes reflected: esbuild application builder with output still in `dist/`; `moduleResolution: bundler` and `esModuleInterop`; default imports for `moment` and `bowser`; initial-bundle warning budget; `moment` locales no longer bundled. Verified: lint, 167 tests, dev, `build:prod` and `build:gh-pages`, screenshots 0.000% on the dev server and the served prod bundle (navigation walk and contact form included), gallery swipe 7/7, mutation score 82.44% before and after. `npm audit --omit=dev`: 11 before, 0 after. Not yet run on a GitHub runner.

## [2026-12-25] update | Angular 20.3 → 21.2 upgrade (core/CLI 21.2, Material 21.2, TypeScript 5.9.3, Jest 30; Node 22 unchanged)

Anchors `package.json` and `app.component.html` re-verified and bumped to `f1b8cc8`. Changes reflected: built-in control flow in all templates; `provideZoneChangeDetection()` in `main.ts`; `jest-preset-angular` 16 on Jest 30; spec tsconfig inherits `bundler` resolution; template line citations moved. Verified: lint, 167 tests, `build:prod`, visual diff 0.000% against 20.3 (dev and prod), rendered DOM of old and new builds with all panels open (text and pixels identical), StrykerJS 10.2.0 81.14% before and after.

## [2026-12-25] update | Angular 21.2 → 22.3 upgrade (core/CLI 22.3, Material 22.3, TypeScript 6.0.3, ESLint 10 flat config; Node 22.24.0 unchanged)

Stale anchors re-verified and bumped to `d2f872b`. Changes reflected: `changeDetection: Eager` on every component; HammerJS replaced by `SwipeDirective`; `.eslintrc.json` and `tools/eslint/` replaced by `eslint.config.js`; `strictTemplates: true`, `strict: false`, `baseUrl` removed; line citations shifted to match. Verified: lint, 181 tests, screenshots 0.000%, mutation 82.46%.

## [2026-12-26] update | Skills page redesign

Anchor `skills-page.service.ts` re-verified and bumped to `0cd9903`. Changes reflected: two new fixtures (`ai_capabilities.json`, `certifications.json`), typed service returns, skills grouped by `category`. Verified: lint, 186 tests, `build:prod`, desktop and mobile screenshots.

## [2026-12-26] update | Claude Skills section, early-career tools removed

Anchor `skills-page.service.ts` re-verified and bumped to `190eaba`. New fixture `claude_skills.json`; the `earlier` skill category is gone. Verified: lint, 188 tests, `build:prod`, desktop and mobile screenshots.

## [2026-12-27] update | Length of experience removed from the Skills page

`+skills-page` no longer imports `moment`; only `+about-page` does. Skills carry a name, icon and category only. Verified: lint, 182 tests, `build:prod`, toolkit screenshots.

## [2026-12-27] update | Job title changed

Anchors `profile.ts`, `meta-tags.service.ts` and `index.html` re-verified and bumped to `bee1f55`: `roleTitle` is now "Applied / AI Solution Architect".

## [2026-12-27] update | Broken picture checks

Anchors `ci.yml` (b14f311) and `package.json` (73f05ac, version bump only) re-verified. Four projects held a placeholder picture without the `data:` prefix. `content-images.spec.ts` checks the content files; `image_check.py` runs in the `gallery-swipe` job. Both failed on the old data and pass now. Verified: lint, 191 tests, `build:prod`, swipe 7/7, 89 views with no broken picture.

## [2026-12-27] update | Lint script

Anchor `package.json` re-verified and bumped to `dd58568`: `lint` is `ng lint` only.

## [2026-12-27] update | Dependency overrides

Anchor `package.json` re-verified and bumped to `ca8e2a5`: `overrides` pins `glob` (three Jest packages) and `parse5` to patched versions. Remove each once its parent package asks for a patched version.
