# Recipe: Mini-app
Group: App
Use when: a small personal or team tool with several screens or saved data (tracker, dashboard, simple CRUD). Single-screen tools use `direct.md`.
Done when: a working app, a short README with run instructions, and a smoke-test checklist.

## 스킬 모음
- 기본: Hallmark (app-screen scope) · Chrome DevTools MCP
- 상황별: Emil `ui-research` + `prototype` (similar services exist, or the look is open) · Emil `animate`, `break-ui`, `mobile-native` (phone-first app; empty and long-text states) · Superpowers `writing-plans` + `test-driven-development` (more than ~5 screens or several people) · Playwright (flows re-checked on every change) · UI/UX Pro Max (data-dense dashboard; needs Python)
- 상황별 규칙: `references/consumer-ux-principles.md` §1 and §3 (§2 if 앱인토스)
- 안 씀: Serena, Understand Anything, security tooling without sensitive data, a second design generator

## Steps
### 1. Scope · no tool (from the brief)
Skip when: the brief already lists screens and where data is stored.
Prompt (ko):
> 레시피 브리프를 바탕으로 핵심 사용 흐름 하나와 가장 작은 MVP 화면 목록을 정리해 줘. 브리프에 이미 있는 내용은 다시 묻지 마.

Point: Where data lives (browser, file, server) decides whether a backend, login or backup is needed at all; grilling should have settled it.

### 1b. References and variants · roles `product-research`, `design-variants` · Emil `ui-research`, `prototype`
Skip when: an internal tool, or the user already gave the look and the reference.
Prompt (ko):
> /emil:ui-research 로 <화면>과 같은 문제를 푸는 서비스를 직접 열어 비교하고, 이 앱을 쓰는 사람과 장소에 맞는 방향 하나를 추천해 줘. 요즘 쓰는 디자인 기법도 지금 찾아보고 이름, 장단점, 확인한 출처를 함께 알려 줘. 못 연 것은 못 열었다고 적어 줘.
> /emil:prototype <화면>을 방향이 서로 다른 시안 3개로 만들어 줘. 실제로 눌리게 하고 앱 코드는 아직 바꾸지 마. 내가 모를 수 있는 디자인 기법도 이름과 함께 알려 주고, 뺀 기법은 이유를 한 줄씩 적어 줘.

Point: The user can only ask for a technique they know by name, so name the options, including the ones you advise against. The user types the second prompt (`prototype` is user-invoked). Not installed: use both prompts without the skill name.

### 2. Design · role `design-generator` · default **Hallmark**
Skip when: an internal tool where plain, consistent components are enough.
Prompt (ko):
> Hallmark로 이 앱의 첫 화면을 앱 화면 범위로 만들어 줘. 내가 주지 않은 숫자나 문구는 넣지 말고 자리만 표시해 줘.

Use instead when: the user does not like the Hallmark draft, or photos or artwork lead the app → Taste Skill · data-dense dashboard and Python available → add UI/UX Pro Max for chart and density guidance only.

### 3. Build · role `planning-execution` · default **no tool**
Prompt (ko):
> 화면 하나씩 끝까지 동작하게 만들어 줘. 계산·필터·저장 같은 로직은 테스트를 먼저 써 줘.

Use instead when: more than ~5 screens or several people working → Superpowers `writing-plans` + `test-driven-development`.

### 4. Check · role `browser-check` · default **Chrome DevTools MCP**
Skip when: no browser UI.
Prompt (ko):
> 개발 서버를 모바일 크기로 열어 핵심 흐름을 직접 눌러 보고, 콘솔 에러와 접근성 문제를 고칠 순서대로 정리해 줘.

Use instead when: flows must be re-checked on every change → Playwright tests.

### 4b. Consumer UX check · role `consumer-ux-rules` · reference
Prompt (ko):
> 핵심 흐름을 직접 눌러 보며 첫 진입의 팝업·권한 요청, 뒤로 가기·닫기·거절 경로, CTA 라벨이 예측 가능한지, 빈 상태와 오류 문구가 다음 행동을 알려 주는지 확인하고 문제는 목록으로 보여 줘. 앱인토스로 낼 경우에는 전용 항목도 확인해 줘.

Point: Separate from the browser check and motion review; checklist in `../references/consumer-ux-principles.md` §3 (§2 only for 앱인토스).

## Approval gates
Installing any tool above, the variant to build, adding a backend or account service, deploying.

## Avoid
Serena, Understand Anything, security tooling without sensitive data, two design generators.
