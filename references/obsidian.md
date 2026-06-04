# Obsidian Wiki Mode

Read this when, in Phase 2, the user chose to maintain `./docs` as an Obsidian wiki. The idea is to turn documentation into a navigable "wiki of the project and codebase": linked notes, an index map, a knowledge graph.

## What changes vs. plain markdown

- Cross-references use `[[Note name]]` rather than relative paths. Obsidian builds a graph and backlinks from them.
- You add an **index map** (MOC, Map of Content), the entry point into the vault.
- Notes are tagged (`#decision`, `#module`, `#api`) for filtering.
- As development proceeds you create **code notes**, one per module/component/significant entity, linked to architecture and decisions. This is the "wiki of the codebase".

## Vault structure

`./docs` becomes the vault. A rough layout:

```
docs/
├── index.md            # MOC: entry point, links to everything key
├── project-idea.md
├── stack.md
├── roadmap.md
├── todo.md
├── decision-log.md
├── ui-ux-flow.md       # if there's a UI
├── architecture.md
└── code/               # codebase wiki: notes per module/component
    ├── _index.md       # MOC for the code section
    ├── <module>.md
    └── ...
```

## index.md (MOC)

```markdown
# <Project> Map

## Concept
- [[project-idea]]
- [[stack]]
- [[roadmap]]
- [[todo]]

## Decisions
- [[decision-log]]

## Code
- [[code/_index]]
```

## Code note

Create one when a significant module appears, and link it to its context.

```markdown
# <Module name>

Tag: #module

## Purpose
What it's responsible for.

## Key elements
Functions/classes/components and their roles.

## Links
- Uses: [[<other module>]]
- Design decision: [[decision-log]] (entry dated YYYY-MM-DD)

## Notes
Non-obvious points, gotchas.
```

## If an Obsidian connector (MCP) is available

Claude Code may have Obsidian connected via MCP. If such a tool is available, use it to read/write/search the vault (more reliable than guessing paths). If there's no connector, just write Obsidian-compatible markdown files into `./docs`; the user will open the folder as a vault. Don't assume a connector exists; check the available tools before relying on one.

## Maintaining the graph

Connectivity is the main value of this mode. When you create a new note, add a link to it from `index.md` or the relevant MOC, and set links to adjacent notes. An isolated note that nothing references loses half its point.
