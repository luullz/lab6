module.exports = {
  testEnvironment: 'node',
  testMatch: ['**/__tests__/**/*.test.js'],
  setupFilesAfterEnv: [],
  reporters: [
    'default',
    ['jest-allure1-adapter', {
      resultsDir: 'allure-results'
    }]
  ]
};