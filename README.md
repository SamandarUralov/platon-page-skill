# Platon Page Skill

Generate safe, editor-ready Platon dynamic pages as three independently copyable payloads: Vue template, CSS, and Vue 2 Options API JavaScript.

The skill is self-contained. It targets Vue 2.6.12 and BootstrapVue 2.21.1 and does not need repository access.

## Install in Codex

Ask Codex: `Install the skill from https://github.com/SamandarUralov/platon-page-skill/tree/main/platon-page`.

Or run the bundled Codex installer:

```bash
python3 ~/.codex/skills/.system/skill-installer/scripts/install-skill-from-github.py \
  --repo SamandarUralov/platon-page-skill \
  --path platon-page
```

Restart or begin a new Codex turn after installation. Invoke it with `$platon-page`, or use a natural request such as: “Build a Platon dynamic page with separate template, CSS, and JavaScript payloads.”

## Use outside Codex

Generic ChatGPT sessions cannot automatically install or discover Codex skills. Provide the contents of `platon-page/SKILL.md` and `platon-page/references/runtime-contract.md` as instructions/context, then ask for a Platon dynamic page. The skill is intentionally portable and contains the supported runtime contract.

## Repository layout

```text
platon-page/
├── SKILL.md
├── agents/openai.yaml
└── references/runtime-contract.md
```
