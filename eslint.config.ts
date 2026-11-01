import antfu from '@antfu/eslint-config'

export default antfu({
  rules: {
    'unused-imports/no-unused-vars': ['error', { caughtErrors: 'none' }],
    'ts/no-unused-expressions': ['error', { allowShortCircuit: true, allowTernary: true }],
    'antfu/no-top-level-await': 'off',
    'vue/singleline-html-element-content-newline': 'off',
  },
  ignores: ['posts/*.md'],
})
