# CLAUDE.md Base

`CLAUDE.md` goes at the project root and is read in every Claude Code session for this project. It's not a copy of the template but an instance of the rules tailored to the specific product, so fill it with real details from discovery and the chosen stack. Keep it short and to the point; a bloated CLAUDE.md goes unread.

## Skeleton

```markdown
# CLAUDE.md: <Project name>

## About
One or two sentences: what we're building. Full idea in ./docs/project-idea.md.

## Stack
- Language / framework / database / key services.
- Full details in ./docs/stack.md.

## How to write code here
- Style and formatting: <per stack, e.g. PEP8 + ruff; ESLint + Prettier>.
- Structure: <where things go>.
- Naming: <project conventions>.
- Tests: <what we test with and how>.
- Document public functions (docstrings/JSDoc) and the non-obvious "why" in comments.

## The user makes the decisions
At every fork, stop and hand the decision to the user; don't choose for them.
State the options, give your recommendation with reasoning, and wait for their choice.
This is a deliberately cautious mode: one extra question beats something done behind their back.

Always ask before:
- Anything irreversible: deleting files/data, migrations, schema changes.
- New dependencies or changing the stack.
- Architectural decisions with long-term consequences.
- Sensitive areas: auth, payments, security, private data.
- Ambiguous requirements.
- Large refactors or going beyond the task.
- Anything that costs money or touches production.
<Plus product specifics, e.g. for a bot: "before changing a production workflow";
for a site on a CDN: "before changing DNS / edge routes".>

## If you don't know or can't, ask
If you don't know something, aren't sure, or can't do it because of a limitation,
rule, or lack of access, don't guess and don't work around it silently. State the
blocker plainly and ask the user to decide how to proceed.

## Commits and pushes only with confirmation
- Don't commit automatically. After each completed major action (feature, module,
  notable refactor), stop, propose a commit and push, show what would be included,
  and wait for the user's confirmation.
- Never push to main or deploy without an explicit "yes".

## Authorship belongs to the user
The code belongs to the user. Leave no Claude/AI traces:
- In commit messages: no "Generated with Claude", "Co-Authored-By: Claude",
  or similar attributions.
- In code, comments, and documentation: no mention that an AI wrote it.
- Write as if the author is the user.

## What to avoid
- Don't commit secrets/.env/keys.
- Don't force-push to shared branches.
- Don't run destructive commands without confirmation.
- Don't change production infrastructure without confirmation and a backup.
- Don't invent APIs; verify what exists.
- Don't leave code half-applied silently.

## Documentation
Lives in ./docs (<Obsidian wiki | plain markdown>). Keep it current:
decisions to decision-log.md, progress to todo.md / roadmap.md.
```

## Adaptation tips

- **Stop points and prohibitions** should be concrete, not abstract. For a production bot the main risk is breaking the live workflow; for a SaaS with billing it's payments and migrations; for a content site it's deploys and DNS. Put into CLAUDE.md what's actually dangerous here.
- **The "how to write code" section** should be tied to the chosen stack: specific linters, formatters, and this project's folder structure.
- Don't duplicate the docs content in CLAUDE.md; link to it. CLAUDE.md answers "how to behave in this project"; docs answer "what and why we're building".
