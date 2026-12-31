[한국어](README.md) · **English**

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/banner-en-dark.svg" />
    <img src="assets/banner-en-light.svg" alt="Dev Recipe Manager" width="100%" />
  </picture>
</p>

<p align="center">
  <a href="CHANGELOG.md"><img src="https://img.shields.io/badge/version-0.16.0-c4231f?style=flat" alt="Version 0.16.0" /></a>
  &nbsp;
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-152238?style=flat&amp;logo=github&amp;logoColor=white" alt="MIT License" /></a>
  &nbsp;
  <a href="#install"><img src="https://img.shields.io/badge/Claude%20Code-plugin-152238?style=flat" alt="Claude Code plugin" /></a>
  &nbsp;
  <a href="#install"><img src="https://img.shields.io/badge/Codex-skill-152238?style=flat" alt="Codex skill" /></a>
  &nbsp;
  <a href="#recipes"><img src="https://img.shields.io/badge/recipes-13-152238?style=flat" alt="13 recipes" /></a>
</p>

**Dev Recipe Manager** lets your coding agent choose the skills for you. Say what you want to build. It asks a few questions, picks a recipe and hands back the smallest set of skills that fits, from a curated list. Every step comes with a prompt you can copy. Nothing is installed until you approve it.

## The flow

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/flow-en-dark.svg" />
    <img src="assets/flow-en-light.svg" alt="Flowchart: install, questions, recipe and skills, your approval, skill installs, PRD, build, with every branch" width="100%" />
  </picture>
</p>

1. **Call it.** In a project that is on, asking for a feature or a design change is enough. Typos, located bugs and changes you spelled out are just made.
2. **Questions.** It asks until no decision is left open.
3. **Your yes.** It shows what it understood and what would be installed, then waits. The recipe, the reasons and the skills appear only when first chosen or changed. In a project you call it in for the first time, it also asks here whether to keep using it.
4. **Install and build.** It installs and checks everything approved, then goes through PRD and ROADMAP and builds the MVP first.

## Get started

```
/plugin marketplace add iwasthomas/dev-recipe-manager
/plugin install dev-recipe-manager@dev-recipe-manager
```

This installs for **all your projects** (user scope). For one project only, see [Install](#install). Installing alone changes nothing: it **starts by itself only in a project you turned it on in**, after you call it there with `/dev-recipe-manager`. Call it **once per project**: with your approval it leaves a short block in `CLAUDE.md` or `AGENTS.md`, so the chosen skills and UX principles keep applying.

After installing, call it in your project:

```
/dev-recipe-manager
```

### Turning it on and off

> [!IMPORTANT]
> **It works only in projects you turn on (since 0.15.0).** When you call the skill it asks whether to keep using it in this project, and a yes creates `.dev-recipe-manager/gate-on`. In folders without that file the hooks do nothing. You can also say "turn it on" or "turn it off"; commit the file to have it on for other PCs and cloud sessions (they need the plugin too). **Projects set up with 0.14.0 or earlier have to be turned on once.** In a project that is on, the order is: questions → recipe and skills → your yes → installs → build.

You do not have to edit `CLAUDE.md` or `AGENTS.md`; leaving the chosen skills there is optional. On **Codex**, install with `codex plugin marketplace add iwasthomas/dev-recipe-manager` and `codex plugin add dev-recipe-manager@dev-recipe-manager`, then **trust the hooks once in `/hooks`** (again after an update changes the script).

<details>
<summary>What the hooks guarantee, and where they stop</summary>
<br />

| What | How far it is guaranteed |
|---|---|
| The order is put in context at session start (hook) | Every time, in a project that is on |
| A stop before the first edit of a project file (hook) | File edit tools and common shell writes (`>`, `tee`, `sed -i`, `cp`, `npm install` and the like) are refused until the session's first one is opened. For a change you spelled out, the agent opens it without a prompt (whether it is clear enough is the AI's judgement); other work needs your approval. Claude Code shows a confirmation prompt, also in modes that skip permission prompts. Codex hooks cannot show one, so you **answer with the single word "승인" or "approve"** |
| That the questions were actually asked | **Not guaranteed.** It is the model's judgment. If the prompt appears and you were not asked anything, say no |

Not stopped: files written inside a script or program (`python build.py`), files written by MCP tools, and a second task in the same session. No hooks: a copied skill folder without the plugin, Muse, Claude Duet. Hooks in a repository's `.claude/settings.json` do not run in cloud project threads. Needs Node. Where nobody can answer (`claude -p`, `codex exec`, scheduled runs) edits are refused, so set `DEV_RECIPE_MANAGER_GATE=off`; to turn off one subfolder of a project that is on, create `.dev-recipe-manager/gate-off` there.

**Limit on Codex:** that it keeps asking until no decision is left open has not been confirmed on Codex. It was only tried with `codex exec` (codex-cli 0.172.0, gpt-6-luna), not in interactive Codex. The Codex base instructions in those sessions strongly preferred making assumptions and carrying on over stopping to ask. We guess this is the main cause, but the possible causes were not tested one at a time. The hooks only block file writes; they cannot make the model ask more. An answer such as "go with your recommendation" may be read as handing over the remaining decisions too, so answer each question specifically (this advice also rests on a guess).

</details>

## Try it

**Example prompt**

> /dev-recipe-manager Pick the skill set for a site or app that suggests a date course and what to wear for the weather. Ask before installing anything.

Korean works too: `/dev-recipe-manager [만들 것]을 만들 스킬 모음을 골라 줘.`

In a project that is on it also starts without the command ("add booking"). A clear change such as "make the table of contents gap wider" is just made. In a project that is set up, a new feature gets only questions and your yes; the skill set is chosen again only when you change it.

### Example

<p align="center">
  <img src="assets/example-en.svg" width="100%" alt="A date-course app request goes through grill-me questions, the mini-app recipe and a four-tool skill set, your approval, installs, then PRD and ROADMAP" />
</p>

<p align="center">
  <a href="docs/examples/date-course-outfit.md">Full walk-through of this example</a> · <a href="#how-it-works">How it works</a> · <a href="#recipes">Recipes</a> · <a href="#install">Install options</a>
</p>

## Why

Agent skills and MCP servers keep multiplying: design generators, planning workflows, code navigators, browser tools. Several claim the same job. Some load into every session, and a few install hooks. Picking among them every time is a chore, and it is easy to install two that fight.

Dev Recipe Manager is one skill on top of a curated list. It knows which tool covers which job, and when a tool is not worth its cost.

## How it works

**Two guesses, confirmed once.** What you are making (document, website, app or tool, widget, existing screens or code, AI agent) picks the tools; how it will be used (once, by you, by others too) sets the weight of the steps. Something used once is built without a PRD.

**Questions before building.** With [grill-me](https://github.com/mattpocock/skills), it asks until you share an understanding. A recipe's fork questions are the minimum and there is no cap. What you do not know is shown as an assumption, and the final recommendation names one tool per job with the reason.

**Pick from the list only.** If the job needs a tool that is not on the list, it says so instead of recommending a random one. Zero tools is a valid answer too: a VAT calculator gets built directly, with no PRD and no plugins.

**PRD → ROADMAP → MVP.** New work starts with a one-screen PRD and a three-phase roadmap (MVP, v1, later). After a single approval, the agent builds the MVP only. Unknowns go to open questions instead of being guessed.

**One design generator per project.** Hallmark makes drafts only. If you don't like them, the agent offers to remove it and have Taste Skill (the compact package by default) build anew from the same brief. A whole new look for existing screens goes the same way, and a redesign first asks whether you chose the current design. It never runs both on one page.

**Set up once.** After the installs, the agent asks to leave a short block in the project's `CLAUDE.md` or `AGENTS.md`: which skill for which work, and where the UX principles and the Korean writing guide are. New sessions read it, so everyday requests follow it without calling this skill.

**Several projects in one repository.** Each folder gets its own recipe. The skills of that recipe are installed in that folder, and its `CLAUDE.md` records the recipe and when to use which skill. Only skills for the repository itself, such as this one, stay at the root.

**Grow with the project.** New projects start lean. A read-only size check (`scripts/project-check.mjs`) suggests Serena, Understand Anything, Playwright or a security review once the code is big enough to need them.

**Your yes first, installs before work.** It shows what it understood and which skills it will use, waits, installs all of them and checks they can be read, then starts. A missing skill stops the work instead of being skipped.

**Approve each step.** Installs, hooks, global settings, accounts, API keys, deploys and production access each need their own yes. Install commands come only from a source registry that records where and when each one was checked.

<details>
<summary>What you get back</summary>

<br />

| Part | What it holds |
|---|---|
| Brief | Deliverable, new or existing, size, sensitive data, UI and material, users and setting, platform, deploy target |
| Skill set | Each tool, its job, and whether it is installed, needs installing, needs an account, or is unverified |
| Steps | One prompt per step, ready to copy, with "use this instead when…" |
| Left out | Tools skipped on purpose, and why |
| Approvals | Every install, key, account or deploy that needs your yes |
| First step | What to do right now |

</details>

## Recipes

| Group | Recipe | For |
|---|---|---|
| App | `mini-app` | A small app with a few screens or saved data, or a work tool with many features or that changes your own files |
| App | `saas` | Accounts, user data, payments, several users |
| Website | `landing-page` | One page, one action |
| Website | `website` | Several pages with shared layout |
| Artifact | `document-artifact` | Print PDF and mobile web from one source |
| Widget | `phone-widget` | iOS or Android home-screen widget |
| Existing code | `ui-redesign` · `motion-polish` · `legacy-project` · `debug-incident` · `bugfix-small` | Change, understand or fix what exists |
| Agent | `ai-agent` | Chatbots, tool-using agents, automations |
| None | `direct` | Small, clear work: just build it |

A request that fits none of these gets the nearest recipe and a plain note about what the list cannot cover.

## The curated list

| Job | Tools |
|---|---|
| Requirements | [grill-me / grilling](https://github.com/mattpocock/skills) |
| Planning, TDD, debugging | [Superpowers](https://github.com/obra/superpowers) |
| New UI | [Hallmark](https://github.com/Nutlope/hallmark) first, then [Taste Skill](https://github.com/Leonxlnx/taste-skill) |
| Existing UI | [Unslop](https://github.com/heydamir/unslop) for one to a few web screens, [Impeccable](https://github.com/pbakaus/impeccable) for more screens or native |
| Product research, design variants, motion, polish, edge-case checks (not a generator) | [Emil Kowalski's skills](https://github.com/emilkowalski/skills) |
| Consumer UX principles, applied from plan to final check (flow, dark patterns, copy, graphics; Apps in Toss layer) | [Apps in Toss UI/UX guide](https://developers-apps-in-toss.toss.im/design/consumer-ux-guide) · [Toss product principles](https://toss.im/tossfeed/article/tossproductprinciples), paraphrased in `references/consumer-ux-principles.md` |
| Korean writing guide for users who work in Korean; read only for long prose | [fluent-korean](https://github.com/snflkd/fluent-korean) (MIT), copied in `references/fluent-korean.md` |
| Design guidance only | [Frontend Design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) |
| Design reference data (optional) | [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) |
| Style reference, one document (a site is named and no capture is given) | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) (MIT) |
| Design system, components, effects | [Astryx](https://github.com/meta/astryx) · [21st MCP](https://github.com/21st-dev/magic-mcp) · [shadcn MCP](https://ui.shadcn.com/docs/mcp) with [Magic UI](https://magicui.design) and [React Bits](https://github.com/DavidHDev/react-bits) · [Magic UI MCP](https://github.com/magicuidesign/mcp) · [Hairline](https://github.com/lucasmarkes/hairline) |
| Code navigation, architecture map | [Serena](https://github.com/oraios/serena) · [Understand Anything](https://github.com/KnowifyLab/Understand-Anything) |
| Docs lookup | Context7 |
| Browser checks, E2E | [Chrome DevTools MCP](https://github.com/ChromeDevTools/chrome-devtools-mcp) · Playwright |

None of these tools ship with this repository; only the two reference documents above (Consumer UX principles, Korean writing guide) do. Dev Recipe Manager names them and, after your approval, installs them from their own sources. Their licences, hooks and data collection are listed in [`catalog/sources.md`](skills/dev-recipe-manager/catalog/sources.md).

## Install

Run these inside Claude Code. The skill is namespaced as `dev-recipe-manager:`, so it does not collide with your other skills.

```
/plugin marketplace add iwasthomas/dev-recipe-manager
/plugin install dev-recipe-manager@dev-recipe-manager
```

That installs for **all your projects** (user scope is the default). To install for **one project only**, run these in a terminal inside the project folder:

```bash
claude plugin marketplace add iwasthomas/dev-recipe-manager --scope project
claude plugin install dev-recipe-manager@dev-recipe-manager --scope project
```

This records the plugin in the project's `.claude/settings.json`. We suggest keeping this skill global, since it is the entry point, and installing the tools it recommends per project.

Works best with grill-me from [mattpocock/skills](https://github.com/mattpocock/skills) installed. Without it, the skill asks the brief questions itself.

<details>
<summary>Claude Code, without the plugin</summary>

<br />

Copy `skills/dev-recipe-manager/` into `.claude/skills/` in your project, or into `~/.claude/skills/` for every project. Call it with `/dev-recipe-manager`. This route has no hooks.

</details>

<details>
<summary>Codex</summary>

<br />

Copy `skills/dev-recipe-manager/` into `.agents/skills/` in your project, or into `~/.agents/skills/`. Call it with `$dev-recipe-manager`; it can also start by itself in a project that is on. Copying the folder gives no hooks; for those, install with the `codex plugin` commands above.

</details>

<details>
<summary>Muse and other agents</summary>

<br />

See [`adapters/host-compatibility.md`](skills/dev-recipe-manager/adapters/host-compatibility.md). Muse reads the skill from `~/workspace/custom-skills`. Agents without skill support can paste `SKILL.md` and the chosen recipe by hand.

</details>

<details>
<summary>Claude Duet</summary>

<br />

Upload `skills/dev-recipe-manager/` as a ZIP in claude.ai. Skills on your account show up in Claude Duet too. Duet has no `/plugin` command, so the skill picks the set and writes the PRD and ROADMAP, and for each install it tells you what to enable or upload in claude.ai settings, or shows an install card for plugins in Anthropic's directory. Hooks are not available there. Not run end to end in Duet yet; see the [host table](skills/dev-recipe-manager/adapters/host-compatibility.md).

</details>

<details>
<summary>Cloud sessions and the Claude app</summary>

<br />

Cloud sessions (claude.ai/code, `claude --cloud`) start from your repository, not from your PC. Per the official docs:

| Where the skill lives | Visible in a cloud session |
|---|---|
| Your PC (`~/.claude/skills`, plugins installed with `/plugin`) | No |
| The project repo (`.claude/skills/`) | Yes |
| A subfolder of the repo (`<folder>/.claude/skills/`) | Once a file in that folder is read; project threads did not list it in one check, so the folder's `CLAUDE.md` names the path |
| A marketplace declared in the repo settings | No (Anthropic-hosted environments) |
| Skills and plugins enabled on your claude.ai account | Yes, synced at session start |
| MCP servers in the repo's `.mcp.json` | Yes in one-repo sessions, no in project threads (use a claude.ai connector) |
| Hooks in the repo settings | Not in project threads |

To use it in the cloud, copy `skills/dev-recipe-manager/` into the project repo as `.claude/skills/dev-recipe-manager/` and commit it, or upload the skill folder as a ZIP in claude.ai. A plugin enabled on your claude.ai account also reaches cloud sessions; whether its confirmation prompt appears there is not tested. The tools it recommends need the same treatment; tell it you also work in the cloud and it picks an install route that works in both ("PC and cloud" in [`sources.md`](skills/dev-recipe-manager/catalog/sources.md)).

Cloud environments ship with Node 22 and allow npm and GitHub by default. A tool that needs another host can fail with "Host not allowed" until you add the domain in the environment settings.

Not verified: how a repo that only lists `enabledPlugins` behaves in the cloud.

</details>

## Before you install

Skills you already have can compete with this one. Check these first.

- **Keep one design generator.** Anything that answers "build a new UI" can fire instead of Hallmark. The Anthropic `frontend-design` plugin is the usual culprit: its description matches almost every UI request. Turn it off, along with any other design skill, while you use Hallmark. Or name the tool in your prompt: "Use Hallmark to…".
- **Don't stack TDD and debugging skills.** Superpowers and mattpocock/skills each ship a test-first skill and a debugging skill. Pick one set, or the agent may follow either one.
- **Keep grill-me if you can.** It is not required, but it is recommended. Dev Recipe Manager asks its brief questions through the `grilling` skill from mattpocock/skills, which proposes a recommended answer for each question. Without it, this skill asks the same questions itself in one message, with simpler wording.
- **Emil's skills add research, variants and motion, not a second generator.** Installing the whole set adds 23 skills to your context; `emil-design-eng` can answer polish requests on its own, so name the Emil skill in your prompt.
- **Watch for hooks.** Some tools add hooks that run on every turn. Taste Skill has a Stop hook, and Hallmark can add an edit hook. Dev Recipe Manager shows each hook before installing and asks for a separate yes.
- **Keep the enabled set small.** Every enabled skill puts its name and description into context at the start of each session. Turn off what you rarely use.
- **Use a coding agent.** In a plain chat window, install commands and the size-check script may not run. Claude Code, the Code tab of the Claude app, and Codex are the supported places.

## Make it yours

Copy `user-preferences.example.md` to `.dev-recipe-manager/preferences.md` at your project root and commit it. There you can exclude tools, change the design order, turn off the PRD and ROADMAP step, and set the size thresholds for the project check. A file in the project survives plugin updates and reaches cloud sessions; a `user-preferences.md` next to `SKILL.md` still works for a copied skill folder, but only when the project has no file of its own.

## Status

Version 0.16.0. The gate hook has unit tests (`tests/hooks/`) and was checked in Claude Code 2.1.358 and Codex 0.172.0, installed as a plugin, against a stand-in model server (edits and shell writes refused, and how it opens). Clicking the prompt on screen and cloud behaviour are not tested. The recommendation step is tested with sample requests sent to a real agent (`tests/routing/`): twelve were run that way; `landing-effects` (0.8.0) the four added in 0.8.1, which cover every remaining recipe, and the three added in 0.12.0 have so far been checked only by an agent following the skill by hand. A free static check (`node tests/static/check.mjs`) runs on every push to `main` and every pull request: matching versions, every recipe indexed and covered by a case, recipe sections, file paths in the skill's Markdown, the size-check script, and source dates older than 90 days (a warning). The last full end-to-end run in Claude Code was on 0.2.0: a new-app request went through grill-me, the recipe, the skill set, then PRD and ROADMAP, with nothing installed. The Codex, Muse and Claude Duet paths follow those tools' documentation or a partial check and have not been run end to end yet. See the [changelog](CHANGELOG.md).

## Disclaimer

This project is not affiliated with or endorsed by the authors of the tools it lists. Tool names belong to their owners. Install commands were copied from each project's own documentation on the date shown in `sources.md`. Check the source before installing.

## License

[MIT](LICENSE). It covers the files in this repository, not the tools it recommends. `references/fluent-korean.md` is © 2026 snflkd, also [MIT](skills/dev-recipe-manager/references/fluent-korean.LICENSE).
