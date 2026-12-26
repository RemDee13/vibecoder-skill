<p align="center"><img src="assets/readme/cover.webp" width="100%" alt="Vibecoder Skill: draw the plan first, then write the code. A blueprint whose rooms are the documents the skill creates in ./docs, with CLAUDE.md at the front door"></p>

<p align="center"><a href="#install"><img src="assets/readme/install.png" width="50%" alt="Install the skill: npx vibecoder-skill"></a><a href="https://buymeacoffee.com/remdee13"><img src="assets/readme/coffee.png" width="50%" alt="Buy me a coffee"></a></p>

<h1 align="center">Vibecoder Skill</h1>

<p align="center">
  <a href="https://www.npmjs.com/package/vibecoder-skill"><img src="https://img.shields.io/npm/v/vibecoder-skill?label=npm&color=1846b8" alt="vibecoder-skill on npm"></a>
  <a href="https://code.claude.com/docs/en/skills"><img src="https://img.shields.io/badge/Claude_Code-skill-1846b8" alt="A skill for Claude Code"></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/license-MIT-1846b8" alt="License: MIT"></a>
</p>

<p align="center"><b>A kickoff ritual for Claude Code.</b><br>Discovery, stack, living docs and a tailored <code>CLAUDE.md</code>, all before the first line of product code.</p>

<p align="center">
  <a href="#what-lands-in-your-project">What you get</a> ·
  <a href="#five-phases">Phases</a> ·
  <a href="#rules-baked-in">Rules</a> ·
  <a href="#install">Install</a>
</p>

Starting a project with an agent usually means improvising: code first, structure later, decisions undocumented, and the occasional "wait, I didn't ask for that". Vibecoder Skill makes the kickoff a deliberate sequence. It wakes up when you start something new, agrees on the plan with you, lays down documentation that grows with the code, and writes the working rules into the project itself.

```bash
npx vibecoder-skill
```

Then open Claude Code and say what you want to make: *"let's build a new app"*, *"I want to spin up a Telegram bot"*, *"scaffold a new service"*. The skill takes the kickoff from there.

## What lands in your project

```
your-project/
├── CLAUDE.md               conventions, stop points and prohibitions for this product
└── docs/
    ├── project-idea.md     problem, audience, value, v1 scope, what is out of scope
    ├── stack.md            technologies, external services and APIs, environments
    ├── roadmap.md          now, next, later
    ├── todo.md             in progress, backlog, done
    └── decision-log.md     every fork, dated
```

The set adapts to the product. An app with an interface also gets `ui-ux-flow.md`, a product going to market gets `marketing-flow.md`, and `architecture.md`, `data-model.md` and `api.md` appear when they are needed. A throwaway script gets none of these.

The files are filled with what you said during discovery, not with empty headings.

## Five phases

| Phase | What happens |
| --- | --- |
| **1. Discovery** | Claude asks about the idea, the problem, the product type, features and constraints, one or two questions at a time. Then it proposes a stack and the external services the product needs, and says which are paid and where a key is required. |
| **2. Obsidian or markdown** | You choose how `./docs` is kept: an Obsidian wiki with cross-links, a knowledge graph and a note per module, or plain markdown. The choice shapes every document. |
| **3. The docs** | Claude creates the document set for your product type. |
| **4. `CLAUDE.md`** | Claude writes a `CLAUDE.md` in the project root: code conventions, stop points, prohibitions and authorship rules for this product. |
| **5. Development** | The baseline rules stay on: decisions go to you, commits wait for your word, docs stay alive. |

Product code starts only after phases 1 to 4.

## Rules baked in

- **You make the decisions.** At every fork Claude states the options, recommends one and waits for your choice.
- **Ask, don't guess.** Blocked by something unknown or restricted, Claude asks instead of working around it.
- **Commits on confirmation.** No automatic commits or pushes. Claude proposes them after each major action and waits.
- **Your authorship.** No "Generated with Claude" or "Co-Authored-By" traces in commits, code or docs.
- **No surprises.** If an action would make you say "wait, I didn't ask for that", Claude asks first.

## Install

For your user account, so it works in every project:

```bash
npx vibecoder-skill
```

For the current project only:

```bash
npx vibecoder-skill --project
```

The skill goes to `~/.claude/skills/vibecoder-skill/`, or to `./.claude/skills/vibecoder-skill/` with `--project`. Start a new Claude Code session and it is detected automatically.

<details>
<summary><b>From the <code>.skill</code> file</b></summary>

Download `vibecoder-skill.skill` from the [releases](https://github.com/RemDee13/vibecoder-skill/releases) and drag it into Claude Code, or unzip it into your skills directory.

</details>

<details>
<summary><b>By hand</b></summary>

```bash
git clone https://github.com/RemDee13/vibecoder-skill.git
mkdir -p ~/.claude/skills/vibecoder-skill
cp -r vibecoder-skill/SKILL.md vibecoder-skill/references ~/.claude/skills/vibecoder-skill/
```

</details>

## What is inside

| File | What it holds |
| --- | --- |
| [`SKILL.md`](SKILL.md) | The five phases and the baseline rules |
| [`references/docs-templates.md`](references/docs-templates.md) | A template for every document in `./docs` |
| [`references/claude-md.md`](references/claude-md.md) | The base for the generated `CLAUDE.md` |
| [`references/obsidian.md`](references/obsidian.md) | Conventions for the Obsidian wiki |
| [`bin/cli.js`](bin/cli.js) | The `npx` installer |

## Contributing

Issues and pull requests are welcome. If you adapt the skill for a specific stack or workflow, a pull request that describes the change is appreciated.

## Support the project

Vibecoder Skill is free. If it saved you a messy start, a coffee keeps it moving.

<p align="center"><a href="#install"><img src="assets/readme/install.png" width="50%" alt="Install the skill: npx vibecoder-skill"></a><a href="https://buymeacoffee.com/remdee13"><img src="assets/readme/coffee.png" width="50%" alt="Buy me a coffee"></a></p>

## License

[MIT](./LICENSE)
