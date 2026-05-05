const { test, expect } = require('@playwright/test');

test.describe('UI Tests', () => {
  test('Homepage loads correctly', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('body')).toContainText('Server is running');
  });

  test('Health endpoint returns JSON', async ({ page }) => {
    const response = await page.request.get('/health');
    expect(response.status()).toBe(200);
    const json = await response.json();
    expect(json.status).toBe('ok');
  });

  test('API users endpoint returns array', async ({ page }) => {
    const response = await page.request.get('/api/users');
    expect(response.status()).toBe(200);
    const json = await response.json();
    expect(Array.isArray(json)).toBe(true);
    expect(json.length).toBeGreaterThan(0);
  });

  test('Create user via API', async ({ page }) => {
    const response = await page.request.post('/api/users', {
      data: { name: 'Playwright User' }
    });
    expect(response.status()).toBe(201);
    const json = await response.json();
    expect(json.name).toBe('Playwright User');
  });
});