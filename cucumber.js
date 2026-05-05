module.exports = {
  default: `--require steps/**/*.js features/**/*.feature --format json:reports/cucumber.json --format html:reports/cucumber-report.html`
};