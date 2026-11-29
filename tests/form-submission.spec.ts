import { test, expect } from '@playwright/test';

test('submits named slotted controls from a footer button', async ({ page }) => {
  await page.goto('/');
  await page.setContent(`
    <script type="module">
      import '/src/components/form/sq-form.js';
      import '/src/components/form/sq-input.js';
      import '/src/components/interactive/sq-button.js';
    </script>
    <sq-form>
      <div><input name="native" value="hello"><sq-input name="custom" value="world"></sq-input></div>
      <div slot="footer"><sq-button type="submit">Send</sq-button></div>
    </sq-form>
  `);
  await page.waitForFunction(() => Boolean(customElements.get('sq-form') && customElements.get('sq-button')));
  await page.locator('sq-form').evaluate(form => {
    form.addEventListener('submit', event => {
      const data = (event as CustomEvent).detail.formData as FormData;
      form.setAttribute('data-result', JSON.stringify(Array.from(data.entries())));
    });
  });
  await page.locator('sq-button button').click();
  await expect(page.locator('sq-form')).toHaveAttribute('data-result', JSON.stringify([['native', 'hello'], ['custom', 'world']]));
});

test('validates controls, skips disabled values, and submits repeated names on Enter', async ({ page }) => {
  await page.goto('/');
  await page.setContent(`
    <script type="module">
      import '/src/components/form/sq-form.js';
      import '/src/components/form/sq-input.js';
    </script>
    <sq-form>
      <sq-input name="name" required></sq-input>
      <input type="checkbox" name="choice" value="one" checked>
      <input type="checkbox" name="choice" value="two" checked>
      <input name="disabled" value="ignored" disabled>
      <button type="submit">Send</button>
    </sq-form>
  `);
  await page.waitForFunction(() => Boolean(customElements.get('sq-form') && customElements.get('sq-input')));
  await page.locator('sq-form').evaluate(form => {
    form.addEventListener('submit', event => {
      form.setAttribute('data-result', JSON.stringify(Array.from(((event as CustomEvent).detail.formData as FormData).entries())));
    });
  });
  await page.locator('button').click();
  await expect(page.locator('sq-form')).not.toHaveAttribute('data-result', /.+/);
  await page.locator('sq-input input').fill('Alice');
  await page.locator('sq-input input').press('Enter');
  await expect(page.locator('sq-form')).toHaveAttribute('data-result', JSON.stringify([['name', 'Alice'], ['choice', 'one'], ['choice', 'two']]));
});

test('keeps nested form submissions and manual field validation separate', async ({ page }) => {
  await page.goto('/');
  await page.setContent(`
    <script type="module">import '/src/components/form/sq-form.js';</script>
    <sq-form id="outer"><input name="outer" value="outside">
      <sq-form id="inner"><input name="inner" value="inside"><button type="submit">Inner</button></sq-form>
      <button type="submit">Outer</button>
    </sq-form>
  `);
  await page.waitForFunction(() => Boolean(customElements.get('sq-form')));
  await page.locator('#outer, #inner').evaluateAll(forms => forms.forEach(form => {
    form.addEventListener('submit', event => {
      if (event.target !== form) return;
      form.setAttribute('data-result', JSON.stringify(Array.from(((event as CustomEvent).detail.formData as FormData).entries())));
    });
  }));
  await page.locator('#inner button').click();
  await expect(page.locator('#inner')).toHaveAttribute('data-result', JSON.stringify([['inner', 'inside']]));
  await expect(page.locator('#outer')).not.toHaveAttribute('data-result', /.+/);
  await page.locator('#outer').evaluate(form => {
    (form as HTMLElement & { fields: unknown[] }).fields = [{ name: 'manual', value: 'extra', valid: false }];
  });
  await page.locator('#outer > button').click();
  await expect(page.locator('#outer')).not.toHaveAttribute('data-result', /.+/);
  await page.locator('#outer').evaluate(form => {
    (form as HTMLElement & { setFieldValid: (name: string, valid: boolean) => void }).setFieldValid('manual', true);
  });
  await page.locator('#outer > button').click();
  await expect(page.locator('#outer')).toHaveAttribute('data-result', JSON.stringify([['outer', 'outside'], ['manual', 'extra']]));
});

test('respects disabled and noValidate and includes the submitter', async ({ page }) => {
  await page.goto('/');
  await page.setContent(`
    <script type="module">import '/src/components/form/sq-form.js';</script>
    <sq-form disabled><input name="required" required><button type="submit" name="action" value="save">Save</button></sq-form>
  `);
  await page.waitForFunction(() => Boolean(customElements.get('sq-form')));
  await page.locator('sq-form').evaluate(form => {
    form.addEventListener('submit', event => {
      form.setAttribute('data-result', JSON.stringify(Array.from(((event as CustomEvent).detail.formData as FormData).entries())));
    });
  });
  await page.locator('button').click();
  await expect(page.locator('sq-form')).not.toHaveAttribute('data-result', /.+/);
  await page.locator('sq-form').evaluate(form => {
    const component = form as HTMLElement & { disabled: boolean; noValidate: boolean };
    component.disabled = false;
    component.noValidate = true;
  });
  await page.locator('button').click();
  await expect(page.locator('sq-form')).toHaveAttribute('data-result', JSON.stringify([['required', ''], ['action', 'save']]));
});

test('excludes controls inside a disabled fieldset, including Squiddy inputs', async ({ page }) => {
  await page.goto('/');
  await page.setContent(`
    <script type="module">
      import '/src/components/form/sq-form.js';
      import '/src/components/form/sq-input.js';
    </script>
    <sq-form>
      <fieldset disabled><legend><input name="legend" value="included"></legend>
        <sq-input name="custom" required></sq-input><input name="native" required>
      </fieldset>
      <button type="submit">Send</button>
    </sq-form>
  `);
  await page.waitForFunction(() => Boolean(customElements.get('sq-form') && customElements.get('sq-input')));
  await page.locator('sq-form').evaluate(form => {
    form.addEventListener('submit', event => {
      form.setAttribute('data-result', JSON.stringify(Array.from(((event as CustomEvent).detail.formData as FormData).entries())));
    });
  });
  await page.locator('button').click();
  await expect(page.locator('sq-form')).toHaveAttribute('data-result', JSON.stringify([['legend', 'included']]));
});