# Recipe: Motion polish (existing app)
Group: Existing code
Use when: the app exists and the request is only about how it moves: transitions, bottom sheets, drawers, drag and swipe, animations that feel slow, jumpy or excessive. One known value (a duration, an easing) uses `direct.md`; a wider visual change uses `ui-redesign.md`.
Done when: a ranked list of motion findings, the approved ones fixed, and closing, going back, interrupting and reduced motion checked in a browser.

## Questions
None: the findings list in step 1 is what the user chooses from.

## 스킬 모음
- 기본: Emil's skills (`improve-animations`, `animate`) · Chrome DevTools MCP
- 상황별: Emil `review-animations` (strict review of a finished change; the user runs it) · `mobile-native` (used mainly on a phone) · Playwright (flows re-checked on every change)
- 상황별 규칙: `references/consumer-ux-principles.md` §1, §3 and §4 (§2 if 앱인토스)
- 안 씀: Hallmark, Taste Skill, Impeccable (the look does not change), Hairline, a new animation library when the project has one

## Steps
Prompts use the plugin names (`/emil:…`). Installed with `npx skills`, the same skills have no prefix (`/animate`): use the name the host lists.

### 1. Baseline and findings · role `motion-craft` · default **Emil `improve-animations`**
Skip when: one named component is the whole scope → go to step 2.
Prompt (ko):
> /emil:improve-animations 로 <화면 또는 흐름>의 움직임을 점검하고, 고칠 순서대로 계획만 plans/ 에 써 줘. 소스는 고치지 마. 없애는 편이 나은 애니메이션도 알려 줘.

Point: It never edits source, so the user approves a list instead of a finished change.

### 2. Fix · role `motion-craft` · default **Emil `animate`**
Prompt (ko):
> 승인한 항목만 /emil:animate 기준으로 하나씩 고쳐 줘. 이미 쓰는 애니메이션 라이브러리를 그대로 쓰고, 화면 구성·데이터·동작은 바꾸지 마.

Use instead when: the user wants a strict review of the result → ask them to run `/emil:review-animations` themselves; the agent cannot start it.

### 3. Check · role `browser-check` · default **Chrome DevTools MCP**
Prompt (ko):
> 모바일과 데스크톱 크기로 열어서 확인해 줘: 열리는 도중에 닫기, 닫히는 도중에 다시 열기, 빠르게 연속으로 누르기, 뒤로 가기, 동작 줄이기(prefers-reduced-motion) 설정. 끊기거나 튀거나 입력이 무시되는 곳을 알려 줘.

Use instead when: the same flows must be re-checked on every change → Playwright tests.

### 4. Consumer UX check · role `consumer-ux-rules` · reference
Prompt (ko):
> 움직임 때문에 버튼이 늦게 나타나거나 닫기·거절·뒤로 가기가 막히는 곳이 없는지 확인하고 문제는 목록으로 보여 줘.

Point: Motion quality and user control are separate checks; when they conflict, control wins (`../references/consumer-ux-principles.md` §4, checklist in §3).

## Approval gates
Installing Emil's skills · each finding before it is fixed · adding or replacing an animation library.

## Avoid
A design generator, restyling, new motion nobody asked for.

## Example
"메뉴가 열릴 때 뚝뚝 끊겨요, 부드럽게 해 주세요" → this recipe. "모달 열리는 시간만 0.3초로" → `direct`.
