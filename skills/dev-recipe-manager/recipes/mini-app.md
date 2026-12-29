# Recipe: Mini-app
Group: App
Use when: a personal or team tool with several screens, saved data or files to work on (tracker, dashboard, file organiser, editor), without accounts. Single-screen tools use `direct.md`.
Done when: a working app, a short README with run instructions, and a smoke-test checklist.

## Questions
1. 꼭 되어야 하는 기능은 무엇인가요? 한두 개 → small app · 여러 개 → § Work tool · 모름 → small app with the one named in the request
2. 고친 결과를 어디에 저장하나요? (always ask when it opens the user's files, a work tool too) 원래 파일 자리, 또는 파일을 옮기거나 지움 → § Work tool, step 1a tries it on the host, a copy of the original kept first · 새 파일, 모름 → the original is never touched
3. 여러 기기에서 같은 내용을 봐야 하나요? 예 → `saas.md` if that needs a login, else a place to store it · 아니요, 모름 → stays on the device
4. 주로 어디서 쓰나요? 휴대폰 → Emil `mobile-native`, checked at phone size · PC, 모름 → wide screen first

## 스킬 모음
- 기본: Hallmark (app-screen scope) · Chrome DevTools MCP
- 상황별: Emil `ui-research` + `prototype` (similar services exist, or the look is open) · awesome-design-md, one document (the user names a site whose look they want and gives no capture; `../catalog/tool-catalog.md` § Style reference selection) · Emil `animate`, `break-ui`, `mobile-native` (phone-first app; empty and long-text states) · Superpowers `writing-plans` + `test-driven-development` (more than ~5 screens or several people) · Playwright (flows re-checked on every change) · UI/UX Pro Max (data-dense dashboard; needs Python)
- 상황별 규칙: `references/consumer-ux-principles.md` §1 and §3 (§2 if 앱인토스)
- 안 씀: Serena, Understand Anything, security tooling without sensitive data, a second design generator

## Steps
### 1. Scope · no tool (from the brief)
Skip when: the brief already lists screens and where data is stored.
Prompt (ko):
> 레시피 브리프를 바탕으로 핵심 사용 흐름 하나와 가장 작은 MVP 화면 목록을 정리해 줘. 브리프에 이미 있는 내용은 다시 묻지 마.

Point: Where data lives (browser, file, server) decides whether a backend, login or backup is needed at all; grilling should have settled it.

### 1a. Try the unknowns · role `feasibility-check` · no tool (§ Work tool · a small app only for what its host may not allow, such as opening or saving files in an artifact)
Prompt (ko):
> 디자인하기 전에 될지 모르는 것부터 작은 시험으로 확인해 줘. <실행할 곳>에서 파일이나 폴더를 바로 열고 저장할 수 있는지, 1차 기능마다 필요한 라이브러리가 실제 파일로 되는지 봐 줘. 되는 것, 안 되는 것, 대신할 방법을 표로 보여 주고, 안 되는 것이 있으면 범위를 다시 정하게 멈춰 줘.

Point: A design made around a feature the host does not allow is thrown away.

### 1b. References and variants · roles `product-research`, `design-variants` · Emil `ui-research`, `prototype`
Skip when: an internal tool, the user already gave the look and the reference, or they are in a hurry.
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

Use instead when: § Work tool, more than ~5 screens or several people working → Superpowers `writing-plans` + `test-driven-development`.

### 4. Check · role `browser-check` · default **Chrome DevTools MCP**
Skip when: no browser UI.
Prompt (ko):
> 개발 서버를 모바일 크기로 열어 핵심 흐름을 직접 눌러 보고, 콘솔 에러와 접근성 문제를 고칠 순서대로 정리해 줘.

Use instead when: flows must be re-checked on every change → Playwright tests.

### 4b. Consumer UX check · role `consumer-ux-rules` · reference
Prompt (ko):
> 핵심 흐름을 직접 눌러 보며 첫 진입의 팝업·권한 요청, 뒤로 가기·닫기·거절 경로, CTA 라벨이 예측 가능한지, 빈 상태와 오류 문구가 다음 행동을 알려 주는지 확인하고 문제는 목록으로 보여 줘. 앱인토스로 낼 경우에는 전용 항목도 확인해 줘.

Point: Separate from the browser check and motion review; checklist in `../references/consumer-ux-principles.md` §3 (§2 only for 앱인토스).

## Work tool (작업 도구)
Use it when the answers name several must-have features, or the app saves over, moves or deletes the user's own files. Call the recipe "작업 도구" in the output. Same steps, with these changes:
- **1 Scope:** list every feature, split into 1차 (MVP) and 2차, and name the real file that proves each one. This goes into the PRD and ROADMAP.
- **1a** runs right after the PRD and before 1b and 2, and always includes a large file. Do not ask whether the files are large. Add to its prompt:
  > 큰 파일로도 시험해 줘. 내가 준 파일 중 가장 큰 것을 쓰고, 없으면 큰 시험용 파일을 만들어서 여는 시간, 저장, 멈춤이나 오류를 확인해 줘. 파일 여러 개를 다루는 기능이면 한꺼번에 여러 개로도 해 줘. 시험한 크기와 개수를 표에 적어 줘.
- **3 Build:** Superpowers `writing-plans` + `test-driven-development`, one feature at a time. Add to its prompt:
  > <새 파일로 저장할 때: 원본은 덮어쓰지 말고 새 파일로 저장해 줘. / 원래 자리에 저장할 때: 처음 저장하기 전에 원본 사본을 남기고, 되돌리는 방법을 넣어 줘.> 지우는 것은 휴지통으로 보내고, 휴지통을 쓸 수 없으면 지우기 전에 목록을 보여 줘. 기능 하나를 끝낼 때마다 실제 파일의 사본으로 시험하고, 결과를 보여 준 뒤 다음 기능으로 넘어가 줘.
- **4 Check:** also a wrong file type, a damaged file, and closing halfway.

If features grow after a small app was chosen, move it here and say so.

## Approval gates
Installing any tool above, the variant to build, adding a backend or account service, deploying.

## Avoid
Serena, Understand Anything, security tooling without sensitive data, two design generators.
