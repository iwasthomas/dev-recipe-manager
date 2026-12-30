# Recipe: UI redesign (behaviour unchanged)
Group: Existing code
Use when: the product exists and the goal is better visuals, usability, consistency or accessibility without changing what it does.
Done when: before/after screenshots, a ranked findings list, changes limited to presentation, regression checks passing.

## Questions
1. 지금 디자인은 직접 고르신 건가요? 예 → question 2 · 아니요 (AI or someone else decided it) → question 2, and say that keeping it is a choice to make, not the starting point · 모름 → question 2
2. 지금 모습을 유지하고 불편한 점만 고칠까요, 분위기를 바꿀까요, 처음부터 새로 뽑을까요? 유지, 모름 → review first, the look stays · 분위기 → step 1b (variants) first · 새로 → step 1c
3. 닮고 싶은 화면이 있나요? (only when the look changes) 캡처 → follow the capture · 사이트 이름 → `style-reference` · 없음, 모름 → step 1b finds one

Count the screens yourself: one to a few web screens → Unslop · more, or native → Impeccable. Ask only when there is no project to look at.

## 스킬 모음
- 기본: Impeccable (웹 화면 몇 개면 대신 Unslop) · Chrome DevTools MCP · Playwright
- 상황별: Emil `ui-research` + `prototype` (the look itself is open) · `npx impeccable detect` in CI (keep the result) · Hallmark (a whole new look, or the user names it: `/hallmark redesign`, drafts only) · Taste Skill (the Hallmark draft was rejected, or photos, artwork or video lead the screen) · Emil `improve-animations` (many animations; plans only) · `break-ui` (data-driven screens) · `mobile-native` (phone use) · awesome-design-md, one document (the user names a site whose look they want and gives no capture; `../catalog/tool-catalog.md` § Style reference selection)
- 상황별 규칙: `references/consumer-ux-principles.md` §1 and §3 as the audit checklist (§2 if 앱인토스)
- 안 씀: a new design system unless the answer to question 2 is 새로, UI/UX Pro Max unless a systematic style reset is wanted
- When the user did not choose the current design (question 1: 아니요 or 모름) and Hallmark or Taste Skill is left out, list each under what is left out, with the answer that left it out

## Steps
### 1. Baseline · role `browser-check` · default **Chrome DevTools MCP**
Prompt (ko):
> 아무것도 고치기 전에 주요 화면을 모바일과 데스크톱 크기로 캡처하고, 핵심 동작(저장, 검색, 필터 등)이 되는지 기록해 줘. 로그인이 필요하면 테스트 계정을 나에게 요청해 줘.

Point: Without a baseline, "behaviour unchanged" cannot be proven.

### 1b. References and variants · roles `product-research`, `design-variants` · Emil `ui-research`, `prototype`
Use when the user dislikes the look, the fonts or the design, even for one screen. Skip when: the request is about usability, consistency or accessibility and the look stays.
Prompt (ko):
> /emil:ui-research 로 <화면>과 같은 문제를 푸는 서비스를 직접 열어 비교하고, 이 앱을 쓰는 사람과 장소에 맞는 방향 하나를 추천해 줘. 요즘 쓰는 디자인 기법도 지금 찾아보고 이름, 장단점, 확인한 출처를 함께 알려 줘. 못 연 것은 못 열었다고 적어 줘.
> /emil:prototype <화면>을 방향이 서로 다른 시안 3개로 만들어 줘. 실제로 눌리게 하고 앱 코드는 아직 바꾸지 마. 내가 모를 수 있는 디자인 기법도 이름과 함께 알려 주고, 뺀 기법은 이유를 한 줄씩 적어 줘.

Point: The user can only ask for a technique they know by name, so name the options, including the ones you advise against. The user types the second prompt (`prototype` is user-invoked). Not installed: use both prompts without the skill name. Unslop's own proposal in step 2 does not replace this step: it shows one direction for the current screen, without looking at other products. Give it the chosen variant.

### 1c. A whole new look · role `design-generator` · default **Hallmark** for the draft, then **Taste Skill**
Use when: the answer to question 2 is 새로. Replaces steps 1b to 4; Unslop and Impeccable propose no look here. Follow `../catalog/tool-catalog.md` § Design skill selection rule 5.
Prompt (ko):
> /hallmark redesign <path> 로 <화면>의 시안만 만들어 줘. 내용과 기능 연결은 그대로 두고, 내가 고르기 전에는 앱 코드를 바꾸지 마.

Use instead when: the user rejects the draft → remove Hallmark from the project and have **Taste Skill** build the look anew from the same brief · photos, artwork or video lead the screen, or Hallmark cannot run → Taste Skill from the start.
> Taste Skill로 <화면>을 처음부터 새로 디자인해 줘. 버린 시안은 따라 하지 말고, 내용과 기능 연결은 그대로 둬.

### 2. Project context · role `design-review` · default **Impeccable**
Prompt (ko):
> /impeccable init 으로 이 제품의 사용자와 목적을 PRODUCT.md에 정리해 줘. 코드에서 알 수 있는 것은 묻지 마.

Use instead when: only one to a few web screens change → **Unslop** replaces steps 2 to 4. Never run both.
> /unslop 으로 <화면>을 점검하고 방향을 먼저 제안해 줘. 내가 고르기 전에는 고치지 마. 고를 때 볼 수 있게 시안도 보여 줘. 고친 뒤에는 스타일과 마크업만 바뀌었는지 확인하고 바꾼 파일 목록을 보여 줘.

### 3. Review · Impeccable `critique` and `audit`
Prompt (ko):
> /impeccable critique 와 /impeccable audit 를 <화면> 에 돌려서 고칠 순서대로 정리해 줘. 아직 고치지는 마.

Point: Narrow targets give better results than a whole app at once.

### 4. Improve in batches · Impeccable `polish` (and `typeset`, `layout`, `clarify` as needed)
Prompt (ko):
> 승인한 항목만 화면 단위로 고쳐 줘. 스타일과 마크업만 바꾸고 데이터 처리, API 호출, 이벤트 로직은 건드리지 마. 바꾼 파일 목록을 보여 줘.

Use instead when: the user wants a whole new look → step 1c.

### 4b. Motion and edge cases · roles `motion-craft`, `ui-stress-test`, `mobile-feel` · Emil's skills
Skip when: the app has almost no animation, no data-driven lists and no phone use.
Prompt (ko):
> /emil:improve-animations 로 이 앱의 애니메이션을 점검하고 우선순위별 수정 계획만 plans/ 에 써 줘. 소스는 고치지 마. 그다음 승인한 계획만 실행해 줘.
> /emil:break-ui 로 <화면>에 긴 이름, 빈 목록, 큰 숫자를 넣어 깨지는 곳을 찾고 고쳐 줘. 끝나면 임시 데모 토글은 지워 줘.

Point: Installed with `npx skills`, the names have no `emil:` prefix (`/break-ui`); use the name the host lists. `improve-animations` is read-only on source and writes plans an executor can follow; `break-ui` adds a temporary toggle, so cleanup is part of the request. Both change presentation only, in line with this recipe.

### 4c. Consumer UX check · role `consumer-ux-rules` · reference
Prompt (ko):
> 개선 때문에 닫기·거절·취소 경로가 가려지지 않았는지, CTA와 오류 문구가 전보다 명확해졌는지 확인하고 문제는 목록으로 보여 줘.

Point: Policy violations are checked separately from regression tests; checklist in `../references/consumer-ux-principles.md` §3. Skip 앱인토스 rules unless the brief says so.

### 5. Regression · role `e2e-tests` · default **Playwright**
Prompt (ko):
> 1단계에서 기록한 핵심 동작을 Playwright 테스트로 만들어 돌리고, 전후 스크린샷을 나란히 보여 줘.

## Approval gates
Installing Impeccable and, separately, its after-edit hook · installing Unslop · installing Hallmark · removing Hallmark and installing Taste Skill (the full package also adds a Stop hook) · any paid image generation · installing Emil's skills (the full set unless limited) · the variant to build · running a plan from `plans/` · test account use · any change outside presentation files.

## Avoid
A new design system, UI/UX Pro Max unless the user wants a systematic style reset; Hallmark or Taste Skill when the look stays.

## Example
"기존 관리자 페이지 UI만 개선, 기능은 그대로" → this recipe.
