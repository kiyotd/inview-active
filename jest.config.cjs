module.exports = {
  transform: { '^.+\\.ts?$': ['ts-jest', { tsconfig: 'tests/tsconfig.json' }] },
  testEnvironment: 'node',
  // src の import は "./X.js" と書くので、jest では拡張子を外して .ts を解決させる
  moduleNameMapper: { '^(\\.{1,2}/.*)\\.js$': '$1' },
  testRegex: '/tests/.*\\.(test|spec)?\\.(ts|tsx)$',
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node']
}
