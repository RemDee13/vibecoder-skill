#!/usr/bin/env node
"use strict";

/**
 * Installs the vibecoder skill into the Claude Code skills directory.
 *
 * Usage:
 *   npx vibecoder-skill            Install for the current user (~/.claude/skills)
 *   npx vibecoder-skill --project  Install into the current project (./.claude/skills)
 */

const fs = require("fs");
const os = require("os");
const path = require("path");

const SKILL_NAME = "vibecoder-skill";
const ITEMS = ["SKILL.md", "references"];

const args = process.argv.slice(2);
const projectMode = args.includes("--project") || args.includes("-p");

const packageRoot = path.join(__dirname, "..");
const baseDir = projectMode
  ? path.join(process.cwd(), ".claude", "skills")
  : path.join(os.homedir(), ".claude", "skills");
const target = path.join(baseDir, SKILL_NAME);

try {
  fs.mkdirSync(target, { recursive: true });

  for (const item of ITEMS) {
    const src = path.join(packageRoot, item);
    if (!fs.existsSync(src)) continue;
    fs.cpSync(src, path.join(target, item), { recursive: true });
  }

  console.log(`\n  vibecoder-skill installed to:\n  ${target}\n`);
  console.log("  Start a new Claude Code session and it will be detected automatically.");
  console.log("  Trigger it by starting a new project, e.g. \"let's build a new app\".\n");
} catch (err) {
  console.error(`\n  Installation failed: ${err.message}\n`);
  console.error("  You can install manually by copying the SKILL.md and references/");
  console.error(`  folder into ${path.join(baseDir, SKILL_NAME)}\n`);
  process.exit(1);
}
