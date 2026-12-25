---
type: Subsystem
title: Shared Infrastructure
description: SharedModule/MaterialModule composition, the navigation-items vs route-table mismatch, the Bowser-based browser gate, and MetaTagsService quirks.
resource: https://github.com/commitBlob/folioAngular/blob/c4391ece5b07a47b84f5591808f3588a37f9ea7c/src/app/shared
tags: [subsystem, di, navigation, browser-detection, meta-tags, footgun]
timestamp: 2026-12-25T00:00:00Z
anchors:
  - src/app/shared/shared.module.ts@4c781856104a1fcf733fa98c884bf22b02111640
  - src/app/shared/materialModule.ts@6028c2d
  - src/app/shared/navigation/navigation-items.ts@c4391ece5b07a47b84f5591808f3588a37f9ea7c
  - src/app/shared/navigation/navigation.inteface.ts@c4391ece5b07a47b84f5591808f3588a37f9ea7c
  - src/app/shared/navigation/navigation.service.ts@c4391ece5b07a47b84f5591808f3588a37f9ea7c
  - src/app/shared/navigation/navigation.module.ts@c4391ece5b07a47b84f5591808f3588a37f9ea7c
  - src/app/shared/browser-detect/browser-detect.service.ts@cfe66eb
  - src/app/shared/meta-tags/meta-tags.service.ts@d2f872b
  - src/app/app.component.ts@d2f872b
  - src/app/app.component.html@f1b8cc8
  - src/app/shared/profile/profile.ts@73eaf99e33f220552a4eb003b02186ded2c33715
---

# Shared Infrastructure

## Why this page exists

Five small files under `src/app/shared/` each look trivial in isolation, but together they encode coupling and mismatches invisible from any one of them: `SharedModule`'s re-export-without-import and reach into a feature subfolder, a navigation list that silently omits a real route, and a browser gate whose exact allowlist matters for who sees the app at all. Six source files, one page.

## `SharedModule` (`src/app/shared/shared.module.ts`)

- `imports`: `CommonModule, MaterialModule, RouterModule, ReactiveFormsModule` (lines 13-17).
- `exports`: `CommonModule, FormsModule, MaterialModule, NavigationModule, ProjectDetailsModule, RouterModule, ReactiveFormsModule` (19-27).
- **`FormsModule` is exported but never imported** in this module — legal Angular (re-exporting doesn't require importing), but easy to misdiagnose as a missing import if `FormsModule`-dependent directives fail to resolve elsewhere.
- **Depends on a feature subfolder:** imports `ProjectDetailsModule` from `../+portfolio-page/project-details/project-details.module` (line 10) and re-exports it (line 24) — so `SharedModule` is not purely generic infrastructure; any module importing `SharedModule` transitively gets the portfolio project-details component. This is also how the eagerly-routed `ProjectDetailsComponent` (see [routing-and-animation.md](./routing-and-animation.md)) becomes available without the portfolio lazy chunk.
- `forRoot()` (32-37) returns `{ ngModule: SharedModule, providers: [] }` typed `ModuleWithProviders<SharedModule>` — a no-op provider-wise. Only `AppModule` calls `SharedModule.forRoot()` (`app.module.ts:31`); every feature module imports plain `SharedModule`. There is currently no reason `forRoot()` needs to exist (empty `providers`), but changing/removing it changes `AppModule`'s import shape — leave it unless doing a deliberate cleanup.

## `MaterialModule` (`src/app/shared/materialModule.ts`)

Per-component imports (`@angular/material/button`, `…/tabs` and so on), as required since Material 9 (the single `@angular/material` barrel is removed; the Material 8 migration split it, `materialModule.ts:3-11`). Modules re-exported (lines 13-23): `MatTabsModule, MatCardModule, MatCheckboxModule, MatInputModule, MatSelectModule, MatButtonModule, MatDialogModule, MatTooltipModule, MatExpansionModule`. The module declares **no providers**. Imported both by `AppModule` directly (`app.module.ts:13,29`) and via `SharedModule`/individual feature modules (e.g. `faqs-page.module.ts:7,14`, `contact-page.module.ts:11,17`) — i.e. some feature modules import it directly rather than relying on `SharedModule`'s re-export.

- **MDC components (Angular Material 22).** Theme and override details are in [index.md](./index.md) under the Angular 22 toolchain row. `all-component-themes` and the imports above ship CSS and code for components no template uses.
- **No date picker.** `MatDatepickerModule`, the `DateAdapter` providers and `@angular/material-moment-adapter` were removed as unused. Adding `mat-datepicker` later needs the module **and** a date adapter; without one it fails at runtime.
- **`moment` is not in the initial bundle any more, and must not drift back.** Only `+about-page` and `+skills-page` import it, so esbuild puts it in a shared lazy chunk (about 63 kB raw, English only: the application builder does not bundle the locale files the webpack build did, and nothing calls `moment.locale`). Importing `moment` from anything eagerly loaded moves it back into `main`.
- **Apparently unused:** as of 2026-12-20 nothing under `src/` uses `MatCheckboxModule`, `MatSelectModule`, `MatDialogModule` or `MatTooltipModule` outside this file.

## `SwipeDirective` (`src/app/shared/swipe/`)

Horizontal swipe on Pointer Events, declared by `ProjectDetailsModule` for the project gallery. It listens for the release on `window`, ignores non-primary pointers and buttons, and cancels the native image drag.

## Navigation (`src/app/shared/navigation/`)

- **Filename/identifier typo, load-bearing:** the interface file is `navigation.inteface.ts` (missing "r"), exporting `interface NavigationInteface { linkName: string; linkPath: string; linkIcon: string; linkSubName?: string; }` (`navigation.inteface.ts:1-6`). Any new code referencing navigation types must import this exact misspelled name — grepping for "interface" (correctly spelled) will not find this file.
- `navigation-items.ts:3-30` exports `const GlobalNavigation: NavigationInteface[]`, a **static, hardcoded** array, 5 entries in display order: `about` (`fas fa-user`), `skills` (`fab fa-superpowers`, with `linkSubName: 'SKILLS'` — displayed label is "SUPERPOWERS"), `experience` (`fas fa-road`), `portfolio` (`fas fa-cubes`), `contact` (`fas fa-envelope`).
- **`faqs` is a real, routable page (`app.routes.ts:40-43`) that is absent from `GlobalNavigation`** — it's reachable only by direct URL, never surfaced in the nav UI. If asked to "add a link for every page," don't assume the current nav list is the full route set.
- `NavigationService.getNavigation()` (`navigation.service.ts:9-11`) just returns `GlobalNavigation` verbatim — no filtering, no async, no HTTP. `NavigationModule` (`navigation.module.ts`) declares/exports `NavigationComponent` and provides `NavigationService`.

## Browser gate

- `BrowserDetectService.chromeOrFirefoxCheck()` (`browser-detect.service.ts:8-13`) uses **Bowser 2.x**: `Bowser.getParser(window.navigator.userAgent).getBrowserName()`, then `return (browserName === 'Chrome' || browserName === 'Firefox')`. This is **string equality against Bowser's canonical browser name**, not a user-agent regex — any browser Bowser doesn't label exactly `'Chrome'` or `'Firefox'` (Edge, Safari, Chromium-based forks, etc.) fails the check.
- Consumed once, in `AppComponent`'s constructor: `this.browserSupported = browserService.chromeOrFirefoxCheck();` (`app.component.ts:19-20`) — computed once at app bootstrap, not reactive to anything.
- Template gate: `app.component.html:1-3` — `@if (!browserSupported)` renders `<app-browser-unsupported>`; the entire real UI (nav, burger menu, animated router-outlet) is in the `@else` block. Failing the check means `BrowserUnsupportedComponent` renders and nothing else in the app tree ever mounts (no router, no nav).

## `profile` constant (`src/app/shared/profile/profile.ts`)

Plain exported const (same shape as `navigation-items.ts`'s `GlobalNavigation` — no `@Injectable`, no DI): `{ name, roleTitle, currentCompany, siteUrl, ogImage }`. Single source of truth for "who this site is about" — added to de-duplicate a value that `MetaTagsService` and `AboutPageComponent` previously each hardcoded independently and let drift out of sync (see resolved gotcha in [index.md](./index.md)). `AboutPageComponent` imports it directly for template display (`{{profile.name}}`/`{{profile.roleTitle}}` in `about-page.component.html`) and for the OG/Twitter `url`/`image` tags it builds in `setOpenGraphMetaData()`/`setTwitterMetaData()` (`about-page.component.ts`) — those previously hardcoded the stale `http://maro.guru` domain four times in one file; now `profile.siteUrl`/`profile.ogImage` point at the real GitHub Pages host.

## `MetaTagsService` (`src/app/shared/meta-tags/meta-tags.service.ts`)

Stateless helper (no HTTP), fields sourced from `profile` (above): `roleTitle = profile.roleTitle`, `name = profile.name`, `currentCompany = profile.currentCompany` (lines 7-9). Methods build Angular `Meta`/`Title` payloads (never call `Meta`/`Title` themselves — callers do that):
- `setPageTitle(page)` → `` `${name} - ${roleTitle} | ${page}` `` (11-13).
- `setDescriptionMetaTag()` → `{name: 'description', content: ...}` interpolating `name`/`currentCompany`/`roleTitle` (15-19).
- `setMetaTag(tagName, tagContent)` → generic `{name, content}` passthrough (21-23).
- `setTwitterCard()` → `{name: 'twitter:card', value: 'summary'}` — **uses `value`, not `content`**, inconsistent with every other method here and with the real `content` key Angular's `Meta.addTag` expects for a `<meta>` tag; verify before relying on this for actual Twitter Card rendering. (21-27)
- `setContentType()` → `{httpEquiv: 'Content-Type', content: 'text/html', charset: 'utf-8'}` (29-31).
- **Resolved cross-file mismatch:** `roleTitle` previously disagreed with the static `<title>` in `src/index.html:5`. Both now trace to the same `profile.roleTitle` value — `MetaTagsService` by import, `index.html` by manual sync (it's outside Angular's DI, can't import the constant; currently in sync, verify by eye if either changes).

## `handleHttpError` (`src/app/shared/http/handle-http-error.ts`)

Shared `catchError` handler used by every HTTP-backed feature service (each aliases it as `private readonly handleError`). It builds a message from `error.message`, else `status - statusText`, else `'Server error'`, logs it with `console.error('Whoops, something went wrong', ...)`, and rethrows `new Error(message)`. It is a plain function, not an Angular provider, so it needs no module wiring. Its spec: `handle-http-error.spec.ts`.
