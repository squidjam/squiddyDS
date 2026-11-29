# Contributing

Thanks for your interest in Squiddy Design System. For larger changes, open an issue first to discuss the proposed approach. Keep pull requests focused and include tests or documentation updates when they change behavior or public APIs.

## Set up the project

```bash
npm ci
npx playwright install chromium
```

## Validate changes

```bash
npm run build
npm test
```

The Playwright suite runs in Chromium. On GitHub Actions, CI installs Chromium and runs these checks for pull requests and pushes to `main`.

## Report security issues

Do not report suspected vulnerabilities in public issues or pull requests. Follow the private reporting instructions in [SECURITY.md](SECURITY.md).
