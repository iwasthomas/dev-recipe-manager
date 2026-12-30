# Sources and install commands

The only place this package states sources and install commands. Re-check anything older than 90 days before installing.

**Verification levels**
- **R**: repository cloned and its README/SKILL.md read on the date shown.
- **W**: seen in web search results only; confirm on the official page before installing.
- **U**: unverified. Do not present a command; find the official source first.

Run `../references/install-safety.md` before any command below. Commands are shown in **project scope** where the tool supports it; global variants need a separate yes. Claude Code plugin installs default to **user (global) scope**, so the commands below pass `--scope project` (flag taken from `claude plugin --help`, not from each tool's README). Run them in a terminal inside the project folder.

## PC and cloud

Cloud sessions (claude.ai/code, project threads) start from the repository. They do not see skills or plugins installed on a PC, and marketplaces declared in the repository are not added there (`code.claude.com/docs/en/cloud-environments`, `/plugins/loading`, read 2026-12-25). Two routes work in both places; use one per tool, or two copies compete:

1. **Files in the repository.** From the project's folder (the repository root when the repository holds one project): `npx skills@latest add <owner/repo#commit> --skill <name> -a claude-code --copy -y`, where `commit` is the full 40-character SHA (a shortened one fails to install; the short ones in the tables below only say what was read). It writes `.claude/skills/<name>/` and `skills-lock.json`; commit both after approval. Run with CLI 1.12.2 at a root on 2026-12-25 and in a subfolder on 2026-12-28 (both files land in the folder it runs from). The CLI sends anonymous usage data; `DISABLE_TELEMETRY=1` stops it.
2. **The claude.ai account.** The user enables or uploads the skill or plugin in claude.ai settings. An uploaded skill may only have `name`, `description`, `license`, `compatibility`, `metadata` and `allowed-tools` in its frontmatter (Claude Code skills docs); remove other keys from the uploaded copy.

| Tool | Route 1 |
|---|---|
| Hallmark, Unslop, Emil's skills, `grilling` + `grill-me`, Frontend Design | Works. Sources as below; `anthropics/skills` for Frontend Design |
| Taste Skill | The full package works, but adds about 122 MB and a Stop hook; ask before committing that much. Default (`tool-catalog.md` § Design skill selection rule 5): the author's compact package, `design-taste-frontend-2.6.0.zip` on the repository's v2.6.0 release page (about 2 MB, no hook; check it against `SHA256SUMS.txt`, then copy its `design-taste-frontend/` folder into `.claude/skills/`). It leaves out the full kit's templates, asset library and finish gate (read 2026-12-28) |
| Impeccable | Not with this CLI (its paths break). Use `npx impeccable install --providers=claude --scope=project` (from its README, not run) |
| Superpowers | The skills copy, the SessionStart hook does not. Prefer route 2 |
| MCP servers | `claude mcp add --scope project` writes `.mcp.json`, which works in one-repository cloud sessions. Project threads do not read it: use a claude.ai connector |

### Several projects in one repository

Each folder has its own recipe, so each folder holds that recipe's skills. A skill at the root is offered in every folder, whatever that folder's recipe left out.

| What | Where |
|---|---|
| Every skill in a folder's recipe that installs as files: the design skill, Emil's skills, other add-ons | `<folder>/.claude/skills/<name>/`, with the folder's own `skills-lock.json` |
| The same skill in two folders' recipes | A copy in each folder. Update them together, or say which version each one has |
| A skill that is in every folder's recipe | One copy at the root is fine when the user prefers one place to update; ask. Each folder block still lists it. When a new folder's recipe leaves it out, offer to move it into the folders that use it |
| Skills for the repository itself: this skill, `grilling` (it fills the brief before there is a recipe), a review or release skill the user made | `.claude/skills/<name>/` at the root |
| A library or test tool (Playwright, Astryx, Hairline) | The folder's own `package.json` |
| MCP servers, plugins and account skills (Superpowers, route 2) | Per session, not per folder: set them up once for the repository or the account, and name them in the "폴더 밖의 도구" line of the folder blocks whose recipe uses them |

**Moving a skill from the root into folders.** It is a move, not a download, so list it as "루트에서 옮김" and ask once for the whole move. Copy the skill's folder unchanged into each folder whose recipe has it, copy its entry from the root `skills-lock.json` into each folder's, compare the copies with the original, then remove the root copy and its entry. Update the rules that point to the old path in the same change.

When a subfolder's skill is listed:

| Session | Listed |
|---|---|
| Claude Code started in that folder | At start, together with the root's skills; other folders' skills are not |
| Claude Code started above it | After the first file in that folder is read or edited (`code.claude.com/docs/en/skills`; run on 2.1.358, 2026-12-28) |
| Project thread | Not listed even after a file there was read, in one check on 2026-12-28 with a skill added during the session; a skill committed before the thread started was not checked |

Two folders with a skill of the same name: after a file in each was read, both were listed as `<folder>:<name>`, and the plain name then failed (run on 2.1.358, 2026-12-28). Call the one with the prefix of the folder being worked on.

For a folder's own skill use route 1 (files in the repository), not a plugin: a plugin installed with `--scope project` in a subfolder is off in a session started at the root, and it leaves no `SKILL.md` in the folder.

Always write the skill's path in that folder's `CLAUDE.md` (`../templates/PROJECT-BLOCK.md` § Folder block). That file loads when the agent reads a file in the folder, in project threads too, and the agent then reads the `SKILL.md` directly. A skill read this way does not register its own hooks: run its check script by hand.

Hooks in repository settings do not run in project threads. Updates are manual: `npx skills@latest check`, then `update -p`.

## Workflow skills

| Tool | Canonical source | Install (as documented) | Needs | Hooks / side effects | Lvl · date |
|---|---|---|---|---|---|
| Superpowers | `github.com/obra/superpowers` | Claude Code: `claude plugin install superpowers@claude-plugins-official --scope project` · Codex: Plugins → official marketplace · Muse: `muse plugins install ./superpowers` then `muse plugins approve superpowers` | — | SessionStart hook injects `using-superpowers` in hook-based hosts (always-on) | R · 2026-12-18 |
| mattpocock skills (use `grill-me` / `grilling` only) | `github.com/mattpocock/skills` | Claude Code: `claude plugin install mattpocock-skills@claude-plugins-official --scope project` · Codex: `codex plugin marketplace add mattpocock/skills` then `codex plugin add mattpocock-skills@mattpocock` · Others: `npx skills@latest add mattpocock/skills -a <agent>` | — | `grill-me` is user-invoked only (`disable-model-invocation: true`); it calls `grilling` | R · 2026-12-18 |

Other repositories also publish skills named `grill-me`. Use the one above unless the user picks another.

## Design skills and libraries

| Tool | Canonical source | Install (as documented) | Needs | Hooks / side effects | Lvl · date |
|---|---|---|---|---|---|
| Hallmark | `github.com/Nutlope/hallmark` (Together AI) | `npx skills add nutlope/hallmark` (add `-g` for global) · One host: `--agent claude-code` / `codex` · Claude plugin: `claude plugin marketplace add nutlope/hallmark --scope project` then `claude plugin install hallmark@hallmark --scope project` | Node 18+; browser checks need `puppeteer-core` + Chrome | Optional `install-hook.mjs` adds an edit-time check | R · 2026-12-18 |
| UI/UX Pro Max | `github.com/nextlevelbuilder/ui-ux-pro-max-skill` | Claude plugin: `claude plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill --scope project` then `claude plugin install ui-ux-pro-max@ui-ux-pro-max-skill --scope project` · CLI: `npm install -g ui-ux-pro-max-cli` then `uipro init --ai claude` (or `codex`, …) | **Python 3** | `--persist` writes `design-system/` | R · 2026-12-18 |
| Impeccable | `github.com/pbakaus/impeccable` | `npx impeccable install` (asks project vs global and offers the hook) · Claude plugin: `claude plugin marketplace add pbakaus/impeccable --scope project` · Muse: copy `workspace/custom-skills/impeccable` to `~/workspace/custom-skills/` | Node for `npx`; engine binary downloads to `~/.impeccable/bin/` | Optional after-edit hook (Codex: approve in `/hooks`); writes `PRODUCT.md`, `DESIGN.md`, `.impeccable/` | R · 2026-12-18 |
| Unslop | `github.com/heydamir/unslop` (CC BY 4.0) | Claude plugin: `claude plugin marketplace add heydamir/unslop --scope project` then `claude plugin install unslop@heydamir --scope project` · Codex: `$skill-installer install https://github.com/heydamir/unslop/tree/main/skills/unslop` | — ; `snapshot.mjs` needs Playwright, `story.mjs` also needs ffmpeg | No hooks found. Scripts run only to save a live page or make the story video; image generation may cost money and asks first | R · 2026-12-23 (commit 7b01aa9) |
| Emil Kowalski's skills | `github.com/emilkowalski/skills` (MIT; site `aiforui.dev/skills`) | `npx skills@latest add emilkowalski/skills` (all 23 skills; subset with `--skill`, see below) · Claude Code plugin: `claude plugin marketplace add emilkowalski/skills --scope project` then `claude plugin install emil@emilkowalski --scope project` (skills are called `/emil:animate`, …) | Node for `npx`; `fix-layout-shift` (not curated) installs `playwright-core` and needs ffmpeg | No hooks or scripts found. `improve-animations` writes `plans/`; `learn-taste` writes `DESIGN.md`; `break-ui`/`prototype` add temporary UI | R · 2026-12-20 (commit 82d613b) |
| Taste Skill | `github.com/Leonxlnx/taste-skill` | `npx skills add Leonxlnx/taste-skill --skill design-taste-frontend` · Claude plugin: `claude plugin marketplace add Leonxlnx/taste-skill --scope project` then `claude plugin install taste-skill@taste-skill --scope project` · Codex: `codex plugin marketplace add Leonxlnx/taste-skill` then `codex plugin add taste-skill@taste-skill` | Node | **Stop hook** runs `scripts/gate.mjs` in the full kit | R · 2026-12-18 |
| Frontend Design | `github.com/anthropics/skills` → `skills/frontend-design` (same file in `anthropics/claude-plugins-official`) | Listed as plugin `frontend-design` in the official Claude Code marketplace; exact install command not verified (U) | — | Guidance only; no scripts or hooks | R (SKILL.md) · 2026-12-18 |
| Astryx | `github.com/meta/astryx` | Project deps `@astryxdesign/core` + `@astryxdesign/cli` (same pinned version) | Node | Ships its own skill; `astryx init` can write agent docs | R · 2026-12-18 (install steps: U) |
| Hairline | `github.com/lucasmarkes/hairline` | Project dependency: `npm i @lucasmarkes/hairline` · shadcn: `npx shadcn@latest add https://hairline.lucasmarkes.com/r/hairline.json` | Node; React 18+ only for the React entry | 33 pointer-reactive line figures; no dependencies. A separate agent skill was not verified | R (README) · 2026-12-18 |
| 21st MCP (formerly Magic MCP) | `21st.dev/mcp` · `github.com/21st-dev/magic-mcp` | `npx @21st-dev/cli@latest init --client claude` prints the Claude Code config to add · `npx -y @21st-dev/cli@latest setup` adds the plugin, the MCP servers and the `21st` CLI to every agent on this computer (global: separate yes) · Claude Code plugin: `claude plugin install 21st --marketplace 21st-dev/magic-mcp --scope project` (per CLI help, a marketplace added this way is recorded in user settings) · Hosted server: `https://21st.dev/api/mcp` | **21st.dev account**: OAuth sign-in on first use, no key to paste (or an API key sent as `x-api-key`; old Magic keys were reset) | Main tools `find`, `show`, `create`, `check`, `more`; old names (`search`, `get_component`, `generate`) still answer. `find` works without AI access; 21st AI drafts need AI access (AI credits are listed only on the paid Professional plan). The docs also list `taste_*` and `canvas_publish` tools | R (README, `21st.dev/mcp.md`) · 2026-12-27 |
| shadcn MCP | `ui.shadcn.com/docs/mcp` (`github.com/shadcn-ui/ui`) | Claude Code, in the project folder: `npx shadcn@latest mcp init --client claude` · or `.mcp.json`: `{"mcpServers":{"shadcn":{"command":"npx","args":["shadcn@latest","mcp"]}}}` · then restart and check `/mcp` shows Connected · Codex: add `[mcp_servers.shadcn]` to `~/.codex/config.toml` by hand (global) | A React project with a valid `components.json` (most registry items also use Tailwind); Node | Browses, searches and installs from the registries the project uses. Registries listed in the shadcn directory are built into the CLI with no configuration (`ui.shadcn.com/docs/directory`); others go under `registries` in `components.json`. No claude.ai connector exists, so project threads use the CLI (`npx shadcn@latest add …`) instead | R (docs) · 2026-12-27 |
| Magic UI registry (`@magicui`) | `magicui.design` · listed in `shadcn-ui/ui` `apps/v4/registry/directory.json` | Through shadcn MCP, or `npx shadcn@latest add @magicui/<name>`. Magic UI's docs also add `"@magicui": "https://magicui.design/r/{name}.json"` under `registries` in `components.json` (optional, since the directory already lists it) | shadcn setup | MIT. `@magicui-pro` is a separate paid registry | R (docs, directory file) · 2026-12-27 |
| React Bits registry (`@react-bits`) | `github.com/DavidHDev/react-bits` · `reactbits.dev` · listed in the shadcn directory | Through shadcn MCP, or `npx shadcn@latest add @react-bits/<Component>-<JS\|TS>-<CSS\|TW>` (example `@react-bits/SplitText-TS-TW`); registry URL `https://reactbits.dev/r/{name}.json` | shadcn setup | No MCP of its own; its README says it "works with the shadcn MCP server". Licence MIT + Commons Clause. React Bits Pro (`@reactbits-pro`, `@reactbits-starter`, `npx react-bits-pro init`) is paid and needs a licence key | R (README, `reactbits.dev/llms.txt`) · 2026-12-27 |
| Magic UI MCP | `github.com/magicuidesign/mcp` (npm `@magicuidesign/mcp`, MIT) | Project `.mcp.json`: `{"mcpServers":{"magicuidesign-mcp":{"command":"npx","args":["-y","@magicuidesign/mcp@latest"]}}}` · Installer: `npx @magicuidesign/cli@latest install claude` (which file it writes was not checked: treat it as global, separate yes) | Node 22+ (v3; npm latest 3.0.0, 2026-12-23) | Two lookup tools: `listRegistryItems`, `getRegistryItem` (source, install command, examples); neither installs anything | R (README, docs) · 2026-12-27 |

Emil's repository has 23 skills; the catalog curates 6 (plus 2 optional). The `skills` CLI (v1.11.0, run 2026-12-20) lists them with `npx skills@latest add emilkowalski/skills --list` and prints "Use --skill <name> to install specific skills", so a subset is `npx skills@latest add emilkowalski/skills --skill animate --skill review-animations …`. Emil's own README does not mention the flag; the support comes from the CLI. Subset install was run on 2026-12-25 (CLI 1.12.2). The Claude Code plugin install always takes the whole set.

Several other repositories are also named `unslop` (for example `theclaymethod/unslop` and `mshumer/unslop`); some only edit prose. Use the one above unless the user picks another.

## Reference documents (not installable)

| Document | Source | Notes | Lvl · date |
|---|---|---|---|
| `references/consumer-ux-principles.md` | Apps in Toss UI/UX guide, `developers-apps-in-toss.toss.im/design/consumer-ux-guide` · Toss product principles, `toss.im/tossfeed/article/tossproductprinciples` (§1.6, read 2026-12-23) · §1.7 lists its own sources | Paraphrased, not copied; no install command exists. §2 is Apps in Toss only; each rule is tagged 필수 or 권장. SDK-specific rules (2.x vs 3.x) can change: re-read before use | R (page read in full, claims re-checked) · 2026-12-20 |
| `references/fluent-korean.md` | `github.com/snflkd/fluent-korean` (MIT) → `plugins/fluent-korean/output-styles/fluent-korean.md`, the coding version | Copied unchanged under a short header, with its licence in `references/fluent-korean.LICENSE`. About 6 KB. Loading it in every session or for every reply is what this package avoids | R (read in full) · 2026-12-28 (commit ce8683f) |
| awesome-design-md (one `DESIGN.md` per site) | `github.com/VoltAgent/awesome-design-md` (MIT) → `design-md/<site>/DESIGN.md` | Not bundled; get one file after approval: `curl -fsSL https://raw.githubusercontent.com/VoltAgent/awesome-design-md/990a5dcc995de6690a4af28ad65c2cad0b2eb475/design-md/<site>/DESIGN.md -o docs/style-reference/<site>.md`. Check the folder name in the repository first. Unofficial analysis of public pages; not made or endorsed by the brands, whose names, logos and typefaces stay theirs | R (README, folder list, Spotify document) · 2026-12-29 (commit 990a5dc) |

## Code understanding

| Tool | Canonical source | Install (as documented) | Needs | Hooks / side effects | Lvl · date |
|---|---|---|---|---|---|
| Serena | `github.com/oraios/serena` (docs: `docs/02-usage/`) | Not from MCP/plugin marketplaces (README warns they are outdated). Install: `uv tool install -p 3.13 serena-agent`, then `serena init` · Claude Code, this project only: `claude mcp add serena -- serena start-mcp-server --context claude-code --project "$(pwd)"` (the `--scope user` variant is global) · Codex: `serena setup codex`, which writes `~/.codex/config.toml` (global) | `uv`; language server per language (e.g. Java); JetBrains plugin is paid | Project config/memories under the project; Codex setup edits global config | R · 2026-12-18 |
| Understand Anything | `github.com/KnowifyLab/Understand-Anything` | Claude Code: `claude plugin marketplace add KnowifyLab/Understand-Anything --scope project` then `claude plugin install understand-anything --scope project` · Other hosts: `install.sh` / `install.ps1` from the repo (download and read; do not pipe) | Many tokens on the first run in large repos | Writes `.ua/`; `--auto-update` adds a post-commit hook | R · 2026-12-18 |

## Docs, browser, deployment

| Tool | Canonical source | Notes | Lvl |
|---|---|---|---|
| Context7 | U (commonly `upstash/context7`) | May require sign-in/API key depending on host | U |
| Playwright (test library) | U (`playwright.dev`) | Standard project devDependency | U |
| Playwright MCP | U | Agent-driven browser | U |
| Chrome DevTools MCP | `github.com/ChromeDevTools/chrome-devtools-mcp` (npm `chrome-devtools-mcp`) | MCP config: `npx -y chrome-devtools-mcp@latest --no-usage-statistics` · Claude Code plugin: `claude plugin marketplace add ChromeDevTools/chrome-devtools-mcp --scope project` then `claude plugin install chrome-devtools-mcp@chrome-devtools-plugins --scope project` · Codex: `codex plugin marketplace add ChromeDevTools/chrome-devtools-mcp` then `codex plugin add chrome-devtools-mcp@chrome-devtools-plugins`. Needs Node LTS, npm, Chrome stable. Tools include `lighthouse_audit` (a11y, SEO, best practices), performance traces, console, network, screenshots. **Privacy:** usage statistics to Google are on by default (pass `--no-usage-statistics`); performance tools may send trace URLs to the CrUX API (`--no-performance-crux`); the agent can read everything in that browser, so use a separate profile, not one signed in to personal accounts | R (README, tool reference) · 2026-12-18 |
| Deployment plugins | Provider's own docs | Choose only after the user names a provider | U |

## Hosts

| Host | Facts | Lvl |
|---|---|---|
| Muse (Meta's personal agent) | Skills in `~/workspace/custom-skills/<name>/` (user scope only); reads `name` and `description`; no lifecycle hooks or native subagents; reads `~/AGENTS.md`; plugins via `muse plugins install` / `approve` | R (Impeccable, Superpowers docs) · 2026-12-18 |
| Dots | No official documentation found | U |
