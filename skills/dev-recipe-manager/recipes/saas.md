# Recipe: SaaS
Group: App
Use when: accounts, persistent user data, APIs, roles, payments or multi-user workflows.
Done when: PRD with decisions and acceptance criteria, a deployed staging build, E2E tests for core flows, a security review note.

## Questions
1. 다른 사람과 내용을 나누거나 여러 기기에서 봐야 하나요? 예 → stay · 아니요 → `mini-app.md`, no login
2. 결제나 개인정보를 다루나요? 예 → both in the security and E2E steps · 아니요, 모름 → login data only
3. 주로 어디서 쓰나요? 휴대폰 → Emil `mobile-native` · PC, 모름 → wide screen first
4. 닮고 싶은 화면이 있나요? 캡처 → follow the capture · 사이트 이름 → `style-reference` · 없음, 모름 → the generator picks the direction

## 스킬 모음
- 기본: grilling · Superpowers (`writing-plans`, `test-driven-development`) · Hallmark (landing and app screens) · Playwright · security review
- 상황별: Emil `break-ui` (tables, names, huge counts) · `animate` + `review-animations` · `mobile-native` · `learn-taste` at the end of a design session · Context7 (several version-sensitive libraries) · UI/UX Pro Max (chart-heavy dashboard; needs Python) · Chrome DevTools MCP (performance)
- 상황별 규칙: `references/consumer-ux-principles.md` §1 and §3 (§2 if 앱인토스)
- 안 씀: Serena, Understand Anything (new codebase; the size check adds them later) · a second design generator

## Steps
### 1. Risk questions · role `requirements-engine` · default **grilling** (continues the brief)
Skip when: single user, no personal or financial data, easy to rebuild.
Prompt (ko):
> grilling으로 레시피 브리프에 이어서, 이미 정한 것은 다시 묻지 말고 권한·삭제·복구·데이터 유실·동시 수정·정말 SaaS가 필요한지(로컬 앱으로 충분한지)만 물어 줘. 끝나면 결정 사항, 비목표, 감수하기로 한 위험, 인수 기준을 PRD에 정리해 줘.

Point: The cheapest SaaS is the one you discover you do not need; one grilling session covers both routing and risks.

### 2. Plan · role `planning-execution` · default **Superpowers `writing-plans`**
Prompt (ko):
> 승인된 PRD와 ROADMAP의 MVP 단계만 대상으로 작업 계획을 세워 줘. 첫 단계는 로그인부터 데이터 한 건 저장·조회까지 이어지는 가장 얇은 흐름으로 해 줘.

### 3. Stack docs · role `docs-lookup` · default **official docs of the chosen services**
Prompt (ko):
> 우리가 고른 인증/DB/호스팅 서비스의 현재 공식 문서를 기준으로, 설치 버전과 초기 설정 방법을 확인해서 계획에 반영해 줘.

Use instead when: several libraries with version-sensitive APIs → Context7.

### 4. Design · role `design-generator` · default **Hallmark**
Prompt (ko):
> Hallmark로 공개 랜딩 페이지와 로그인 후 첫 앱 화면을 만들어 줘. 앱 화면은 앱 화면 범위로 다루고, 첫 화면이 정해지면 design.md로 시스템을 고정해서 나머지 화면이 따르게 해 줘. 내가 주지 않은 숫자나 고객 후기는 넣지 말고 자리만 표시해 줘.

Point: One generator plus a locked `design.md` keeps the marketing page and the app consistent.
Use instead when: the user does not like the Hallmark draft, or Taste Skill is already installed and Hallmark is not → Taste Skill · chart-heavy dashboard and Python available → add UI/UX Pro Max for palette and chart guidance only.

### 5. Build · Superpowers `test-driven-development`
Prompt (ko):
> 계획한 순서대로 테스트를 먼저 쓰고 구현해 줘. 권한이 없는 사용자의 접근이 막히는 테스트를 꼭 포함해 줘.

### 5b. Consumer UX check · role `consumer-ux-rules` · reference
Prompt (ko):
> 핵심 흐름을 직접 눌러 보며 첫 진입의 팝업·권한 요청, 뒤로 가기·닫기·거절 경로, CTA 라벨이 예측 가능한지, 빈 상태와 오류 문구가 다음 행동을 알려 주는지 확인하고 문제는 목록으로 보여 줘. 결제·구독·해지·계정 삭제·데이터 내보내기에서 선택권과 비용·결과가 먼저 보이는지도 확인해 줘.

Point: checklist in `../references/consumer-ux-principles.md` §3; 앱인토스 rules only if the brief says so.

### 6. Security · role `security-review`
Prompt (ko):
> 인증, 권한, 개인정보 저장, 입력 검증, 비밀값 관리를 점검해서 위험도 순으로 정리해 줘. 고치는 것은 항목별로 내 확인을 받아 줘.

### 7. E2E · role `e2e-tests` · default **Playwright**
Prompt (ko):
> 가입→로그인→핵심 기능→로그아웃 흐름과 다른 사용자의 데이터에 접근하는 실패 흐름을 Playwright 테스트로 만들어 돌려 줘.

### 8. Deploy · role `deployment`
Prompt (ko):
> 스테이징에 먼저 배포하고 배포된 주소에서 핵심 흐름을 다시 확인해 줘. 운영 배포는 내가 따로 승인할게.

## Approval gates
Account creation for any service, API keys and secrets, paid plans, schema migrations, user-data operations, staging deploy, production deploy (separately).

## Avoid
A second question round (Superpowers `brainstorming` on the same question), two design generators, Serena/Understand Anything on a new codebase.

## Example
"로그인과 개인 데이터 저장이 있는 가계부 SaaS" → this recipe, security step required (financial data). Brief fields to settle: 혼자/가족 공유, 은행 연동 여부, 호스팅 선호.
