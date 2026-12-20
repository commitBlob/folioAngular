# Copied ESLint presets

angular-eslint 16 no longer ships its `ng-cli-compat` presets, so this folder keeps copies from
`@angular-eslint/eslint-plugin` 15.2.1 (MIT, see [LICENSE](./LICENSE)). `.eslintrc.json` extends them.

| File | Copied from |
|---|---|
| `ng-cli-compat.json` | `configs/ng-cli-compat.json`, with `configs/base.json` merged in |
| `ng-cli-compat-formatting.json` | `configs/ng-cli-compat--formatting-add-on.json` |

The rules are unchanged. Put local overrides in `.eslintrc.json`, not here.
