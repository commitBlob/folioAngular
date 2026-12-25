// @ts-check
// Flat config. The rule set carries over what the former .eslintrc.json and its copied
// angular-eslint "ng-cli-compat" presets enforced; renamed rules are noted beside them.
const angular = require('angular-eslint');
const stylistic = require('@stylistic/eslint-plugin');
const jsdoc = require('eslint-plugin-jsdoc');
const tseslint = require('typescript-eslint');

const restrictedTypes = {
  Object: 'Avoid using the `Object` type. Did you mean `object`?',
  Function: 'Avoid using the `Function` type. Prefer a specific function type, like `() => void`.',
  Boolean: 'Avoid using the `Boolean` type. Did you mean `boolean`?',
  Number: 'Avoid using the `Number` type. Did you mean `number`?',
  String: 'Avoid using the `String` type. Did you mean `string`?',
  Symbol: 'Avoid using the `Symbol` type. Did you mean `symbol`?'
};

module.exports = tseslint.config(
  {
    files: ['**/*.ts'],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: { project: ['src/tsconfig.lint.json'], tsconfigRootDir: __dirname }
    },
    plugins: {
      '@typescript-eslint': tseslint.plugin,
      '@angular-eslint': angular.tsPlugin,
      '@stylistic': stylistic,
      jsdoc
    },
    processor: angular.processInlineTemplates,
    rules: {
      '@angular-eslint/component-class-suffix': 'error',
      '@angular-eslint/contextual-lifecycle': 'error',
      '@angular-eslint/directive-class-suffix': 'error',
      '@angular-eslint/directive-selector': ['error', { type: 'attribute', prefix: 'app', style: 'camelCase' }],
      '@angular-eslint/no-input-rename': 'error',
      '@angular-eslint/no-inputs-metadata-property': 'error',
      '@angular-eslint/no-output-native': 'error',
      '@angular-eslint/no-output-on-prefix': 'error',
      '@angular-eslint/no-output-rename': 'error',
      '@angular-eslint/no-outputs-metadata-property': 'error',
      '@angular-eslint/use-lifecycle-interface': 'error',
      '@angular-eslint/use-pipe-transform-interface': 'error',

      '@typescript-eslint/adjacent-overload-signatures': 'error',
      '@typescript-eslint/consistent-type-assertions': 'error',
      '@typescript-eslint/consistent-type-definitions': 'error',
      '@typescript-eslint/member-ordering': ['error', {
        default: ['static-field', 'instance-field', 'static-method', 'instance-method']
      }],
      '@typescript-eslint/naming-convention': ['error', { selector: 'typeLike', format: ['PascalCase'] }],
      // was deprecation/deprecation and import/no-deprecated
      '@typescript-eslint/no-deprecated': 'warn',
      // was no-empty-interface
      '@typescript-eslint/no-empty-object-type': ['error', { allowInterfaces: 'never', allowObjectTypes: 'always' }],
      '@typescript-eslint/no-misused-new': 'error',
      '@typescript-eslint/no-namespace': 'error',
      '@typescript-eslint/no-non-null-assertion': 'error',
      // was ban-types
      '@typescript-eslint/no-restricted-types': ['error', { types: restrictedTypes }],
      '@typescript-eslint/no-shadow': ['error', { hoist: 'all' }],
      '@typescript-eslint/no-unused-expressions': ['error', { allowTernary: true }],
      '@typescript-eslint/prefer-for-of': 'error',
      '@typescript-eslint/prefer-function-type': 'error',
      '@typescript-eslint/prefer-namespace-keyword': 'error',
      '@typescript-eslint/triple-slash-reference': ['error', { path: 'always', types: 'prefer-import', lib: 'always' }],
      '@typescript-eslint/unified-signatures': 'error',

      '@stylistic/brace-style': ['error', '1tbs', { allowSingleLine: true }],
      '@stylistic/comma-spacing': 'error',
      '@stylistic/eol-last': 'error',
      '@stylistic/keyword-spacing': 'error',
      '@stylistic/max-len': ['error', { code: 140 }],
      '@stylistic/member-delimiter-style': ['error', {
        multiline: { delimiter: 'semi', requireLast: true },
        singleline: { delimiter: 'semi', requireLast: false }
      }],
      '@stylistic/new-parens': 'error',
      '@stylistic/no-tabs': 'error',
      '@stylistic/quote-props': ['error', 'as-needed'],
      '@stylistic/quotes': ['error', 'single', { allowTemplateLiterals: 'always' }],
      '@stylistic/semi': ['error', 'always'],
      '@stylistic/space-before-function-paren': ['error', { anonymous: 'never', asyncArrow: 'always', named: 'never' }],
      '@stylistic/space-infix-ops': 'error',
      '@stylistic/spaced-comment': ['error', 'always', { exceptions: ['*'], markers: ['/'] }],
      '@stylistic/type-annotation-spacing': 'error',

      'jsdoc/check-alignment': 'error',
      'jsdoc/no-types': 'error',
      // was jsdoc/newline-after-description
      'jsdoc/tag-lines': ['error', 'any', { startLines: 1 }],

      'arrow-body-style': 'error',
      'constructor-super': 'error',
      curly: 'error',
      eqeqeq: ['error', 'smart'],
      'guard-for-in': 'error',
      'no-bitwise': 'error',
      'no-caller': 'error',
      'no-cond-assign': 'error',
      'no-console': ['error', {
        allow: ['log', 'warn', 'dir', 'timeLog', 'assert', 'clear', 'count', 'countReset', 'group', 'groupEnd', 'table',
          'dirxml', 'error', 'groupCollapsed', 'Console', 'profile', 'profileEnd', 'timeStamp', 'context']
      }],
      'no-debugger': 'error',
      'no-eval': 'error',
      'no-fallthrough': 'error',
      'no-new-wrappers': 'error',
      'no-restricted-imports': ['error', { name: 'rxjs/Rx', message: 'Please import directly from \'rxjs\' instead' }],
      'no-restricted-syntax': ['error', {
        selector: 'Decorator > CallExpression[callee.name=/^(Component|Directive)$/] > ObjectExpression > '
          + 'Property:matches([key.name=\'host\'], [key.value=\'host\'])',
        message: 'Use @HostBinding or @HostListener rather than the host metadata property.'
      }, {
        // was @angular-eslint/no-conflicting-lifecycle, which angular-eslint 22 removed
        selector: 'ClassBody:has(> MethodDefinition[key.name=\'ngDoCheck\']):has(> MethodDefinition[key.name=\'ngOnChanges\'])',
        message: 'Implement either ngDoCheck or ngOnChanges, not both.'
      }],
      'no-throw-literal': 'error',
      'no-undef-init': 'error',
      'no-unsafe-finally': 'error',
      'no-unused-labels': 'error',
      'object-shorthand': 'error',
      'one-var': ['error', 'never'],
      radix: 'error',
      'use-isnan': 'error'
    }
  },
  {
    files: ['**/*.html'],
    extends: [...angular.configs.templateRecommended]
  }
);
