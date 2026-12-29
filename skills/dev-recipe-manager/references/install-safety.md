# Install safety checklist

Run this before asking the user to approve any install or connection. Show the result as a short summary block.

## 1. Source
- Use the canonical source in `../catalog/sources.md`. Popular skills have look-alike copies with identical descriptions; never install from a search result that is not the canonical owner.
- If the canonical source is not verified there, stop and tell the user what needs checking.

## 2. Pin
- Prefer a released version, a plugin version, or a commit SHA over "latest".
- A commit used to install is the full 40-character SHA (`git ls-remote <url>` or the commit page). Never pass a shortened one; if the full one cannot be found, say the install will not be pinned and get a yes for that.
- What was approved is what gets installed. When that version, source or scope fails, or a check after installing fails, stop and ask; never switch to `@latest`, another source or a wider scope on your own.
- Record what was installed and from where in the project (README or a setup note) so it can be removed.

## 3. Read before running
Read, do not execute, and summarise:
- **Hooks** the skill or installer adds (session start, after edits, on stop) and the command each runs.
- **Scripts** the skill tells the agent to run, and their runtime (Python, Node, binaries downloaded at first use).
- **Installers** piped from the network (`curl … | bash`, `iwr … | iex`): download to a file, read it, then ask. Never pipe directly.
- **Files it writes** into the project (for example `PRODUCT.md`, `DESIGN.md`, `.impeccable/`, `.ua/`, `design-system/`).
- **Network calls and accounts** (API keys, telemetry, hosted endpoints).

## 4. Scope
- Several projects in one repository: every skill of a folder's recipe goes in that folder (`../catalog/sources.md` § Several projects in one repository).
- Default to **project scope**. Global installs (`-g`, `~/.claude/skills`, `~/.agents/skills`, global npm) need a separate yes.
- For a Claude Code plugin, project scope writes a setting, not the skill's files. Cloud sessions need the files: see "PC and cloud" in `../catalog/sources.md`.
- Committing a third-party skill to a repository copies it: keep its licence file (and NOTICE) next to it, above all in a public repository.
- Hooks are a separate approval from the skill itself, even when the installer offers them in the same prompt.

## 5. Secrets
- Never paste API keys into chat, commits or files tracked by git. Use the host's secret store or environment variables the user sets.

## Summary block

```
Install: <tool> from <canonical source> @ <version/SHA>
Scope: project (<folder>) | global
Works in: this PC | PC and cloud
Licence: <name>, file kept: yes | no
Adds hooks: none | <event> → <command>
Runs: <runtime/scripts>
Writes: <files/folders>
Needs: <account/key/runtime>
Remove with: <command or path>
Approve? (yes / no)
```
