import type { Config } from 'stylelint';

const config: Config = {
  extends: ['stylelint-config-standard', 'stylelint-config-prettier'],
  plugins: ['stylelint-scss', 'stylelint-order'],
  rules: {
    'color-hex-case': 'lower',
    'color-named': 'never',
    'color-no-invalid-hex': true,
    'string-quotes': 'double',
    indentation: 2,
    'block-no-empty': true,
    'selector-max-id': 0,
    'selector-max-type': 2,
    'property-no-vendor-prefix': true,
    'value-no-vendor-prefix': true,
    'declaration-block-no-duplicate-properties': true,
    'declaration-block-no-shorthand-property-overrides': true,
    'font-family-no-missing-generic-family-keyword': true,
    'order/order': ['custom-properties', 'declarations'],
    'order/properties-alphabetical-order': true,
    'selector-class-pattern': '^[a-z]([a-z0-9]*)(__[a-z0-9]+)?(--[a-z0-9]+)?$',
    'max-nesting-depth': 2,
    'selector-max-compound-selectors': 3,
    'declaration-no-important': true,
    'declaration-block-single-line-max-declarations': 1,
    'length-zero-no-unit': true,
    'selector-max-universal': 1,
    'selector-no-qualifying-type': [true, { ignore: ['attribute'] }],
  },
  ignoreFiles: ['**/dist/**', '**/node_modules/**'],
};

export default config;
