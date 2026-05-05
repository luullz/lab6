const { Given, When, Then } = require('@cucumber/cucumber');
const axios = require('axios');
const { expect } = require('chai');

let response = null;
const baseUrl = process.env.BASE_URL || 'http://localhost:3000';

Given('the server is running at {string}', async (url) => {
  try {
    await axios.get(`${url}/health`);
  } catch (error) {
    throw new Error(`Server is not running at ${url}`);
  }
});

When('I send a GET request to {string}', async (endpoint) => {
  try {
    response = await axios.get(`${baseUrl}${endpoint}`);
  } catch (error) {
    response = error.response;
  }
});

When('I create a new user with name {string}', async (name) => {
  try {
    response = await axios.post(`${baseUrl}/api/users`, { name });
  } catch (error) {
    response = error.response;
  }
});

Then('the response status should be {int}', (statusCode) => {
  expect(response.status).to.equal(statusCode);
});

Then('the response body should contain {string} with value {string}', (key, value) => {
  expect(response.data[key]).to.equal(value);
});

Then('the response body should contain {string} with value {int}', (key, value) => {
  expect(response.data[key]).to.equal(value);
});

Then('the response should be an array', () => {
  expect(Array.isArray(response.data)).to.be.true;
});