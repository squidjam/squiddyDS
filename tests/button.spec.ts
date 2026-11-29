import { test, expect } from '@playwright/test';

test.describe('sq-button', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.setContent(`
      <link rel="stylesheet" href="/src/tokens/tokens.css">
      <script type="module">
        import '/src/components/interactive/sq-button.js';
      </script>
      <div id="container"></div>
    `);
    await page.waitForFunction(() => Boolean(customElements.get('sq-button')));
  });

  test('small button has a 44px minimum touch target', async ({ page }) => {
    await page.locator('#container').evaluate(el => {
      el.innerHTML = '<sq-button size="sm">Small</sq-button>';
    });
    const dimensions = await page.locator('sq-button').evaluate(async el => {
      await (el as HTMLElement & { updateComplete: Promise<unknown> }).updateComplete;
      const button = el.shadowRoot!.querySelector('button')!;
      const { width, height } = button.getBoundingClientRect();
      return { width, height };
    });

    expect(dimensions.width).toBeGreaterThanOrEqual(44);
    expect(dimensions.height).toBeGreaterThanOrEqual(44);
  });

  test('cancels the active loading timeout when loading becomes disabled', async ({ page }) => {
    await page.locator('#container').evaluate(el => {
      el.innerHTML = '<sq-button>Working</sq-button>';
    });
    await page.waitForFunction(() => Boolean(document.querySelector('sq-button')?.shadowRoot?.querySelector('button')));
    await page.locator('sq-button').evaluate(async el => {
      const button = el as HTMLElement & { loading: boolean; disabled: boolean; variant: string; loadingTimeout: number; updateComplete: Promise<unknown> };
      button.addEventListener('loading-timeout', () => button.setAttribute('data-timeout-fired', 'true'));
      button.loadingTimeout = 120;
      await button.updateComplete;
      button.loading = true;
      await button.updateComplete;
      await new Promise(resolve => setTimeout(resolve, 30));
      button.variant = 'secondary';
      await button.updateComplete;
      button.disabled = true;
      await button.updateComplete;
    });

    await page.waitForTimeout(160);
    await expect(page.locator('sq-button')).not.toHaveAttribute('data-timeout-fired', 'true');
    await expect(page.locator('sq-button')).toHaveJSProperty('loading', true);
  });

  test('restarts a loading timeout when its duration changes', async ({ page }) => {
    await page.locator('#container').evaluate(el => {
      el.innerHTML = '<sq-button>Working</sq-button>';
    });
    await page.waitForFunction(() => Boolean(document.querySelector('sq-button')?.shadowRoot?.querySelector('button')));
    await page.locator('sq-button').evaluate(async el => {
      const button = el as HTMLElement & { loading: boolean; loadingTimeout: number; updateComplete: Promise<unknown> };
      button.addEventListener('loading-timeout', () => {
        button.dataset.timeoutCount = String(Number(button.dataset.timeoutCount ?? 0) + 1);
      });
      button.loadingTimeout = 80;
      button.loading = true;
      await button.updateComplete;
      await new Promise(resolve => setTimeout(resolve, 30));
      button.loadingTimeout = 160;
      await button.updateComplete;
    });

    await page.waitForTimeout(100);
    await expect(page.locator('sq-button')).not.toHaveAttribute('data-timeout-count', '1');
    await page.waitForTimeout(100);
    await expect(page.locator('sq-button')).toHaveAttribute('data-timeout-count', '1');
    await expect(page.locator('sq-button')).toHaveJSProperty('disabled', true);
    await expect(page.locator('sq-button')).toHaveJSProperty('loading', false);
  });

  test('does not schedule a timeout for a non-finite duration', async ({ page }) => {
    await page.locator('#container').evaluate(el => {
      el.innerHTML = '<sq-button>Working</sq-button>';
    });
    await page.waitForFunction(() => Boolean(document.querySelector('sq-button')?.shadowRoot?.querySelector('button')));
    await page.locator('sq-button').evaluate(async el => {
      const button = el as HTMLElement & { loading: boolean; loadingTimeout: number; updateComplete: Promise<unknown> };
      button.addEventListener('loading-timeout', () => button.setAttribute('data-timeout-fired', 'true'));
      button.loadingTimeout = Number.NaN;
      button.loading = true;
      await button.updateComplete;
    });

    await page.waitForTimeout(30);
    await expect(page.locator('sq-button')).not.toHaveAttribute('data-timeout-fired', 'true');
    await expect(page.locator('sq-button')).toHaveJSProperty('loading', true);
  });

  test('clears the timeout while disconnected and restarts it after reconnection', async ({ page }) => {
    await page.locator('#container').evaluate(el => {
      el.innerHTML = '<sq-button>Working</sq-button>';
    });
    await page.waitForFunction(() => Boolean(document.querySelector('sq-button')?.shadowRoot?.querySelector('button')));
    const result = await page.locator('sq-button').evaluate(async el => {
      const button = el as HTMLElement & { loading: boolean; disabled: boolean; loadingTimeout: number; updateComplete: Promise<unknown> };
      button.addEventListener('loading-timeout', () => {
        button.dataset.timeoutCount = String(Number(button.dataset.timeoutCount ?? 0) + 1);
      });
      button.loadingTimeout = 120;
      button.loading = true;
      await button.updateComplete;
      await new Promise(resolve => setTimeout(resolve, 30));
      button.remove();
      await new Promise(resolve => setTimeout(resolve, 140));
      const firedWhileDisconnected = button.dataset.timeoutCount === '1';

      document.getElementById('container')!.append(button);
      await new Promise(resolve => setTimeout(resolve, 70));
      const firedBeforeRestartedTimeout = button.dataset.timeoutCount === '1';
      await new Promise(resolve => setTimeout(resolve, 80));

      return {
        firedWhileDisconnected,
        firedBeforeRestartedTimeout,
        count: button.dataset.timeoutCount,
        loading: button.loading,
        disabled: button.disabled,
      };
    });

    expect(result).toEqual({
      firedWhileDisconnected: false,
      firedBeforeRestartedTimeout: false,
      count: '1',
      loading: false,
      disabled: true,
    });
  });
});
