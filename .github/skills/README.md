# GitHub Copilot skills

Each skill lives in its own directory with a `SKILL.md` entry point and any supporting resources stored alongside it.

GitHub custom agent profiles live in `.github/agents/` and reference the skills in this directory. The repository also keeps compatibility copies for other agent clients: design critique in `.agents/skills/design-critique/` and security audit in `.claude/skills/security-audit/`. Keep these copies synchronized when updating a skill; do not remove them as part of the GitHub migration.
