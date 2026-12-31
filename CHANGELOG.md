# Changelog

## Unreleased

## 0.16.0 — 2026-12-31

### Changed
- A clear change to something that exists (the user said what to change and what should come of it) is made without questions, summary or yes, like a typo or a located bug.
- The hook's new `pass` command opens the gate for that work without a confirmation prompt. The hook cannot judge whether a change is clear, so this relies on the agent; other work still uses `open` and its prompt.
- The recipe and skills are announced only when first chosen or changed; in a project that is on they are recorded in `.dev-recipe-manager/recipe`.

## 0.15.0 — 2026-12-31

### Changed
- Off by default. The hooks act only in a folder (and below) that holds `.dev-recipe-manager/gate-on`; before, installing it for all projects also blocked edits in folders that never used it. Projects set up with 0.14.0 or earlier have to be turned on once.
- The skill starts by itself only in a project that is on. Calling it elsewhere asks once, with the approval, whether to keep using it there.
- In a project that is on, changing `gate-on` or `gate-off` asks the user first (Codex refuses).

## 0.14.0 — 2026-12-30

### Changed
- `ui-redesign` first asks whether the user chose the current design, then whether to keep the look, change the mood or redo it. When the user did not choose it and a redesign tool is left out, the request says why.
- A whole new look for existing screens uses the same order as new UI: Hallmark drafts only, and if rejected, Hallmark is removed and Taste Skill builds anew.
- The compact Taste Skill package (about 2 MB, no hook) is the default; the full one only when asked.

## 0.13.2 — 2026-12-30

### Fixed
- The approval request now has to show the recipe, why it was chosen (answer → decision), assumptions apart from the answers, each skill with its reason and what is left out. A 0.13.1 request showed only the changes and the skills.

## 0.13.1 — 2026-12-29

### Fixed
From trial runs of 0.13.0 as an installed plugin:
- Questions continue after the first answer until no decision is open.
- "Skip the questions" no longer skips showing the skill set and waiting for the yes.
- A tool that loads only in a new session stops the work there, instead of building first and checking later.
- Hooks failed on Codex (it does not take `args`). The command now runs the same way on both.
- Questions are asked also in a read-only or non-interactive session.
- An answer to a question is not approval: the summary comes next, and only a reply to it starts the work.
- Installs use a full commit SHA, and a failed install or check is asked about instead of switching to `@latest`.
- A new feature no longer matches `bugfix-small`.

### Added
- The gate works on Codex: `apply_patch` and shell writes are refused, and the user opens it by answering "승인" or "approve".
- The gate also refuses common shell writes (redirects, `tee`, `sed -i`, `cp`/`mv`, package installs) until it is open.

## 0.13.0 — 2026-12-29

### Changed
- **The skill starts by itself** for development and design requests; `disable-model-invocation` is gone (`allow_implicit_invocation: true` for Codex).
- **Questions first, with no cap.** Each new feature or design task is grilled until there is a shared understanding, then recipe and skills are chosen. Only typos and bugs with a known location skip it.
- **One yes before anything is made**, then every missing skill is installed and read before the first PRD or line of code. A skill that is missing stops the work instead of being skipped quietly.

- The block in `CLAUDE.md`/`AGENTS.md` is offered as optional; installing is enough.

### Added
- **Hooks in the Claude Code plugin** (`skills/hooks/`). At session start the order above is put in context. Editing a file in the project is refused until the user answers a confirmation prompt for the session's first edit. Needs Node. Off with `DEV_RECIPE_MANAGER_GATE=off` or a `.dev-recipe-manager/gate-off` file.

## 0.12.1 — 2026-12-29

### Changed
- `SKILL.md` step 8: after each phase the agent reports whether each acceptance criterion of that phase passes and what shows it, instead of a general "verify them".
- `mini-app` asks four questions, not five, so the list fits the limit in `SKILL.md` step 1. "Are the files large or many?" is no longer asked: the work-tool track always tries a large file in step 1a.

## 0.12.0 — 2026-12-29

### Changed
- **Recipes are picked by two things: what is made and how it is used.** What is made (document, website, app, widget, existing code, agent) picks the tools; how it is used (once, by me, by others too) sets the weight. Work used once gets at most two questions and no PRD or ROADMAP; other work at most four questions.
- **Each recipe has its own fork questions** (`## Questions`), only ones whose answers lead to a different tool or step. What was not asked is shown as an assumption, and the final recommendation names one tool per job with the reason, never "A, or B if…".
- **`mini-app` has a work-tool track** for apps with several features or that change the user's own files: features in phases, unknowns tried before design (`feasibility-check`), originals kept, each feature tried with real files.

### Added
- **Style reference documents.** When the user names a site whose look they want and gives no screen capture, one document from [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) (MIT) can be recommended. The design generator still does the design; the document never replaces the project's `DESIGN.md`. New role `style-reference` and § Style reference selection in `tool-catalog.md`, one line in `website`, `landing-page`, `ui-redesign`, `document-artifact` and `mini-app`, and a ready prompt that sorts the document into borrow, change and leave.
- Routing cases `invitation-named-site` (the document is recommended), `pdf-editor-artifact` (no site named, so it is not) and `work-tool-files` (the work-tool track).

## 0.11.0 — 2026-12-28

### Added
- **Korean writing guide, on by default for users who work in Korean.** `references/fluent-korean.md` is the coding version of [fluent-korean](https://github.com/snflkd/fluent-korean) (MIT, licence included), unchanged under a short header. Like the UX principles it installs nothing: setup leaves one line in the project block.
- To save tokens the guide is read only when Korean prose of several paragraphs is written, once per session. Chat replies follow the short rule in the block, and screen copy follows `consumer-ux-principles.md` §1.3.
- Role `korean-writing` in `tool-catalog.md` and `recipe-index.md`; it does not count toward the add-on limit.

## 0.10.0 — 2026-12-28

### Changed
- **Each project folder gets its own recipe, not only its own design skill.** With several projects in one repository, every folder has its own brief, recipe, add-ons and PRD. All skills of that recipe are installed in the folder, also when another folder uses the same skill; only skills for the repository itself stay at the root, plus a skill that every folder's recipe has when the user prefers one copy. 0.9.0 split only the design skill and kept Emil's skills at the root, where they applied to folders whose recipe left them out.
- `RECIPE-OUTPUT.md`: an overview table (folder, recipe, skills, installs), then one full output per folder. Before, several projects shared one output.
- `PROJECT-BLOCK.md`: separate blocks for one project, for the root of a repository with several projects (folder and recipe table), and for each folder (recipe name, its skills and paths). The one-project block names its recipe too.
- `sources.md` § Several projects in one repository: where skills, libraries and MCP servers go, and how two folders' skills with the same name are called.

### Added
- Folders set up with an older version, whose rules name no recipe, are offered one without losing what the user picked.

## 0.9.0 — 2026-12-28

### Changed
- **Each project folder gets its own design skill.** With several projects in one repository, a design skill is installed in the folder it was chosen for (`<folder>/.claude/skills/`), and only skills that several projects share stay at the root. 0.8.1 told the agent to install everything at the root, where two design skills compete in every folder.
- `sources.md` § Several projects in one repository: where each kind of skill goes, and when a subfolder's skill is listed (started in the folder, started above it, project threads), with what was run and what was not checked.
- `PROJECT-BLOCK.md`: a short folder block for `<folder>/CLAUDE.md` that names the skill and its path, so it also works where a subfolder's skills are not listed. The root table has a column for each folder's design skill.

### Added
- Taste Skill's compact package (about 2 MB, no hook) as an option next to the full kit (about 122 MB).

## 0.8.1 — 2026-12-27

### Fixed
- **Preferences survive plugin updates and reach cloud sessions.** The skill and `scripts/project-check.mjs` read `.dev-recipe-manager/preferences.md` at the project root first. Before, they read only `user-preferences.md` next to `SKILL.md`, which is inside a plugin's folder: that path changes with every version (as `templates/PROJECT-BLOCK.md` already said) and cloud sessions do not have it. The old file is still read when the project has none. `project-check.mjs` prints which file it used.

### Added
- `tests/static/check.mjs`: a static check with no agent call and no cost. It fails on mismatched versions (plugin files, `SKILL.md`, README badges, a missing CHANGELOG entry), a recipe missing from `recipe-index.md` or from the routing cases, a recipe without the `_FORMAT.md` sections, a backticked path in the skill's Markdown that does not exist (`./`, `../`, or one that starts with a skill folder such as `references/`), or `project-check.mjs` failing; it warns about `sources.md` rows checked more than 90 days ago.
- `.github/workflows/check.yml` runs it on every push to `main` and every pull request.
- `recipe-index.md` and `phone-widget.md` say that `consumer-ux-rules` skips phone widgets, as `tool-catalog.md` already did. Before, only the catalog said so, and an agent that read only the index could add it.
- Routing cases for the four recipes no case covered: `mail-agent` (ai-agent), `print-invitation` (document-artifact), `legacy-feature` (legacy-project), `schedule-widget` (phone-widget). Checked by an agent following the skill by hand, not yet with `run.mjs`.
- From this release on, each version is tagged (`v0.8.1` first), so an install can be pinned to a tag.

## 0.8.0 — 2026-12-27

### Added
- **Component sources without an account.** shadcn MCP with the `@magicui` (Magic UI) and `@react-bits` (React Bits) registries, and Magic UI MCP for projects without shadcn/ui. The four new rows in `sources.md` (shadcn MCP, the two registries, Magic UI MCP) were read from official docs and READMEs on 2026-12-27. Before, `component-source` had only 21st MCP, which needs a 21st.dev account.
- `tool-catalog.md` § Component source selection: which source fits which project, one component server per project, free registries only, React only, ready-made effect vs custom motion, the CLI route in project threads, and showing licence and files before a component is added. Routing case `landing-effects`.
- Sites looked at and not curated, with the reason: Refero MCP (paid plan), Supahero, Codrops, GDWEB, Uiverse, ThreeUI (no official MCP found).

### Changed
- 21st MCP row re-checked: `setup` writes to every agent on the computer (global), main tools are now `find`, `show`, `create`, `check`, `more`, hosted server URL added; 21st AI drafts need AI access (credits only on the paid Professional plan).
- `website.md` lists shadcn MCP for a missing animated component, and both website recipes gate each registry component.

## 0.7.1 — 2026-12-25

### Fixed
- Starting a new project in a repository that is already set up runs the full workflow for that project. The 0.7.0 wording could skip the recipe and the PRD.

## 0.7.0 — 2026-12-25

### Added
- **Set up once, applied every time.** New step 7 and `templates/PROJECT-BLOCK.md`: after approval, a short marked block goes into the project's `CLAUDE.md` or `AGENTS.md` with which skill to use for which work and where the UX principles are. Before, nothing was left behind, so a later "fix this button" used neither unless the skill was called again.
- Calling the skill in a project that is already set up changes only what was asked instead of starting over.
- `metadata.version` in `SKILL.md`, so a copied folder can be told apart from a newer one.
- Several projects in one repository: one combined skill set with a row per project. `project-check.mjs` reports each project separately.
- `consumer-ux-principles.md` §1.7, phone screen layout: main button at the bottom, thumb reach, no stacked buttons on the first screen, safe area, keyboard, tap area. Rules that no source states are tagged `일반 의견`.
- "PC and cloud" install route in `sources.md`, and a brief question about where the user works. Skills installed on a PC, and project-scope plugins, do not reach cloud sessions.
- Cloud row in the host table.

### Changed
- `templates/RECIPE-OUTPUT.md` is in Korean and starts with what the user has to do; the agent runs the steps.
- "I dislike the design", even about one screen, goes to `ui-redesign` instead of `direct`.
- `browser-check` falls back to whichever browser tool the host has.

### Fixed
- The ZIP upload steps tell you to remove `disable-model-invocation`, which claude.ai does not accept.
- `project-check.mjs` counted installed skills (`.claude`, `.agents`), backup folders and minified files as source, and missed the plain `playwright` package.

## 0.6.1 — 2026-12-24

### Added
- `templates/RECIPE-OUTPUT.md`: a "완료 기준" section that turns the recipe's "Done when" into project-specific conditions, each with a way to check it. Before, "Done when" stayed inside the recipe file and the user never saw it.

## 0.6.0 — 2026-12-23

### Added
- Unslop (`github.com/heydamir/unslop`, read 2026-12-23, CC BY 4.0, no hooks found) for improving one to a few existing web screens, where Impeccable's engine and hook are more than the job needs. Impeccable stays the default for many screens, native screens and widgets; a project uses one of the two. It is no longer in the example exclusions. Routing case `one-screen-look`.
- Step "References and variants" in `ui-redesign` and `mini-app`, with roles `product-research` (Emil `ui-research`) and `design-variants` (Emil `prototype`). Both skills were listed as optional, but no recipe said when to use them. The prompt also asks for techniques the user may not know by name and the reason each one was left out.
- The brief asks who uses the product and in what setting.
- The research prompt in that step also looks up design techniques in current use at that moment, with pros, cons and the sources checked, so the recipes keep no fixed list of styles to maintain.

## 0.5.0 — 2026-12-23

### Changed
- **The skill runs only when you call it** (`/dev-recipe-manager`, or `$dev-recipe-manager` in Codex), the same way grill-me works. The agent no longer starts it from a request such as "build me an app", and sessions where it is not called are not affected. Set with `disable-model-invocation: true` and `agents/openai.yaml`; whether Muse and Claude Duet honour this is not verified.
- Consumer UX principles apply to every UI screen and its copy, small edits included. The "consumer-facing only" and "skip for internal tools" conditions are gone: calling the skill is the decision.
- 해요체 and 24 to 40 px icons are the default (권장) for every project, not only 앱인토스. The project's own rules win. Toss's own icons and images stay 앱인토스 only.

### Added
- Reviewing a screen: read the source page, cite the rule behind each finding, and mark the rest "일반 의견".
- `direct` and `bugfix-small` point to the UX principles when the task touches a screen or its copy. Routing case `copy-tweak`.

## 0.4.1 — 2026-12-23

### Added
- `consumer-ux-principles.md` §1.6: the ten Toss product principles (flow and scope), paraphrased from the Toss article.

### Changed
- Consumer UX principles now guide the work, not only the final check: every prompt that plans, designs, builds or fixes screens points to them, the PRD uses §1.6 to cut scope, and the output template names them. Before, all seven UI cases in `tests/routing/` had them only in the last check; the test now looks for this.

## 0.4.0 — 2026-12-23

### Added
- Recipe `motion-polish`: motion-only work on an existing app (Emil `improve-animations` → approved fixes with `animate` → interrupt, back and reduced-motion check → consumer UX check). Such requests used to land in `ui-redesign`.
- `tests/routing/`: sends ten sample requests to a real agent (`claude -p`, no user settings, CLAUDE.md, plugins or MCP) and compares the recommended recipe and roles. `node tests/routing/run.mjs [--case id] [--model name] [--runs n]`.

### Fixed
- The add-on limit no longer counts `consumer-ux-rules` or anything the recipe already lists, and never drops `security-review`. In the SaaS test the limit had pushed out `ui-stress-test`.
- The installed-skill scan includes Emil's skills, under both the plugin name (`emil:animate`) and the `npx skills` name (`animate`); prompts say which name to use.
- `templates/RECIPE-OUTPUT.md`: the brief line asks whether the product ships in 앱인토스.

### Changed
- Install commands use project scope (`--scope project`), since Claude Code plugin installs default to user scope; the READMEs explain both.

## 0.3.0 — 2026-12-20

### Added
- `references/consumer-ux-principles.md`: consumer UX rules from the Apps in Toss UI/UX guide (read 2026-12-20, paraphrased). §1 (dark patterns, CTA, copy, graphics, resolution) applies to every consumer-facing UI; §2 (branding, nav/tab bar, 해요체, Toss graphic assets, SDK 2.x/3.x `brand` fields) only to 앱인토스 mini-apps. Rules are tagged 필수 (platform) or 권장 (general); §3 is a review checklist, §4 settles conflicts with motion work, §5 splits roles with the design tools. New role `consumer-ux-rules`, recipe-index triggers, a brief field, and a `Consumer UX check` step in `mini-app`, `saas`, `landing-page`, `website`, `ui-redesign`.
- Every Apps in Toss claim in `consumer-ux-principles.md` re-checked against the Markdown copy of the page (all matched). The page links no navigation-bar guide; `llms.txt` pointers recorded as `확인 필요`.
- Emil's skills re-verified against the repository (still commit `82d613b`, 23 skills) and the `skills` CLI: `--skill <name>` subset installs are supported by the CLI; `sources.md` says so.
- Emil Kowalski's skills (`github.com/emilkowalski/skills`, read 2026-12-20, MIT, no hooks or scripts found) in the curated list as a motion and polish layer, not a design generator. Curated subset: `animate`, `review-animations`, `improve-animations`, `break-ui`, `mobile-native`, `learn-taste` (optional: `ui-research`, `prototype`). New roles `motion-craft`, `ui-stress-test`, `mobile-feel`, `taste-memory`; recipe-index triggers; situational lines in `ui-redesign`, `website`, `landing-page`, `mini-app`, `saas`; step 4b (motion and edge cases) in `ui-redesign`; `learn-taste` added to the `DESIGN.md` collision note.
- Claude Duet in the host matrix (`adapters/host-compatibility.md`): install by uploading the skill ZIP to the claude.ai account, no `/plugin`, no hooks. Account skills were seen loading in a Duet session (L3 for the host); this skill itself is not yet run there (U).
- Size check on Duet: Node 22 present and `project-check.mjs` ran once in a Duet task's cloud workspace; Duet's main chat not checked.
- Install step on hosts with no install command (Duet, claude.ai chat): recommend, then point to claude.ai settings or a directory plugin's install card, instead of giving commands (`SKILL.md` step 6).
- README / README.ko: a Claude Duet install section; the cloud section no longer lists Duet as unverified.

## 0.2.0 — 2026-12-18
Based on the Claude review of 0.1.1 (`docs/reviews/CLAUDE_REVIEW_RESULT_v0.1.1.md`) and the user's corrections during the rewrite.

### Added
- `references/install-safety.md`: source, pin, read hooks/scripts/installers, project scope, secrets (P0-1).
- `catalog/sources.md`: canonical sources, documented install commands, needs, hooks, verification level and date (P0-2).
- `references/precedence.md`: one question engine (grilling), Superpowers for planning/TDD/debugging, one design generator per project (P0-3, P1-2).
- Workflow: quick triage → grilling fills a recipe brief → route by deliverable → skill set (스킬 모음) → approval → install → run.
- Recipes `direct`, `bugfix-small`, `debug-incident`; step 0 routing that allows zero tools (P1-6, P2).
- Recipe `phone-widget` (home-screen widget, iOS/Android) built only from curated tools; device testing is a manual checklist because the list has no device tool.
- A 스킬 모음 box (기본 / 상황별 / 안 씀) at the top of every recipe, and a group per recipe.
- `scripts/project-check.mjs`: read-only size check; new projects start without Serena and Understand Anything, the check recommends them later. Optional project-scoped Claude Code hook documented, not installed.
- Design skill selection rules from each skill's SKILL.md: Hallmark (new sites, SaaS screens), Taste Skill (material-led pages), Impeccable (existing UI, native screens), Frontend Design (no Node), UI/UX Pro Max optional reference.
- Serena install commands verified from its official docs; 21st MCP, Hairline and Frontend Design raised to level R from their official READMEs/SKILL.md.
- `references/prd-roadmap-mvp.md`: new work runs PRD → short ROADMAP (MVP / v1 / Later) → one approval → MVP only. User preference `workflow:` turns it off.
- Index rules: "site or app" starts as a mobile-first web app; login decides `mini-app` vs `saas`; outside APIs add docs lookup and key/cost approvals; location data triggers security review; in-product AI borrows failure tests and a cost cap.
- `docs/examples/date-course-outfit.md` (repository root): walk-through for a request no recipe names.
- PRD sections: Decisions, Accepted risks, Open questions. ROADMAP template shortened to MVP / v1 / Later with acceptance criteria per phase.
- `user-preferences.example.md`: exclusions (Unslop), defaults, size thresholds (P1-7).

### Changed
- Recommendations are limited to the curated list; anything else is reported as "정리된 목록에 없음".
- UI/UX Pro Max is no longer a default anywhere; it needs Python 3 and is a reference, not a builder.
- Design tools reclassified: Hallmark and Taste Skill generate and overlap, so only one per project (P1-3, P1-4).
- `DESIGN.md` never overwritten; the owning tool's format wins (P1-5).
- Host matrix: Claude Code, Codex and Muse verified; Dots and ChatGPT unverified with a manual fallback (P1-8).
- Grill-me documented as user-invoked (`/grill-me`); the agent invokes `grilling` (P1-1).

### Removed
- Recipes `mobile-app`, `pwa`, `desktop-program`, `game` and their tools (Expo Skills, Mobile MCP, Supabase MCP, MCP Server Tauri, Claude Code Game Studios, Godot AI, MCP for Blender). They were copied from a third-party catalog and are not in the curated list. Such requests now get the nearest recipe and a plain note about what the list cannot cover.
- Alternatives outside the list (`diagnosing-bugs`, `grill-with-docs`, a Korean copy role).
- Superpowers `brainstorming` as a default step (it duplicated grilling's questions).

### Moved out of the skill
- `catalog/learning-inventory.md` → `docs/learning-inventory.md`
- `reviews/` → `docs/reviews/`
