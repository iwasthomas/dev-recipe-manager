# Host compatibility

The skill body is portable Markdown. Loading, tools, hooks and background work differ per host. Report the highest level verified for the current host and nothing more.

## Levels
- **L1** content readable · **L2** host discovers SKILL.md · **L3** host can call MCP/tools · **L4** file/system/browser actions · **L5** background or scheduled runs.

## Matrix (checked 2026-12-18)

| Host | Install this skill at | Invoke | Hooks | Verified | Notes |
|---|---|---|---|---|---|
| Claude Code | Project `.claude/skills/dev-recipe-manager/` · personal `~/.claude/skills/dev-recipe-manager/` | Explicit only: `/dev-recipe-manager` (`disable-model-invocation: true`; checked on 2.1.352 as a plugin, 2026-12-23) | Yes (settings files) | L2–L4 (paths consistent across Hallmark and Impeccable docs) | Plugins: `claude plugin install … --scope project` (default scope is user) |
| Claude Code in the cloud (claude.ai/code, project threads) | Repository `.claude/skills/dev-recipe-manager/`, committed · or the claude.ai account | `/dev-recipe-manager` if the host lists it. Otherwise the user names it and the agent reads its `SKILL.md` by path | Not in project threads | L2–L4 (docs read 2026-12-25; read by path and followed in a project thread) | No PC skills or plugins. Tool sources: "PC and cloud" in `../catalog/sources.md`. The user may be on a phone: run the steps for them instead of asking them to type commands |
| Codex | Project `.agents/skills/dev-recipe-manager/` · personal `~/.agents/skills/dev-recipe-manager/` | Explicit only: `$dev-recipe-manager` (`allow_implicit_invocation: false` in `agents/openai.yaml`) | Yes; project hooks need `/hooks` approval | L2–L4 (same sources) | Plugins via `codex plugin marketplace add` |
| Muse | `~/workspace/custom-skills/dev-recipe-manager/` (user scope only) | Call it by name. Blocking automatic use is not verified (U); the description asks for it | **No** | L2 (Impeccable, Superpowers docs) | Reads only `name`/`description` from frontmatter, so the description carries the approval rule. Operating notes go in `~/AGENTS.md` |
| Claude Duet | Remove the `disable-model-invocation` line from a copy (claude.ai rejects it, per the Claude Code docs; upload not tried), then upload the folder as a ZIP to your claude.ai account (the same skills list Claude chat uses) | Call it by name. Blocking automatic use is not verified (U); the description asks for it | **No** | L3 for the host: skills on the account (for example `mattpocock-skills:grilling`) appear in a Duet session and its tools run. This skill itself has not been uploaded and run there yet (U) | No `/plugin` or CLI install. A missing tool is enabled or uploaded by the user in claude.ai settings; plugins in Anthropic's directory can be offered as an install card that the user presses |
| ChatGPT Work / Skills | Not verified | — | — | L1 | Do not assume filesystem or CLI access |
| Dots | Not verified | — | — | L1 | No official docs found. Use the manual fallback |

## Manual fallback (any host without verified skill loading)

1. Paste the body of `SKILL.md` into the host's custom instructions or project instructions.
2. Paste `references/recipe-index.md` and the one recipe needed for the task.
3. Install nothing from this package's catalog on that host until its own docs confirm how.

## Running the size check automatically

`scripts/project-check.mjs` is read-only and needs Node.

| Host | How it runs | Notes |
|---|---|---|
| Any host with Node | Step 0 of the workflow runs it whenever this skill is used on an existing project | Default; nothing to install |
| Claude Code | Optional **project** SessionStart hook in `.claude/settings.json` (example below) | Hook = approval gate. Never the global `~/.claude/settings.json` |
| Codex | Hooks exist and project hooks need `/hooks` approval; the exact config format was not verified (U) | Check Codex docs before writing one |
| Muse | No hooks | Runs only through step 0 |
| Claude Duet | No hooks; runs through step 0 | Node 22 was present in a Duet task's cloud workspace and the script ran there once (2026-12-18). Not checked in Duet's main chat (U) |

Claude Code example, shown to the user for approval before it is written (path assumes this skill is installed at project scope):

```json
{
  "hooks": {
    "SessionStart": [
      { "hooks": [ { "type": "command", "command": "node .claude/skills/dev-recipe-manager/scripts/project-check.mjs ." } ] }
    ]
  }
}
```

The output lands in the session context, so the agent sees the recommendation without being asked. Remove the block to turn it off.

## Tool support differs too

A recipe's default tool may not exist on the current host (for example hooks on Muse, Claude Code plugins on Codex). Then use the step's "use instead when…" entry or the step's prompt without the tool, and say which.

On Claude Duet (and claude.ai chat) there is no install command, so the install step recommends instead of installing: name the tool, say whether it is already on the account, and tell the user to enable or upload it in claude.ai settings. For a plugin in Anthropic's directory, Duet can show an install card; the user presses it. Skip hook steps there.
