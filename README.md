# folioAngular

[![CI](https://github.com/commitBlob/folioAngular/actions/workflows/ci.yml/badge.svg)](https://github.com/commitBlob/folioAngular/actions/workflows/ci.yml)
[![Latest release](https://img.shields.io/github/v/release/commitBlob/folioAngular)](https://github.com/commitBlob/folioAngular/releases)

Personal portfolio SPA of Maro Radovic, built with Angular 10.2 (Angular CLI 10.2). All content is served from static JSON files in `src/assets/data/` — there is no backend. Live at <https://commitblob.github.io/folioAngular/>.

## Development

```bash
npm start              # Dev server on port 8888
npm run build          # Dev build → dist/
npm run build:prod     # Production build → dist/
npm run build:gh-pages # Production build with /folioAngular/ base href (used by CI)
npm test               # Jest unit tests
npm run test:watch     # Jest in watch mode
npm run lint           # TSLint
```

Node 12 is the pinned toolchain version (see `.nvmrc`; CI uses it too, and Angular CLI 10.2 needs ≥ 10.13, with 12 or later advised by the upgrade guide). Run `nvm use` before `npm ci`.

## Releases

Versioning is fully automated with
[semantic-release](https://github.com/semantic-release/semantic-release) on every push to `master`.
Use [Conventional Commits](https://www.conventionalcommits.org/):

| Commit message                           | Release |
| ---------------------------------------- | ------- |
| `fix: ...` / `perf: ...`                 | patch   |
| `chore(upgrade): ...` / `chore(deps): ...` | patch, listed under "Dependency Upgrades" in the notes |
| `feat: ...`                              | minor   |
| `feat!: ...` / `BREAKING CHANGE:` footer | major   |

Other types (plain `chore:`, `docs:`, `test:`, `refactor:`) don't trigger a release and don't appear in the release notes.

## Docker

```bash
docker build -t $imageName .   # Build image
docker run -p 80:80 $imageName # Serve on port 80 via nginx
```
