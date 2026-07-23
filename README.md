# Platon Page Skill

Generate safe, editor-ready Platon dynamic pages as three independently copyable payloads: Vue template, CSS, and Vue 2 Options API JavaScript.

The skill is self-contained. It targets Vue 2.6.12 and BootstrapVue 2.21.1 and does not need repository access.

## Install in Codex

Ask Codex: `Install the skill from https://github.com/SamandarUralov/platon-page-skill/tree/main/platon-page`.

Or use the npm installer:

```bash
npx -y @samandar/platon-page install --target codex
```

The installer refuses to overwrite an existing skill unless you add `--force`. You can also install directly from the repository with the bundled Codex installer:

```bash
python3 ~/.codex/skills/.system/skill-installer/scripts/install-skill-from-github.py \
  --repo SamandarUralov/platon-page-skill \
  --path platon-page
```

Restart or begin a new Codex turn after installation. Invoke it with `$platon-page`, or use a natural request such as: “Build a Platon dynamic page with separate template, CSS, and JavaScript payloads.”

## Install in Claude Code

Install it globally so it is available in every Claude Code project:

```bash
npx -y @samandar/platon-page install --target claude
```

Or install it directly from the repository:

```bash
git clone --depth 1 https://github.com/SamandarUralov/platon-page-skill.git /tmp/platon-page-skill
mkdir -p ~/.claude/skills
cp -R /tmp/platon-page-skill/platon-page ~/.claude/skills/platon-page
```

Restart Claude Code, then use `/platon-page` or make a natural request such as: “Create a Platon dynamic page with separately copyable template, CSS, and JavaScript.” Claude Code loads personal skills from `~/.claude/skills/<skill-name>/SKILL.md`.

For one repository only, copy the `platon-page` folder to `<project-root>/.claude/skills/platon-page/` instead. See Anthropic’s [Claude Code skills documentation](https://code.claude.com/docs/en/slash-commands).

## Install in Claude web or desktop

1. Download or clone this repository.
2. Create a ZIP that contains the `platon-page` folder at its root:

   ```bash
   cd /path/to/platon-page-skill
   zip -r platon-page.zip platon-page
   ```

3. In Claude, enable **Code execution and file creation** in Settings > Capabilities when needed.
4. Go to **Customize > Skills**, click **+ Create skill** > **Upload a skill**, and upload `platon-page.zip`.
5. Enable the uploaded skill and ask for a Platon dynamic page naturally, or invoke `/platon-page` where the surface supports it.

Claude custom skills uploaded this way are private to the account by default. Team and Enterprise owners can provision or share them through organization settings. See Anthropic’s [custom skills guide](https://support.claude.com/en/articles/12512180-use-skills-in-claude).

## Use in another LLM

Generic ChatGPT sessions cannot automatically install or discover Codex skills. Provide the contents of `platon-page/SKILL.md` and `platon-page/references/runtime-contract.md` as instructions/context, then ask for a Platon dynamic page. The skill is intentionally portable and contains the supported runtime contract.

## Repository layout

```text
.
├── bin/
│   └── install.js                 # npm installer CLI
├── platon-page/                   # canonical skill source
│   ├── SKILL.md
│   ├── agents/
│   │   └── openai.yaml
│   └── references/
│       └── runtime-contract.md
├── package.json
└── README.md
```

Local `.agents/` installations and editor settings are intentionally excluded
from version control so the skill has one canonical source tree.
