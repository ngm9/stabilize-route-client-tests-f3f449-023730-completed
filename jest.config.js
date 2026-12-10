module.exports = {
  clearMocks: false,
  collectCoverageFrom: [
    'src/**/*.js',
    '!src/httpClient.js'
  ],
  coverageDirectory: 'coverage',
  coverageProvider: 'v8',
  coverageReporters: ['text', 'lcov'],
  restoreMocks: false,
  testEnvironment: 'node',
  testMatch: ['<rootDir>/tests/**/*.test.js'],
  testTimeout: 5000
};
