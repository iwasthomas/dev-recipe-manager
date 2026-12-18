**English** · [한국어](README.ko.md)

# Dev Recipe Manager

**Tell your coding agent what you want to build. It picks the skills.**

There are a lot of good agent skills and MCP servers now: design generators, planning workflows, code navigators, browser tools. Several of them claim the same job, some load on every session, and a few install hooks. Dev Recipe Manager is one skill that sits on top of a **curated list** of them. You describe the outcome; it asks a few questions, picks a recipe, and hands you the smallest skill set that fits, with a ready-to-copy prompt for every step.

Nothing is installed, connected or deployed until you say yes to that exact action.

```
"I want a site or app that suggests a date course and what to wear for the weather."
        │
        ▼
 grill-me ──► recipe brief      web or app? login? location? which data APIs?
        │
        ▼
 recipe ────► mini-app  + security review (location) + docs lookup (weather/places APIs)
        │
        ▼
 skill set ─► Hallmark · Superpowers · Context7 · Chrome DevTools MCP
              left out on purpose: Serena, Understand Anything (new codebase)
        │
        ▼
 PRD.md → ROADMAP.md (MVP / v1 / Later) → "Approve and start the MVP?"
```

The full walk-through of this example is in [`docs/examples/date-course-outfit.md`](docs/examples/date-course-outfit.md) (in Korean).

## What it does

- **Asks once, then stays quiet.** One [grill-me](https://github.com/mattpocock/skills) session fills a short brief: what you are building, new or existing, sensitive data, how much UI, platform. Later steps never ask the same thing again.
- **Picks from a curated list only.** If something is not on the list, it says so instead of recommending a random tool.
- **Zero tools is a valid answer.** A VAT calculator gets built directly, with no PRD and no plugins.
- **PRD → ROADMAP → MVP.** New work gets a one-screen PRD and a three-phase roadmap. After one approval, the agent builds the MVP only.
- **One design generator per project.** Hallmark makes the first draft. If you don't like it, the agent offers to switch the project to Taste Skill. It never runs both on the same page.
- **Grows with the project.** New projects start lean. A read-only size check (`scripts/project-check.mjs`) suggests Serena, Understand Anything, Playwright or a security review once the codebase gets big enough to need them.
- **Approval gates everywhere.** Installs, hooks, global settings, accounts, API keys, deploys and production access each need their own yes. Install commands come only from a source registry that records where each command was verified and when.

## Recipes

| Group | Recipe | For |
|---|---|---|
| App | `mini-app` | A small tool with a few screens or saved data |
| App | `saas` | Accounts, user data, payments, several users |
| Website | `landing-page` | One page, one action |
| Website | `website` | Several pages with shared layout |
| Artifact | `document-artifact` | Print PDF and mobile web from one source |
| Widget | `phone-widget` | iOS or Android home-screen widget |
| Existing code | `ui-redesign` · `legacy-project` · `debug-incident` · `bugfix-small` | Change, understand or fix what exists |
| Agent | `ai-agent` | Chatbots, tool-using agents, automations |
| None | `direct` | Small, clear work: just build it |

Requests that match none of these get the nearest recipe, plus a plain note about what the curated list cannot cover.

## The curated list

| Role | Tool |
|---|---|
| Requirements | [grill-me / grilling](https://github.com/mattpocock/skills) |
| Planning, TDD, debugging | [Superpowers](https://github.com/obra/superpowers) |
| Design (new) | [Hallmark](https://github.com/Nutlope/hallmark) → [Taste Skill](https://github.com/Leonxlnx/taste-skill) |
| Design (existing UI, native screens) | [Impeccable](https://github.com/pbakaus/impeccable) |
| Design (guidance only) | [Frontend Design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) |
| Design reference data (optional) | [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) |
| Design system / components / effects | [Astryx](https://github.com/meta/astryx) · [21st MCP](https://github.com/21st-dev/magic-mcp) · [Hairline](https://github.com/lucasmarkes/hairline) |
| Code navigation / architecture map | [Serena](https://github.com/oraios/serena) · [Understand Anything](https://github.com/KnowifyLab/Understand-Anything) |
| Docs lookup | Context7 |
| Browser checks / E2E | [Chrome DevTools MCP](https://github.com/ChromeDevTools/chrome-devtools-mcp) · Playwright |

None of these are bundled. Dev Recipe Manager only names them and, after your approval, installs them from their own sources. Their licences, hooks and data collection are listed in [`catalog/sources.md`](skills/dev-recipe-manager/catalog/sources.md).

## Install

**Claude Code (plugin)**
```
/plugin marketplace add iwasthomas/dev-recipe-manager
/plugin install dev-recipe-manager@dev-recipe-manager
```

**Claude Code / Codex (copy the skill)**
- Claude Code: copy `skills/dev-recipe-manager/` to `.claude/skills/` in your project (or `~/.claude/skills/` for all projects).
- Codex: copy it to `.agents/skills/` (or `~/.agents/skills/`).

**Other agents**
See [`adapters/host-compatibility.md`](skills/dev-recipe-manager/adapters/host-compatibility.md): Muse is supported, and hosts without skill support can use a manual fallback.

Works best with grill-me ([mattpocock/skills](https://github.com/mattpocock/skills)) already installed. Without it, the skill asks the brief questions itself.

## Try it

```
Dev Recipe Manager로 [what you want to build]을 만들 스킬 모음을 골라 줘.
Pick the skill set for [what you want to build]. Ask before installing anything.
```

## Make it yours

Copy `user-preferences.example.md` to `user-preferences.md` next to `SKILL.md`. There you can:
- exclude tools;
- change the design order;
- turn off the PRD/ROADMAP step;
- set the size thresholds for the project check.

## Status

`v0.2.0`. Tested end to end in Claude Code: a new-app request went through grill-me, the recipe, the skill set, and PRD and ROADMAP, with nothing installed. Codex and Muse install paths come from those tools' documentation and have not been run yet. See [`CHANGELOG.md`](CHANGELOG.md).

## Disclaimer

This project is not affiliated with, or endorsed by, the authors of the tools it lists. Tool names belong to their owners. Install commands were copied from each project's own documentation on the date shown in `sources.md`; check the source before installing.

## License

[MIT](LICENSE). This covers the files in this repository only, not the tools it recommends.
