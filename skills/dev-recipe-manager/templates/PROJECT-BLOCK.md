# Project block

What stays in the project after setup, so the chosen skills and the UX principles apply without calling `dev-recipe-manager` again. It is loaded in every session: keep it to about 15 lines.

## Where
- **File:** the agent instruction file at the repository root. `CLAUDE.md` or `.claude/CLAUDE.md` if one exists (if it imports `@AGENTS.md` or is a symlink to it, edit `AGENTS.md`; a mention in words does not load that file); else `AGENTS.md` if it exists; else `CLAUDE.md` on Claude Code and `AGENTS.md` elsewhere.
- **Only `AGENTS.md`, and the user also works in the cloud:** project threads may not load it (not tested). Offer a `CLAUDE.md` whose only line is `@AGENTS.md`.
- **Several projects in one repository:** use the root block for several projects, which holds only what every folder shares (the UX line, the Korean writing line, which folder has which recipe). Each folder gets the folder block in its own instruction file, with its recipe's name and skills. Do not repeat the root's lines there.
- **Principles file:** `<UX>` below is a path inside the repository, written in backticks, never as an `@` import (an import loads the whole file every session).
  - This skill's folder is committed in the repository → point to its `references/consumer-ux-principles.md`.
  - Otherwise → copy that file to `docs/consumer-ux-principles.md`, adding only a first line, `<!-- dev-recipe-manager <version>에서 복사 -->`. A plugin's own folder does not work: its path changes with every version, and cloud sessions do not have it.
- **Korean writing guide:** `<KO>` follows the same two cases: `references/fluent-korean.md` in the committed skill folder, or a copy at `docs/fluent-korean.md` together with `docs/fluent-korean.LICENSE`. Never an `@` import: it is read only when long Korean prose is written.

## Rules
- The block is what reaches hosts that have no plugin or hook, such as a cloud session without the plugin.
- Show the filled-in block, the target file and any copied file, then write only after a yes.
- Read the instruction file from disk first; hosts can strip HTML comments from what is already in context.
- Markers present: replace the whole block, both marker lines included (the start marker carries the version). A marker is missing or doubled: stop and ask. No markers, but the file already has rules for the same thing: propose the block in place of the rules it covers and keep the others outside the markers; if the user prefers their own wording, edit those rules instead and add no block. Otherwise append at the end.
- Older setups may keep the block in another of these files. Look for the marker in all of them before adding one.
- Whatever the user decided (exceptions, sources, checks) stays outside the markers: the next refresh replaces everything between them.
- Never change text outside the markers without showing it. If the block contradicts an existing rule, show the conflict and drop the block's line.
- List only skills that are installed, with the exact names the host shows. A skill only the user can start goes in the last line, not in the table.
- Drop the lines that do not apply: no UI → no UX line, no principles file. The user does not work in Korean, or fluent-korean is already on everywhere they work → no Korean writing line, no guide file. 앱인토스 → write "§1, §2".

## Block: one project (translate if the user does not write Korean)

```
<!-- dev-recipe-manager:start <version> -->
## 작업할 때 늘 지킬 것
`dev-recipe-manager`를 부르지 않아도 따른다. 사용자가 지금 한 말과 이 파일의 다른 규칙이 먼저다.

- 새 기능이나 디자인 작업은 시작 전에 `dev-recipe-manager`를 따른다: 이해가 맞을 때까지 질문하고, 이해한 내용을 보여 주고, 승인받고, 필요한 스킬을 모두 갖춘 뒤에 만든다. 레시피와 스킬은 처음 정할 때와 바뀔 때만 알린다. 오타, 위치가 분명한 버그, 무엇을 어떻게 바꿀지 분명히 말한 기존 것의 수정은 묻지 않고 바로 고친다.
레시피: <쉬운 이름>(`<recipe>`)

- 화면이나 화면 문구를 만들거나 고치거나 검토할 때는 한 줄이라도 먼저 `<UX>`의 §1을 읽고 지킨다. 끝내기 전에 이번에 바꾼 부분을 §3으로 확인한다.
- 여러 문단짜리 한국어 글(문서, 보고서, 안내문)을 쓰거나 크게 고칠 때만 먼저 `<KO>`를 읽고 지킨다. 한 세션에 한 번이면 되고, 같은 지침이 출력 스타일로 이미 켜져 있으면 읽지 않는다. 대화 답변과 화면 문구에는 읽지 않는다. 대화 답변은 조사와 어미를 빼지 않고 완성된 문장으로 쓴다.
- 아래 표에서 맞는 스킬을 쓴다. 스킬 목록에 없으면 `.claude/skills/<이름>/SKILL.md`를 직접 읽고, 그것도 없으면 시작하기 전에 없다고 알리고 묻는다.
- 작은 수정에는 디자인 스킬을 쓰지 않고 위 원칙만 지킨다.

| 하는 일 | 스킬 |
|---|---|
| <새 화면 만들기> | `<skill>` |

- 사용자만 실행할 수 있는 스킬: <언제> `/<skill>` 실행을 권한다.
- 스킬 구성은 바뀔 때만 다시 고른다.
<!-- dev-recipe-manager:end -->
```

## Root block: several projects in one repository

Repository-wide skills (a review skill, for example) keep the rules they already have; do not list them here.

```
<!-- dev-recipe-manager:start <version> -->
## 작업할 때 늘 지킬 것
`dev-recipe-manager`를 부르지 않아도 따른다. 사용자가 지금 한 말과 이 파일의 다른 규칙이 먼저다.

- 새 기능이나 디자인 작업은 시작 전에 `dev-recipe-manager`를 따른다: 이해가 맞을 때까지 질문하고, 이해한 내용을 보여 주고, 승인받고, 필요한 스킬을 모두 갖춘 뒤에 만든다. 레시피와 스킬은 처음 정할 때와 바뀔 때만 알린다. 오타, 위치가 분명한 버그, 무엇을 어떻게 바꿀지 분명히 말한 기존 것의 수정은 묻지 않고 바로 고친다.

- 화면이나 화면 문구를 만들거나 고치거나 검토할 때는 한 줄이라도 먼저 `<UX>`의 §1을 읽고 지킨다. 끝내기 전에 이번에 바꾼 부분을 §3으로 확인한다.
- 여러 문단짜리 한국어 글(문서, 보고서, 안내문)을 쓰거나 크게 고칠 때만 먼저 `<KO>`를 읽고 지킨다. 한 세션에 한 번이면 되고, 같은 지침이 출력 스타일로 이미 켜져 있으면 읽지 않는다. 대화 답변과 화면 문구에는 읽지 않는다. 대화 답변은 조사와 어미를 빼지 않고 완성된 문장으로 쓴다.
- 폴더마다 레시피가 다르다. 작업하기 전에 그 폴더의 `<CLAUDE.md 또는 AGENTS.md>`를 읽고, 거기 적힌 스킬을 쓴다. 다른 폴더의 스킬은 가져다 쓰지 않는다. 루트의 `.claude/skills/`에 있는 저장소 공통 스킬은 어느 폴더에서나 쓴다.

| 폴더 | 레시피 |
|---|---|
| `<folder>/` | <쉬운 이름>(`<recipe>`) |

- 레시피는 새 폴더를 시작하거나 바꿀 때만 다시 고른다.
<!-- dev-recipe-manager:end -->
```

## Folder block: several projects in one repository

Goes in `<folder>/CLAUDE.md` (`<folder>/AGENTS.md` on hosts that read that), with the same rules as above. The paths matter: some hosts do not list a subfolder's skills (`../catalog/sources.md` § Several projects in one repository). A folder whose recipe installs nothing still gets the recipe line.

```
<!-- dev-recipe-manager:start <version> -->
## 이 폴더의 레시피: <쉬운 이름>(`<recipe>`)
- 아래 표에서 맞는 스킬을 쓴다. 스킬 목록에 없으면 `<folder>/.claude/skills/<이름>/SKILL.md`(루트에 둔 스킬은 `.claude/skills/<이름>/SKILL.md`)를 직접 읽고, 그것도 없으면 시작하기 전에 없다고 알리고 묻는다. 같은 이름이 여럿이면 `<folder>:<이름>`을 쓴다.
- 작은 수정에는 디자인 스킬을 쓰지 않는다.
- 사용자가 지금 한 말, 이 파일에 정해 둔 것, 저장소 공통 원칙, 스킬 순서로 따른다. 부딪히는 스킬의 규칙은 쓰지 않는다.

| 하는 일 | 스킬 |
|---|---|
| <화면 전체 인상 바꾸기> | `<design skill>` |
| <휴대폰 화면 다듬기> | `<add-on skill>` |

- 폴더 밖의 도구: <MCP 서버, 플러그인, 계정 스킬, 라이브러리와 쓰는 때>
- 사용자만 실행할 수 있는 스킬: <언제> `/<skill>` 실행을 권한다.
<!-- dev-recipe-manager:end -->
```
