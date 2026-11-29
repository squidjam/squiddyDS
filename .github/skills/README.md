# Canonical agent skills

Each skill lives in its own directory with a `SKILL.md` entry point and its supporting resources. This directory is the single source of truth for the repository's skills.

GitHub custom agent profiles live in `.github/agents/` and reference these skills. Junie reads shared repository instructions from the root `AGENTS.md` and discovers these skills through `.junie/config.json`. The Claude security-audit entry point is only a short pointer to the canonical bundle; its supporting resources remain here. Do not add full skill copies under `.agents/` or `.claude/`.
