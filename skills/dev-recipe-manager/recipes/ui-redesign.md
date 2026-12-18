# Recipe: UI redesign (behaviour unchanged)
Group: Existing code
Use when: the product exists and the goal is better visuals, usability, consistency or accessibility without changing what it does.
Done when: before/after screenshots, a ranked findings list, changes limited to presentation, regression checks passing.

## 스킬 모음
- 기본: Impeccable · Chrome DevTools MCP · Playwright
- 상황별: `npx impeccable detect` in CI (keep the result) · Hallmark only if the user names it (`/hallmark redesign`)
- 안 씀: a new design system, Taste Skill, UI/UX Pro Max unless a systematic style reset is wanted

## Steps
### 1. Baseline · role `browser-check` · default **Chrome DevTools MCP**
Prompt (ko):
> 아무것도 고치기 전에 주요 화면을 모바일과 데스크톱 크기로 캡처하고, 핵심 동작(저장, 검색, 필터 등)이 되는지 기록해 줘. 로그인이 필요하면 테스트 계정을 나에게 요청해 줘.

Point: Without a baseline, "behaviour unchanged" cannot be proven.

### 2. Project context · role `design-review` · default **Impeccable**
Prompt (ko):
> /impeccable init 으로 이 제품의 사용자와 목적을 PRODUCT.md에 정리해 줘. 코드에서 알 수 있는 것은 묻지 마.

### 3. Review · Impeccable `critique` and `audit`
Prompt (ko):
> /impeccable critique 와 /impeccable audit 를 <화면> 에 돌려서 고칠 순서대로 정리해 줘. 아직 고치지는 마.

Point: Narrow targets give better results than a whole app at once.

### 4. Improve in batches · Impeccable `polish` (and `typeset`, `layout`, `clarify` as needed)
Prompt (ko):
> 승인한 항목만 화면 단위로 고쳐 줘. 스타일과 마크업만 바꾸고 데이터 처리, API 호출, 이벤트 로직은 건드리지 마. 바꾼 파일 목록을 보여 줘.

Use instead when: the user wants a whole new look and names Hallmark → `/hallmark redesign <path>` (keeps content and wiring).

### 5. Regression · role `e2e-tests` · default **Playwright**
Prompt (ko):
> 1단계에서 기록한 핵심 동작을 Playwright 테스트로 만들어 돌리고, 전후 스크린샷을 나란히 보여 줘.

## Approval gates
Installing Impeccable and, separately, its after-edit hook · test account use · any change outside presentation files.

## Avoid
A new design system, UI/UX Pro Max unless the user wants a systematic style reset, Taste Skill, Hallmark unless named.

## Example
"기존 관리자 페이지 UI만 개선, 기능은 그대로" → this recipe.
