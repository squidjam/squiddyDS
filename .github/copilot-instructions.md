# Squiddy DS shared agent instructions

This is the canonical shared instruction index for GitHub Copilot and Junie. Junie is directed here by the root `AGENTS.md`; its project configuration also loads skills from `.github/skills/`.

## Skills

Use the authoritative skill bundle under `.github/skills/`, including its supporting resources. Do not copy full skill bundles into tool-specific directories.

- [Design critique](skills/design-critique/SKILL.md) — evaluate component visual quality, accessibility, and consistency when design review or visual-improvement work is requested.
- [Security audit](skills/security-audit/SKILL.md) — use for security guidance and explicitly requested security reviews. A full audit is only appropriate for explicit full/comprehensive audit or pen-test requests; follow the skill's execution-safety and evidence requirements.

## Custom agents

GitHub custom agent profiles live in `.github/agents/` and delegate to the canonical skills above:

- [Design critique agent](agents/design-critique.agent.md)
- [Security audit agent](agents/security-audit.agent.md)

## Workflows

- [CI](workflows/ci.yml) runs dependency installation, the production build, and the Chromium Playwright suite on pull requests and pushes to `main`.
- [Deploy Storybook](workflows/deploy-storybook.yml) publishes the static Storybook site to GitHub Pages on pushes to `main` and manual dispatch.
- [OSV-Scanner](workflows/osv-scanner.yml) runs weekly, on pushes to `main`, and by manual dispatch.

## Keeping agent guidance in sync

Keep substantive guidance in the canonical skill bundles and this index. Harness-specific entry points should be short pointers only. When adding or removing a skill, agent, or workflow, update this catalog and its corresponding canonical files; do not maintain a second copy of skill resources.
