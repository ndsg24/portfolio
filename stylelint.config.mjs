export default {
  extends: ['stylelint-config-standard'],
  reportDescriptionlessDisables: true,
  reportInvalidScopeDisables: true,
  reportNeedlessDisables: true,
  rules: {
    'property-no-vendor-prefix': [true, { ignoreProperties: ['backdrop-filter', 'box-decoration-break'] }],
    'block-no-empty': true,
    'declaration-no-important': true,
    'selector-max-id': 1,
    'selector-max-compound-selectors': 5,
    'max-nesting-depth': 3,
    'color-named': 'never',
    'length-zero-no-unit': true,
    'font-weight-notation': 'numeric',
    'no-duplicate-selectors': true,
    'property-no-unknown': true,
  },
}
