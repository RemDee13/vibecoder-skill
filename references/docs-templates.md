# ./docs Document Templates

Read before scaffolding `./docs`. Match the set to the product type (see SKILL.md, Phase 3). Fill with real content from discovery, not empty headings. Documents are living, so expand them as you go.

If Obsidian mode is on, add `[[...]]` cross-links between documents and maintain an index map; otherwise use ordinary relative links.

---

## project-idea.md

```markdown
# Product Idea

## What it is
One or two sentences: the essence of the product.

## Problem
What pain we solve and for whom.

## Audience
Who it's for. Segments, if there are several.

## Value
Why people will use it. How it's better than alternatives.

## v1 scope
What goes into the first version.

## Out of scope
What we deliberately are NOT doing now (to prevent scope creep).
```

## stack.md

```markdown
# Stack and Services

## Technologies
- Language / framework / database, and why each.

## External services and APIs
| Service | Purpose | Paid | Key/access |
|---------|---------|------|------------|
| ...     | ...     | y/n  | where to get it |

## Environments
Local / staging / production: how they're set up, where it's hosted.
```

## roadmap.md

```markdown
# Roadmap

## Now (v1 / MVP)
- Key milestones for the first version.

## Next
- What comes after launch.

## Later / ideas
- Long horizon, optional.
```

## todo.md

```markdown
# TODO

## In progress
- [ ] ...

## Backlog
- [ ] ...

## Done
- [x] ...
```

## decision-log.md

The primary "why we did it this way" document. Append every notable fork. Newest on top.

```markdown
# Decision Log

## YYYY-MM-DD: Short title
- Context: the situation and constraints.
- Decision: what was chosen.
- Alternatives: what was rejected and why (1-2 lines each).
- Consequences: what it gives us and what it costs.
```

## ui-ux-flow.md (for products with an interface)

```markdown
# UI/UX Flow

## Screens
List of key screens and their purpose.

## User journeys
Step by step: how the user completes key tasks.

## States
Empty states, loading, errors, success.

## Navigation
How screens connect.
```

## marketing-flow.md (for products going to market)

```markdown
# Marketing Flow

## Positioning
How we describe the product in one line.

## Funnel
The path from first touch to payment/activation.

## Channels
Where the audience comes from.

## Metrics
What counts as success.
```

## architecture.md (as needed)

```markdown
# Architecture

## Overview
Component diagram and how they communicate.

## Key modules
What's responsible for what.

## Data flows
Where data moves from and to.
```

## data-model.md (as needed)

```markdown
# Data Model

## Entities
List of entities and their fields.

## Relationships
How entities relate.
```

## api.md (as needed)

```markdown
# API

## Endpoints
| Method | Path | Purpose | Input | Output |
|--------|------|---------|-------|--------|

## Authentication
How requests are authorized.
```
