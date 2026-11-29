import { test, expect } from '@playwright/test';

test('sq-theme updates dark mode and descendant theme tokens', async ({ page }) => {
  await page.goto('/');
  await page.setContent(`
    <link rel="stylesheet" href="/src/tokens/tokens.css">
    <script type="module">
      import '/src/components/layout/sq-theme.js';
    </script>
    <sq-theme id="theme" sq-theme="sq-theme">
      <div id="themed-content"></div>
    </sq-theme>
  `);

  const theme = page.locator('#theme');
  const content = theme.locator('#themed-content');
  await expect(theme).toHaveAttribute('data-effective-mode', 'light');

  const lightBackground = await content.evaluate(element =>
    getComputedStyle(element).getPropertyValue('--sq-bg-default').trim(),
  );

  await theme.evaluate(element => element.setAttribute('sq-mode', 'dark'));
  await expect(theme).toHaveAttribute('data-effective-mode', 'dark');

  const darkBackground = await content.evaluate(element =>
    getComputedStyle(element).getPropertyValue('--sq-bg-default').trim(),
  );
  expect(darkBackground).not.toBe(lightBackground);
  expect(darkBackground.toLowerCase()).toBe('#1a0f0f');
});