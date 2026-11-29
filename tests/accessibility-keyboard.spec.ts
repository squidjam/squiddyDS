import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await page.addStyleTag({ url: '/src/tokens/tokens.css' });
  await page.addScriptTag({ type: 'module', content: `
    import '/src/components/form/sq-checkbox.ts';
    import '/src/components/form/sq-radio.ts';
    import '/src/components/form/sq-checkbox-group.ts';
    import '/src/components/form/sq-radio-group.ts';
    import '/src/components/navigation/sq-tabs.ts';
  ` });
  await page.evaluate(async () => {
    await Promise.all(['sq-checkbox', 'sq-radio', 'sq-checkbox-group', 'sq-radio-group', 'sq-tabs']
      .map(name => customElements.whenDefined(name)));
    document.body.innerHTML = '';
  });
});

test('individual controls expose named native inputs, keyboard focus and space activation', async ({ page }) => {
  await page.evaluate(() => {
    document.body.innerHTML = `
      <sq-checkbox label="Accept"></sq-checkbox>
      <sq-checkbox label="Unavailable" disabled></sq-checkbox>
      <sq-radio label="Choice" value="choice"></sq-radio>
      <button>After</button>
    `;
  });
  const checkbox = page.getByRole('checkbox', { name: 'Accept' });
  const radio = page.getByRole('radio', { name: 'Choice' });
  await page.keyboard.press('Tab');
  await expect(checkbox).toBeFocused();
  await expect(page.locator('sq-checkbox .checkmark').first()).toHaveCSS('outline-style', 'solid');
  await page.keyboard.press('Space');
  await expect(checkbox).toBeChecked();
  await page.keyboard.press('Space');
  await expect(checkbox).not.toBeChecked();
  await page.keyboard.press('Tab');
  await expect(radio).toBeFocused();
  await expect(page.locator('sq-radio .radiomark')).toHaveCSS('outline-style', 'solid');
  await page.keyboard.press('Space');
  await expect(radio).toBeChecked();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'After' })).toBeFocused();
});

test('checkbox group supports tab, space, disabled options and external state changes', async ({ page }) => {
  await page.evaluate(() => {
    document.body.innerHTML = '<sq-checkbox-group label="Features"></sq-checkbox-group><button>After</button>';
    const group = document.querySelector('sq-checkbox-group') as any;
    group.options = [{ label: 'One', value: 'one' }, { label: 'Disabled', value: 'disabled', disabled: true }, { label: 'Two', value: 'two' }];
  });
  const one = page.getByRole('checkbox', { name: 'One' });
  const two = page.getByRole('checkbox', { name: 'Two' });
  await page.keyboard.press('Tab');
  await expect(one).toBeFocused();
  await expect(page.locator('sq-checkbox-group .checkmark').first()).toHaveCSS('outline-style', 'solid');
  await page.keyboard.press('Space');
  await expect(one).toBeChecked();
  await page.keyboard.press('Tab');
  await expect(two).toBeFocused();
  await page.keyboard.press('Space');
  await expect(two).toBeChecked();
  await expect.poll(() => page.locator('sq-checkbox-group').evaluate((el: any) => el.values)).toEqual(['one', 'two']);
  await page.locator('sq-checkbox-group').evaluate((el: any) => { el.values = ['one']; });
  await expect(two).not.toBeChecked();
  await page.locator('sq-checkbox-group').evaluate((el: any) => { el.values = []; });
  await expect(one).not.toBeChecked();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'After' })).toBeFocused();
});

test('unnamed radio groups use native arrow navigation and remain independent', async ({ page }) => {
  await page.evaluate(() => {
    document.body.innerHTML = '<sq-radio-group id="first"></sq-radio-group><sq-radio-group id="second"></sq-radio-group><button>After</button>';
    for (const group of document.querySelectorAll('sq-radio-group') as any) {
      group.options = [{ label: 'One', value: 'one' }, { label: 'Disabled', value: 'disabled', disabled: true }, { label: 'Two', value: 'two' }];
    }
  });
  const first = page.locator('#first');
  const second = page.locator('#second');
  const one = first.getByRole('radio', { name: 'One' });
  const two = first.getByRole('radio', { name: 'Two' });
  await page.keyboard.press('Tab');
  await expect(one).toBeFocused();
  await expect(first.locator('.radiomark').first()).toHaveCSS('outline-style', 'solid');
  await page.keyboard.press('Space');
  await expect(one).toBeChecked();
  await page.keyboard.press('ArrowRight');
  await expect(two).toBeFocused();
  await expect(two).toBeChecked();
  await expect(one).not.toBeChecked();
  await expect.poll(() => first.evaluate((el: any) => el.value)).toBe('two');
  await page.keyboard.press('ArrowRight');
  await expect(one).toBeFocused();
  await expect(one).toBeChecked();
  await page.keyboard.press('Tab');
  await expect(second.getByRole('radio', { name: 'One' })).toBeFocused();
  await page.keyboard.press('Space');
  await expect(second.getByRole('radio', { name: 'One' })).toBeChecked();
  await expect(one).toBeChecked();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'After' })).toBeFocused();
  await first.evaluate((el: any) => { el.value = 'two'; });
  await expect(two).toBeChecked();
  await expect(one).not.toBeChecked();
  await first.evaluate((el: any) => { el.value = ''; });
  await expect(two).not.toBeChecked();
});

test('disabled groups and programmatic focus use the native controls', async ({ page }) => {
  await page.evaluate(() => {
    document.body.innerHTML = '<sq-checkbox label="Focus checkbox"></sq-checkbox><sq-radio label="Focus radio"></sq-radio><sq-checkbox-group disabled></sq-checkbox-group><sq-radio-group disabled></sq-radio-group><button>After</button>';
    for (const group of document.querySelectorAll('sq-checkbox-group, sq-radio-group') as any) {
      group.options = [{ label: 'Unavailable', value: 'unavailable' }];
    }
  });
  await page.locator('sq-checkbox').evaluate((el: HTMLElement) => el.focus());
  await expect(page.getByRole('checkbox', { name: 'Focus checkbox' })).toBeFocused();
  await page.locator('sq-radio').evaluate((el: HTMLElement) => el.focus());
  await expect(page.getByRole('radio', { name: 'Focus radio' })).toBeFocused();
  await expect(page.getByRole('checkbox', { name: 'Unavailable' })).toBeDisabled();
  await expect(page.getByRole('radio', { name: 'Unavailable' })).toBeDisabled();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'After' })).toBeFocused();
});

test('pointer activation preserves checked state and change events', async ({ page }) => {
  await page.evaluate(() => {
    document.body.innerHTML = '<sq-checkbox label="Partial" indeterminate></sq-checkbox><sq-radio label="Single" value="single"></sq-radio><sq-checkbox-group></sq-checkbox-group><sq-radio-group label="Required choice" required></sq-radio-group>';
    (document.querySelector('sq-checkbox-group') as any).options = [{ label: 'Grouped checkbox', value: 'check' }];
    (document.querySelector('sq-radio-group') as any).options = [{ label: 'Grouped radio', value: 'radio' }];
    (window as any).changes = [];
    for (const element of document.querySelectorAll('sq-checkbox, sq-radio, sq-checkbox-group, sq-radio-group')) {
      element.addEventListener('change', (event: Event) => (window as any).changes.push((event as CustomEvent).detail));
    }
  });
  const checkbox = page.getByRole('checkbox', { name: 'Partial' });
  await expect(checkbox).toHaveJSProperty('indeterminate', true);
  await page.locator('sq-checkbox .label').click();
  await expect(checkbox).toBeChecked();
  await expect(checkbox).toHaveJSProperty('indeterminate', false);
  await expect(page.locator('sq-checkbox')).toHaveJSProperty('indeterminate', false);
  await page.locator('sq-radio .label').click();
  await expect(page.getByRole('radio', { name: 'Single' })).toBeChecked();
  await page.locator('sq-checkbox-group .checkbox-label').click();
  await expect(page.getByRole('checkbox', { name: 'Grouped checkbox' })).toBeChecked();
  await page.locator('sq-radio-group .radio-label').click();
  await expect(page.getByRole('radio', { name: 'Grouped radio' })).toBeChecked();
  await expect(page.getByRole('radiogroup', { name: 'Required choice' })).toHaveAttribute('aria-required', 'true');
  expect(await page.evaluate(() => (window as any).changes)).toEqual([
    { checked: true }, { value: 'single' }, { values: ['check'] }, { value: 'radio' },
  ]);
});

test('tabs use roving focus with automatic selection, wrapping and disabled skipping', async ({ page }) => {
  await page.evaluate(() => {
    document.body.innerHTML = `
      <sq-tabs>
        <sq-tab label="First"></sq-tab><sq-tab label="Disabled" disabled></sq-tab><sq-tab label="Last"></sq-tab>
        <sq-tab-panel slot="panel">First panel</sq-tab-panel><sq-tab-panel slot="panel">Disabled panel</sq-tab-panel><sq-tab-panel slot="panel">Last panel</sq-tab-panel>
      </sq-tabs><button>After</button>`;
    (window as any).tabChanges = [];
    document.querySelector('sq-tabs')!.addEventListener('sq-change', (event: Event) => (window as any).tabChanges.push((event as CustomEvent).detail.index));
  });
  const first = page.getByRole('tab', { name: 'First' });
  const disabled = page.getByRole('tab', { name: 'Disabled' });
  const last = page.getByRole('tab', { name: 'Last' });
  const panels = page.locator('sq-tab-panel');
  await page.keyboard.press('Tab');
  await expect(first).toBeFocused();
  await expect(first).toHaveAttribute('aria-selected', 'true');
  await expect(first).toHaveCSS('outline-style', 'solid');
  await expect(disabled).toBeDisabled();
  await expect(panels.nth(0)).toBeVisible();
  await page.locator('sq-tabs').evaluate((el: any) => el.selectTab(1));
  await expect(first).toHaveAttribute('aria-selected', 'true');
  await page.keyboard.press('ArrowRight');
  await expect(last).toBeFocused();
  await expect(last).toHaveAttribute('aria-selected', 'true');
  await expect(first).toHaveAttribute('tabindex', '-1');
  await expect(panels.nth(0)).toBeHidden();
  await expect(panels.nth(2)).toBeVisible();
  await page.keyboard.press('ArrowRight');
  await expect(first).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(last).toBeFocused();
  await page.keyboard.press('Home');
  await expect(first).toBeFocused();
  await page.keyboard.press('End');
  await expect(last).toBeFocused();
  await page.keyboard.press('End');
  expect(await page.evaluate(() => (window as any).tabChanges)).toEqual([2, 0, 2, 0, 2]);
  await page.keyboard.press('Tab');
  await expect(page.getByRole('tabpanel', { name: 'Last' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'After' })).toBeFocused();
});

test('tabs reconcile disabled and invalid selection without stealing focus', async ({ page }) => {
  await page.evaluate(() => {
    document.body.innerHTML = '<button>Outside</button><sq-tabs><sq-tab label="First" disabled></sq-tab><sq-tab label="Second"></sq-tab><sq-tab-panel slot="panel">First panel</sq-tab-panel><sq-tab-panel slot="panel">Second panel</sq-tab-panel></sq-tabs>';
  });
  const tabs = page.locator('sq-tabs');
  const first = page.getByRole('tab', { name: 'First' });
  const second = page.getByRole('tab', { name: 'Second' });
  const outside = page.getByRole('button', { name: 'Outside' });
  await outside.focus();
  await expect(second).toHaveAttribute('aria-selected', 'true');
  await tabs.evaluate((el: any) => { el.activeIndex = 99; });
  await expect(second).toHaveAttribute('aria-selected', 'true');
  await page.locator('sq-tab').nth(1).evaluate((el: any) => { el.disabled = true; });
  await expect(second).toBeDisabled();
  await expect(second).toHaveAttribute('aria-selected', 'false');
  await expect(first).toHaveAttribute('aria-selected', 'false');
  await expect(page.locator('sq-tab-panel').nth(1)).toBeHidden();
  await expect(outside).toBeFocused();
  await page.locator('sq-tab').first().evaluate((el: any) => { el.disabled = false; });
  await expect(first).toHaveAttribute('aria-selected', 'true');
  await expect(outside).toBeFocused();
});

test('tabs preserve an initial selected index and reconcile removal', async ({ page }) => {
  await page.evaluate(() => {
    const tabs = document.createElement('sq-tabs') as any;
    tabs.activeIndex = 2;
    tabs.innerHTML = '<sq-tab label="First"></sq-tab><sq-tab label="Second"></sq-tab><sq-tab label="Third"></sq-tab><sq-tab-panel slot="panel">First panel</sq-tab-panel><sq-tab-panel slot="panel">Second panel</sq-tab-panel><sq-tab-panel slot="panel">Third panel</sq-tab-panel>';
    document.body.append(tabs);
  });
  const third = page.getByRole('tab', { name: 'Third' });
  await expect(third).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('sq-tab-panel').nth(2)).toBeVisible();
  await page.locator('sq-tab').nth(2).evaluate(el => el.remove());
  await page.locator('sq-tab-panel').nth(2).evaluate(el => el.remove());
  await expect(page.getByRole('tab', { name: 'Second' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('sq-tab-panel').nth(1)).toBeVisible();
});

test('tabs expose a named tablist and labelled panels to accessibility APIs', async ({ page }) => {
  await page.evaluate(() => {
    document.body.innerHTML = `
      <sq-tabs label="Account sections">
        <sq-tab label="Profile"></sq-tab>
        <sq-tab label="Security"></sq-tab>
        <sq-tab-panel slot="panel">Profile settings</sq-tab-panel>
        <sq-tab-panel slot="panel">Security settings</sq-tab-panel>
      </sq-tabs>`;
  });

  const tablist = page.getByRole('tablist', { name: 'Account sections' });
  const profileTab = page.getByRole('tab', { name: 'Profile' });
  const profilePanel = page.getByRole('tabpanel', { name: 'Profile' });
  await expect(tablist).toBeVisible();
  await expect(profilePanel).toBeVisible();
  await expect(profileTab).toHaveAttribute('aria-controls', await profilePanel.getAttribute('id') ?? '');
  await expect(profilePanel).toHaveAttribute('aria-labelledby', await profileTab.getAttribute('id') ?? '');

  await page.keyboard.press('Tab');
  await expect(profileTab).toBeFocused();
  await page.keyboard.press('ArrowRight');
  const securityTab = page.getByRole('tab', { name: 'Security' });
  const securityPanel = page.getByRole('tabpanel', { name: 'Security' });
  await expect(securityTab).toHaveAttribute('aria-selected', 'true');
  await expect(securityPanel).toBeVisible();
  await expect(profilePanel).toBeHidden();
});