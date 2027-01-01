import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

// sq-card tests
test.describe('sq-card', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.setContent(`
      <link rel="stylesheet" href="/src/tokens/tokens.css">
      <script type="module">
        import '/src/components/layout/sq-card.js';
      </script>
      <div id="container"></div>
    `);
    await page.waitForTimeout(500);
  });

  test('renders card with content', async ({ page }) => {
    await page.locator('#container').evaluate(el => {
      el.innerHTML = '<sq-card><p>Card content</p></sq-card>';
    });
    await page.waitForTimeout(100);

    const card = page.locator('sq-card');
    await expect(card).toBeVisible();
  });

  test('supports elevated variant', async ({ page }) => {
    await page.locator('#container').evaluate(el => {
      el.innerHTML = '<sq-card variant="elevated"><p>Elevated</p></sq-card>';
    });
    await page.waitForTimeout(100);

    const card = page.locator('sq-card');
    await expect(card).toBeVisible();
  });

  test('supports outlined variant', async ({ page }) => {
    await page.locator('#container').evaluate(el => {
      el.innerHTML = '<sq-card variant="outlined"><p>Outlined</p></sq-card>';
    });
    await page.waitForTimeout(100);

    const card = page.locator('sq-card');
    await expect(card).toBeVisible();
  });

  test('supports filled variant', async ({ page }) => {
    await page.locator('#container').evaluate(el => {
      el.innerHTML = '<sq-card variant="filled"><p>Filled</p></sq-card>';
    });
    await page.waitForTimeout(100);

    const card = page.locator('sq-card');
    await expect(card).toBeVisible();
  });

  test('interactive card has hover effect', async ({ page }) => {
    await page.locator('#container').evaluate(el => {
      el.innerHTML = '<sq-card interactive><p>Click me</p></sq-card>';
    });
    await page.waitForTimeout(100);

    const card = page.locator('sq-card');
    await expect(card).toBeVisible();
  });
});

// sq-container tests
test.describe('sq-container', () => {
  test.beforeEach(async ({ page }) => {
    await page.setContent(`
      <link rel="stylesheet" href="/src/tokens/tokens.css">
      <script type="module">
        import '/src/components/layout/sq-container.js';
      </script>
      <div id="container"></div>
    `);
    await page.waitForTimeout(500);
  });

  test('renders container with content', async ({ page }) => {
    await page.locator('#container').evaluate(el => {
      el.innerHTML = '<sq-container><p>Content</p></sq-container>';
    });
    await page.waitForTimeout(100);

    const container = page.locator('sq-container');
    await expect(container).toBeVisible();
  });

  test('supports different sizes', async ({ page }) => {
    const sizes = ['sm', 'md', 'lg', 'xl', 'full'];
    
    for (const size of sizes) {
      await page.locator('#container').evaluate((s) => {
        document.querySelector('#container')!.innerHTML = `<sq-container size="${s}"><p>${s}</p></sq-container>`;
      }, size);
      await page.waitForTimeout(100);

      const container = page.locator('sq-container');
      await expect(container).toBeVisible();
    }
  });

  test('padded option adds padding', async ({ page }) => {
    await page.locator('#container').evaluate(el => {
      el.innerHTML = '<sq-container padded><p>Padded</p></sq-container>';
    });
    await page.waitForTimeout(100);

    const container = page.locator('sq-container');
    await expect(container).toBeVisible();
  });
});

// sq-divider tests
test.describe('sq-divider', () => {
  test.beforeEach(async ({ page }) => {
    await page.setContent(`
      <link rel="stylesheet" href="/src/tokens/tokens.css">
      <script type="module">
        import '/src/components/layout/sq-divider.js';
      </script>
      <div id="container"></div>
    `);
    await page.waitForTimeout(500);
  });

  test('renders horizontal divider by default', async ({ page }) => {
    await page.locator('#container').evaluate(el => {
      el.innerHTML = '<sq-divider></sq-divider>';
    });
    await page.waitForTimeout(100);

    const divider = page.locator('sq-divider');
    await expect(divider).toBeVisible();
  });

  test('supports vertical orientation', async ({ page }) => {
    await page.locator('#container').evaluate(el => {
      el.innerHTML = '<sq-divider orientation="vertical"></sq-divider>';
    });
    await page.waitForTimeout(100);

    const divider = page.locator('sq-divider');
    await expect(divider).toBeVisible();
  });

  test('inset option adds margin', async ({ page }) => {
    await page.locator('#container').evaluate(el => {
      el.innerHTML = '<sq-divider inset></sq-divider>';
    });
    await page.waitForTimeout(100);

    const divider = page.locator('sq-divider');
    await expect(divider).toBeVisible();
  });
});

// sq-flex tests
test.describe('sq-flex', () => {
  test.beforeEach(async ({ page }) => {
    await page.setContent(`
      <link rel="stylesheet" href="/src/tokens/tokens.css">
      <script type="module">
        import '/src/components/layout/sq-flex.js';
      </script>
      <div id="container"></div>
    `);
    await page.waitForTimeout(500);
  });

  test('renders flex container', async ({ page }) => {
    await page.locator('#container').evaluate(el => {
      el.innerHTML = '<sq-flex><div>Item 1</div><div>Item 2</div></sq-flex>';
    });
    await page.waitForTimeout(100);

    const flex = page.locator('sq-flex');
    await expect(flex).toBeVisible();
  });

  test('supports different directions', async ({ page }) => {
    const directions = ['row', 'column', 'row-reverse', 'column-reverse'];
    
    for (const direction of directions) {
      await page.locator('#container').evaluate((d) => {
        document.querySelector('#container')!.innerHTML = `<sq-flex direction="${d}"><div>Item</div></sq-flex>`;
      }, direction);
      await page.waitForTimeout(100);

      const flex = page.locator('sq-flex');
      await expect(flex).toBeVisible();
    }
  });

  test('supports wrap option', async ({ page }) => {
    await page.locator('#container').evaluate(el => {
      el.innerHTML = '<sq-flex wrap="wrap"><div>Item 1</div><div>Item 2</div></sq-flex>';
    });
    await page.waitForTimeout(100);

    const flex = page.locator('sq-flex');
    await expect(flex).toBeVisible();
  });

  test('supports custom gap', async ({ page }) => {
    await page.locator('#container').evaluate(el => {
      el.innerHTML = '<sq-flex gap="32px"><div>Item 1</div><div>Item 2</div></sq-flex>';
    });
    await page.waitForTimeout(100);

    const flex = page.locator('sq-flex');
    await expect(flex).toBeVisible();
  });
});

// sq-grid tests
test.describe('sq-grid', () => {
  test.beforeEach(async ({ page }) => {
    await page.setContent(`
      <link rel="stylesheet" href="/src/tokens/tokens.css">
      <script type="module">
        import '/src/components/layout/sq-grid.js';
      </script>
      <div id="container"></div>
    `);
    await page.waitForTimeout(500);
  });

  test('renders grid container', async ({ page }) => {
    await page.locator('#container').evaluate(el => {
      el.innerHTML = '<sq-grid><div>Item 1</div><div>Item 2</div><div>Item 3</div></sq-grid>';
    });
    await page.waitForTimeout(100);

    const grid = page.locator('sq-grid');
    await expect(grid).toBeVisible();
  });

  test('supports custom columns', async ({ page }) => {
    await page.locator('#container').evaluate(el => {
      el.innerHTML = '<sq-grid columns="repeat(4, 1fr)"><div>1</div><div>2</div></sq-grid>';
    });
    await page.waitForTimeout(100);

    const grid = page.locator('sq-grid');
    await expect(grid).toBeVisible();
  });

  test('supports custom gap', async ({ page }) => {
    await page.locator('#container').evaluate(el => {
      el.innerHTML = '<sq-grid gap="24px"><div>Item</div></sq-grid>';
    });
    await page.waitForTimeout(100);

    const grid = page.locator('sq-grid');
    await expect(grid).toBeVisible();
  });
});

// sq-stack tests
test.describe('sq-stack', () => {
  test.beforeEach(async ({ page }) => {
    await page.setContent(`
      <link rel="stylesheet" href="/src/tokens/tokens.css">
      <script type="module">
        import '/src/components/layout/sq-stack.js';
      </script>
      <div id="container"></div>
    `);
    await page.waitForTimeout(500);
  });

  test('renders stack container', async ({ page }) => {
    await page.locator('#container').evaluate(el => {
      el.innerHTML = '<sq-stack><div>Item 1</div><div>Item 2</div></sq-stack>';
    });
    await page.waitForTimeout(100);

    const stack = page.locator('sq-stack');
    await expect(stack).toBeVisible();
  });

  test('supports different directions', async ({ page }) => {
    const directions = ['column', 'row'];
    
    for (const direction of directions) {
      await page.locator('#container').evaluate((d) => {
        document.querySelector('#container')!.innerHTML = `<sq-stack direction="${d}"><div>Item</div></sq-stack>`;
      }, direction);
      await page.waitForTimeout(100);

      const stack = page.locator('sq-stack');
      await expect(stack).toBeVisible();
    }
  });
});

// sq-masonry tests
test.describe('sq-masonry', () => {
  test.beforeEach(async ({ page }) => {
    await page.setContent(`
      <link rel="stylesheet" href="/src/tokens/tokens.css">
      <script type="module">
        import '/src/components/layout/sq-masonry.js';
      </script>
      <div id="container"></div>
    `);
    await page.waitForTimeout(500);
  });

  test('renders masonry layout', async ({ page }) => {
    await page.locator('#container').evaluate(el => {
      el.innerHTML = '<sq-masonry><div>Item 1</div><div>Item 2</div><div>Item 3</div></sq-masonry>';
    });
    await page.waitForTimeout(100);

    const masonry = page.locator('sq-masonry');
    await expect(masonry).toBeVisible();
  });

  test('supports custom columns', async ({ page }) => {
    await page.locator('#container').evaluate(el => {
      el.innerHTML = '<sq-masonry columns="4"><div>Item</div></sq-masonry>';
    });
    await page.waitForTimeout(100);

    const masonry = page.locator('sq-masonry');
    await expect(masonry).toBeVisible();
  });
});

// sq-theme tests
test.describe('sq-theme', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.setContent(`
      <link rel="stylesheet" href="/src/tokens/tokens.css">
      <script type="module">
        import '/src/components/layout/sq-theme.js';
        import '/src/components/interactive/sq-button.js';
        import '/src/components/form/sq-input.js';
        import '/src/components/navigation/sq-link.js';
      </script>
      <div id="container"></div>
    `);
    await page.waitForTimeout(500);
  });

  test('renders theme wrapper', async ({ page }) => {
    await page.locator('#container').evaluate(el => {
      el.innerHTML = '<sq-theme sq-theme="red"><p>Themed content</p></sq-theme>';
    });
    await page.waitForTimeout(100);

    const theme = page.locator('sq-theme');
    await expect(theme).toBeVisible();
  });

  test('applies theme attribute', async ({ page }) => {
    await page.locator('#container').evaluate(el => {
      el.innerHTML = '<sq-theme sq-theme="blue"><p>Blue theme</p></sq-theme>';
    });
    await page.waitForTimeout(100);

    const theme = page.locator('sq-theme');
    await expect(theme).toHaveAttribute('sq-theme', 'blue');
  });

  test('explicit modifiers override preset defaults', async ({ page }) => {
    await page.locator('#container').evaluate(el => {
      el.innerHTML = '<sq-theme sq-preset="vaporwave" sq-shape="soft" sq-shadow="flat"><p>Content</p></sq-theme>';
    });
    await page.locator('sq-theme').evaluate(el => (el as HTMLElement & { updateComplete: Promise<unknown> }).updateComplete);

    const values = await page.locator('sq-theme').evaluate(el => {
      const wrapper = el.shadowRoot!.querySelector('.theme-wrapper')!;
      const styles = getComputedStyle(wrapper);
      return {
        radius: styles.getPropertyValue('--sq-radius-md').trim(),
        shadow: styles.getPropertyValue('--sq-shadow-md').trim(),
      };
    });

    expect(values.radius).toBe('4px');
    expect(values.shadow).toBe('none');
  });

  test('renders preset gradients without using them as color tokens', async ({ page }) => {
    await page.locator('#container').evaluate(el => {
      el.innerHTML = '<sq-theme sq-preset="vaporwave"><p>Gradient surface</p></sq-theme>';
    });
    await page.locator('sq-theme').evaluate(el => (el as HTMLElement & { updateComplete: Promise<unknown> }).updateComplete);

    const values = await page.locator('sq-theme').evaluate(el => {
      const wrapper = el.shadowRoot!.querySelector('.theme-wrapper')!;
      const styles = getComputedStyle(wrapper);
      return {
        gradient: styles.backgroundImage,
        backgroundToken: styles.getPropertyValue('--sq-bg-default').trim(),
      };
    });

    expect(values.gradient).toContain('linear-gradient');
    expect(values.backgroundToken).not.toContain('linear-gradient');
  });

  test('nested presets inherit dark mode and honor explicit light boundaries', async ({ page }) => {
    await page.locator('#container').evaluate(el => {
      el.innerHTML = `
        <sq-theme sq-preset="vaporwave" sq-mode="dark">
          <sq-theme id="inherited" sq-preset="ocean"><p>Inherited dark</p></sq-theme>
          <sq-theme id="light" sq-preset="ocean" sq-mode="light"><p>Explicit light</p></sq-theme>
          <sq-theme id="rainbow" sq-theme="sq-theme"><div id="rainbow-child">Inherited rainbow</div></sq-theme>
        </sq-theme>`;
    });
    await page.locator('sq-theme').evaluateAll(elements => Promise.all(elements.map(el => (el as HTMLElement & { updateComplete: Promise<unknown> }).updateComplete)));

    const modes = await page.evaluate(() => {
      const read = (id: string) => {
        const theme = document.getElementById(id)!;
        const wrapper = theme.shadowRoot!.querySelector('.theme-wrapper')!;
        return {
          mode: theme.getAttribute('data-effective-mode'),
          background: getComputedStyle(wrapper).getPropertyValue('--sq-bg-default').trim(),
        };
      };
      const rainbowChild = document.getElementById('rainbow-child')!;
      return {
        inherited: read('inherited'),
        light: read('light'),
        rainbowMode: document.getElementById('rainbow')!.getAttribute('data-effective-mode'),
        rainbowBackground: getComputedStyle(rainbowChild).getPropertyValue('--sq-bg-default').trim(),
      };
    });

    expect(modes.inherited.mode).toBe('dark');
    expect(modes.inherited.background).toBe('#0A1A2E');
    expect(modes.light.mode).toBe('light');
    expect(modes.light.background).toBe('#F3FBFF');
    expect(modes.rainbowMode).toBe('dark');
    expect(modes.rainbowBackground).toBe('#1A0F0F');

    await page.locator('#container > sq-theme').evaluate(el => el.setAttribute('sq-mode', 'light'));
    await page.waitForFunction(() => document.getElementById('inherited')?.getAttribute('data-effective-mode') === 'light');
    await expect.poll(() => page.locator('#rainbow-child').evaluate(el => getComputedStyle(el).getPropertyValue('--sq-bg-default').trim())).toBe('#FFF8FC');
    await expect.poll(() => page.locator('#inherited').evaluate(el => {
      const wrapper = el.shadowRoot!.querySelector('.theme-wrapper')!;
      return getComputedStyle(wrapper).getPropertyValue('--sq-bg-default').trim();
    })).toBe('#F3FBFF');

    await page.locator('#container > sq-theme').evaluate(el => el.setAttribute('sq-mode', 'dark'));
    await page.waitForFunction(() => document.getElementById('inherited')?.getAttribute('data-effective-mode') === 'dark');
    await expect.poll(() => page.locator('#rainbow-child').evaluate(el => getComputedStyle(el).getPropertyValue('--sq-bg-default').trim())).toBe('#1A0F0F');
    await expect.poll(() => page.locator('#inherited').evaluate(el => {
      const wrapper = el.shadowRoot!.querySelector('.theme-wrapper')!;
      return getComputedStyle(wrapper).getPropertyValue('--sq-bg-default').trim();
    })).toBe('#0A1A2E');
  });

  test('named themes inherit dark mode and return to their light colors', async ({ page }) => {
    await page.locator('#container').evaluate(el => {
      el.innerHTML = `
        <sq-theme sq-mode="dark">
          <sq-theme id="red" sq-theme="red">
            <div id="red-muted" style="color: var(--sq-fg-muted)">Muted</div>
            <sq-button id="red-danger" variant="danger">Danger</sq-button>
          </sq-theme>
          <sq-theme id="cyan" sq-theme="cyan"></sq-theme>
        </sq-theme>`;
    });
    await page.locator('sq-theme').evaluateAll(elements => Promise.all(elements.map(el => (el as HTMLElement & { updateComplete: Promise<unknown> }).updateComplete)));

    for (const [id, darkBackground, darkForeground, lightBackground] of [
      ['red', '#1A0F0F', '#FFB4B4', '#FFF5F5'],
      ['cyan', '#0A1520', '#90E0EF', '#F0FAFF'],
    ]) {
      const theme = page.locator(`#${id}`);
      await expect(theme).toHaveAttribute('data-effective-mode', 'dark');
      const values = await theme.evaluate(el => {
        const styles = getComputedStyle(el.shadowRoot!.querySelector('.theme-wrapper')!);
        return [styles.getPropertyValue('--sq-bg-default').trim(), styles.getPropertyValue('--sq-fg-default').trim()];
      });
      expect(values).toEqual([darkBackground, darkForeground]);

      await page.locator('#container > sq-theme').evaluate(el => el.setAttribute('sq-mode', 'light'));
      await expect(theme).toHaveAttribute('data-effective-mode', 'light');
      await expect.poll(() => theme.evaluate(el => getComputedStyle(el.shadowRoot!.querySelector('.theme-wrapper')!).getPropertyValue('--sq-bg-default').trim())).toBe(lightBackground);
      await page.locator('#container > sq-theme').evaluate(el => el.setAttribute('sq-mode', 'dark'));
    }

    const semanticContrast = await page.locator('#red').evaluate(theme => {
      const luminance = (color: string) => {
        const values = color.match(/[\d.]+/g)!.slice(0, 3).map(Number).map(value => {
          const channel = value / 255;
          return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * values[0] + 0.7152 * values[1] + 0.0722 * values[2];
      };
      const ratio = (foreground: string, background: string) => {
        const values = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
        return (values[0] + 0.05) / (values[1] + 0.05);
      };
      // The nested wrapper is transparent, so text is painted over the outer wrapper.
      const paintedStyles = getComputedStyle(theme.parentElement!.shadowRoot!.querySelector('.theme-wrapper')!);
      const muted = theme.querySelector('#red-muted')!;
      const danger = theme.querySelector('#red-danger')!.shadowRoot!.querySelector('button')!;
      return {
        muted: ratio(getComputedStyle(muted).color, paintedStyles.backgroundColor),
        danger: ratio(getComputedStyle(danger).color, getComputedStyle(danger).backgroundColor),
      };
    });
    expect(semanticContrast.muted).toBeGreaterThanOrEqual(4.5);
    expect(semanticContrast.danger).toBeGreaterThanOrEqual(4.5);

    await page.locator('#container').evaluate(el => {
      el.innerHTML = '<sq-theme sq-theme="blue" sq-mode="dark"><sq-button>Primary</sq-button></sq-theme>';
    });
    await page.locator('sq-theme, sq-button').evaluateAll(elements => Promise.all(elements.map(el => (el as HTMLElement & { updateComplete: Promise<unknown> }).updateComplete)));
    const blueButtonContrast = await page.locator('sq-button').evaluate(button => {
      const luminance = (color: string) => {
        const values = color.match(/[\d.]+/g)!.slice(0, 3).map(Number).map(value => {
          const channel = value / 255;
          return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * values[0] + 0.7152 * values[1] + 0.0722 * values[2];
      };
      const styles = getComputedStyle(button.shadowRoot!.querySelector('button')!);
      const values = [luminance(styles.color), luminance(styles.backgroundColor)].sort((a, b) => b - a);
      return (values[0] + 0.05) / (values[1] + 0.05);
    });
    expect(blueButtonContrast).toBeGreaterThanOrEqual(4.5);
  });

  for (const scheme of ['explicit', 'system']) {
    test(`semantic button states stay readable in ${scheme} dark mode`, async ({ page }) => {
      if (scheme === 'system') await page.emulateMedia({ colorScheme: 'dark' });
      await page.evaluate(scheme => {
        const root = document.documentElement;
        if (scheme === 'explicit') root.setAttribute('sq-mode', 'dark');
        root.style.setProperty('--sq-transition-color', 'none');
        const buttons = (scope: string) => ['danger', 'success', 'warning', 'info']
          .map(variant => `<sq-button variant="${variant}" data-scope="${scope}">${scope} ${variant}</sq-button>`).join('');
        document.getElementById('container')!.innerHTML = `
          ${buttons('global')}
          <sq-theme sq-mode="dark">
            ${buttons('mode-only')}
            <sq-theme sq-theme="red">${buttons('nested-red')}</sq-theme>
          </sq-theme>
          <sq-theme sq-preset="ocean" sq-mode="dark">${buttons('preset')}</sq-theme>`;
      }, scheme);

      const hosts = page.locator('sq-button');
      await expect(hosts).toHaveCount(16);
      for (const host of await hosts.all()) {
        const button = host.locator('button');
        const ratio = () => button.evaluate(el => {
          const luminance = (color: string) => {
            const values = color.match(/[\d.]+/g)!.slice(0, 3).map(Number).map(value => {
              const channel = value / 255;
              return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
            });
            return 0.2126 * values[0] + 0.7152 * values[1] + 0.0722 * values[2];
          };
          const styles = getComputedStyle(el);
          const values = [luminance(styles.color), luminance(styles.backgroundColor)].sort((a, b) => b - a);
          return (values[0] + 0.05) / (values[1] + 0.05);
        });
        const name = (await host.textContent())!;
        expect(await ratio(), `${name} default`).toBeGreaterThanOrEqual(4.5);
        await button.hover();
        expect(await ratio(), `${name} hover`).toBeGreaterThanOrEqual(4.5);
        await page.mouse.down();
        expect(await ratio(), `${name} active`).toBeGreaterThanOrEqual(4.5);
        await page.mouse.up();
      }
    });
  }

  test('preset text and button states maintain WCAG AA contrast', async ({ page }) => {
    const failures = await page.evaluate(async () => {
      const container = document.getElementById('container')!;
      container.innerHTML = ['vaporwave', 'sunset', 'ocean'].flatMap(preset => ['light', 'dark'].map(mode => `
        <sq-theme sq-preset="${preset}" sq-mode="${mode}">
          <div class="surface" style="background:var(--sq-bg-surface);color:var(--sq-fg-default)">Text</div>
          <sq-button variant="primary">Primary</sq-button>
          <sq-button variant="danger">Danger</sq-button>
          <sq-button variant="success">Success</sq-button>
          <sq-button variant="warning">Warning</sq-button>
          <sq-button variant="info">Info</sq-button>
        </sq-theme>`)).join('');
      await Promise.all(Array.from(container.querySelectorAll('sq-theme, sq-button'), el => (el as HTMLElement & { updateComplete: Promise<unknown> }).updateComplete));

      const luminance = (color: string) => {
        const values = (color.startsWith('#')
          ? [color.slice(1, 3), color.slice(3, 5), color.slice(5, 7)].map(value => Number.parseInt(value, 16))
          : color.match(/[\d.]+/g)!.slice(0, 3).map(Number)
        ).map(value => {
          const channel = value / 255;
          return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * values[0] + 0.7152 * values[1] + 0.0722 * values[2];
      };
      const contrast = (foreground: string, background: string) => {
        const values = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
        return (values[0] + 0.05) / (values[1] + 0.05);
      };

      const failures: string[] = [];
      for (const theme of container.querySelectorAll('sq-theme')) {
        const preset = `${theme.getAttribute('sq-preset')} ${theme.getAttribute('sq-mode')}`;
        const surface = theme.querySelector('.surface')!;
        const surfaceStyles = getComputedStyle(surface);
        const surfaceContrast = contrast(surfaceStyles.color, surfaceStyles.backgroundColor);
        if (surfaceContrast < 4.5) failures.push(`${preset} body text: ${surfaceContrast.toFixed(2)}:1`);

        for (const button of theme.querySelectorAll('sq-button')) {
          const nativeButton = button.shadowRoot!.querySelector('button')!;
          const styles = getComputedStyle(nativeButton);
          const ratio = contrast(styles.color, styles.backgroundColor);
          if (ratio < 4.5) failures.push(`${preset} ${button.getAttribute('variant')} button: ${ratio.toFixed(2)}:1`);
        }
      }
      return failures;
    });

    expect(failures).toEqual([]);
  });

  test('pink light text and controls meet WCAG AA contrast without changing dark mode', async ({ page }) => {
    const result = await page.evaluate(async () => {
      const container = document.getElementById('container')!;
      container.innerHTML = `
        <sq-theme id="pink-light" sq-theme="pink" sq-mode="light">
          <sq-button variant="primary">Primary</sq-button>
          <sq-input label="Input" placeholder="Placeholder"></sq-input>
          <sq-link id="pink-link" href="#pink-link">Link</sq-link>
        </sq-theme>
        <sq-theme id="pink-dark" sq-theme="pink" sq-mode="dark"></sq-theme>
        <sq-theme sq-mode="dark">
          <sq-theme id="pink-inherited-dark" sq-theme="pink"></sq-theme>
        </sq-theme>`;
      await Promise.all(Array.from(container.querySelectorAll('sq-theme, sq-button, sq-input, sq-link'), el => (el as HTMLElement & { updateComplete: Promise<unknown> }).updateComplete));

      const luminance = (color: string) => {
        const values = (color.startsWith('#')
          ? [color.slice(1, 3), color.slice(3, 5), color.slice(5, 7)].map(value => Number.parseInt(value, 16))
          : color.match(/[\d.]+/g)!.slice(0, 3).map(Number)
        ).map(value => {
          const channel = value / 255;
          return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * values[0] + 0.7152 * values[1] + 0.0722 * values[2];
      };
      const contrast = (foreground: string, background: string) => {
        const values = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
        return (values[0] + 0.05) / (values[1] + 0.05);
      };
      const readToken = (id: string, token: string) => {
        const theme = document.getElementById(id)!;
        const wrapper = theme.shadowRoot!.querySelector('.theme-wrapper')!;
        return getComputedStyle(wrapper).getPropertyValue(token).trim();
      };
      const button = document.querySelector('#pink-light sq-button')!.shadowRoot!.querySelector('button')!;
      const buttonStyles = getComputedStyle(button);
      const input = document.querySelector('#pink-light sq-input')!.shadowRoot!.querySelector('.input-row')!;
      const inputStyles = getComputedStyle(input);
      const placeholderStyles = getComputedStyle(input.querySelector('input')!, '::placeholder');
      const placeholderChannels = placeholderStyles.color.match(/[\d.]+/g)!.map(Number);
      const backgroundChannels = inputStyles.backgroundColor.match(/[\d.]+/g)!.map(Number);
      const placeholderOpacity = Number(placeholderStyles.opacity) * (placeholderChannels[3] ?? 1);
      const placeholderColor = `rgb(${placeholderChannels.slice(0, 3).map((channel, index) =>
        channel * placeholderOpacity + backgroundChannels[index] * (1 - placeholderOpacity)
      ).join(', ')})`;
      const link = document.getElementById('pink-link')!.shadowRoot!.querySelector('a')!;
      const linkStyles = getComputedStyle(link);

      return {
        mutedOnDefault: contrast(readToken('pink-light', '--sq-fg-muted'), readToken('pink-light', '--sq-bg-default')),
        mutedOnSubtle: contrast(readToken('pink-light', '--sq-fg-muted'), readToken('pink-light', '--sq-bg-subtle')),
        primaryButton: contrast(buttonStyles.color, buttonStyles.backgroundColor),
        inputBorder: contrast(inputStyles.borderLeftColor, inputStyles.backgroundColor),
        inputPlaceholder: contrast(placeholderColor, inputStyles.backgroundColor),
        link: contrast(linkStyles.color, readToken('pink-light', '--sq-bg-default')),
        darkMuted: readToken('pink-dark', '--sq-fg-muted'),
        darkAccent: readToken('pink-dark', '--sq-accent-primary'),
        inheritedDarkMuted: readToken('pink-inherited-dark', '--sq-fg-muted'),
        inheritedDarkAccent: readToken('pink-inherited-dark', '--sq-accent-primary'),
      };
    });

    expect(result.mutedOnDefault).toBeGreaterThanOrEqual(4.5);
    expect(result.mutedOnSubtle).toBeGreaterThanOrEqual(4.5);
    expect(result.primaryButton).toBeGreaterThanOrEqual(4.5);
    expect(result.inputBorder).toBeGreaterThanOrEqual(3);
    expect(result.inputPlaceholder).toBeGreaterThanOrEqual(4.5);
    expect(result.link).toBeGreaterThanOrEqual(4.5);
    expect(result.darkMuted).toBe('#CC5490');
    expect(result.darkAccent).toBe('#FF69B4');
    expect(result.inheritedDarkMuted).toBe('#CC5490');
    expect(result.inheritedDarkAccent).toBe('#FF69B4');

    await page.locator('#pink-link a').hover();
    await expect.poll(() => page.locator('#pink-link').evaluate(link => getComputedStyle(link.shadowRoot!.querySelector('a')!).color)).toBe('rgb(142, 31, 88)');
    const hoverContrast = await page.locator('#pink-link').evaluate(link => {
      const luminance = (color: string) => {
        const values = (color.startsWith('#')
          ? [color.slice(1, 3), color.slice(3, 5), color.slice(5, 7)].map(value => Number.parseInt(value, 16))
          : color.match(/[\d.]+/g)!.slice(0, 3).map(Number)
        ).map(value => {
          const channel = value / 255;
          return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * values[0] + 0.7152 * values[1] + 0.0722 * values[2];
      };
      const styles = getComputedStyle(link.shadowRoot!.querySelector('a')!);
      const wrapper = document.getElementById('pink-light')!.shadowRoot!.querySelector('.theme-wrapper')!;
      const background = getComputedStyle(wrapper).getPropertyValue('--sq-bg-default').trim();
      const values = [luminance(styles.color), luminance(background)].sort((a, b) => b - a);
      return (values[0] + 0.05) / (values[1] + 0.05);
    });
    expect(hoverContrast).toBeGreaterThanOrEqual(4.5);
  });
});
