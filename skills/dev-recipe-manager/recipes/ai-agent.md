# Recipe: AI agent or automation
Group: Agent
Use when: chatbot, tool-using agent, several agents working together, scheduled automation.
Done when: a design with roles, handoffs and approval points; one end-to-end slice working; failure tests; a cost and logging plan.

## Questions
1. 사람 확인 없이 해도 되는 일이 있나요 (보내기, 지우기, 결제)? 예 → each one in the failure tests and the approval list · 아니요, 모름 → it drafts, a person sends
2. 정해진 시간에 혼자 돌아야 하나요? 예 → step 6 with a cost cap · 아니요, 모름 → runs when called, step 6 skipped

## 스킬 모음
- 기본: grilling (risk questions) · Superpowers `test-driven-development` · security review
- 상황별: Context7 (SDKs with version-sensitive APIs) · Superpowers `writing-plans` (several agents)
- 안 씀: design skills, Serena, Understand Anything (new codebase)

## Steps
### 1. Roles and risks · role `requirements-engine` · default **grilling** (continues the brief)
Skip when: a read-only agent with no external actions.
Prompt (ko):
> grilling으로 레시피 브리프에 이어서, 이미 정한 것은 다시 묻지 말고 이 에이전트가 맡을 일, 스스로 해도 되는 일과 반드시 사람이 승인할 일, 되돌릴 수 없는 행동, 중복 실행, 프롬프트 인젝션, 비용 폭주, 개인정보 전송만 물어 줘. 끝나면 결정 사항, 비목표, 감수한 위험, 인수 기준을 PRD에 정리해 줘.

Point: Agents fail at their boundaries; this is where the questions are worth their cost.

### 2. Platform docs · role `docs-lookup` · default **each platform's official docs**
Prompt (ko):
> 사용하는 모델 API와 각 에이전트 플랫폼의 현재 공식 문서를 기준으로, 도구 호출·인증·요금 한도·지원 기능을 확인해 설계에 반영해 줘. 확인 못 한 기능은 표시해 줘.

Use instead when: several SDKs with version-sensitive APIs → Context7.

### 3. Thinnest slice · Superpowers `test-driven-development`
Prompt (ko):
> 에이전트 하나, 도구 하나로 처음부터 끝까지 한 번 도는 흐름을 테스트부터 써서 만들어 줘. 외부로 나가는 행동은 실제로 보내지 말고 기록만 하는 모드로 해 줘.

### 4. Failure tests · no tool
Prompt (ko):
> 도구 실패, 재시도, 같은 요청 두 번, 악의적인 입력 문서, 권한 밖 요청 상황을 테스트로 만들어 돌려 줘.

### 5. Security · role `security-review`
Prompt (ko):
> 비밀값 보관, 외부로 나가는 데이터, 에이전트가 가진 권한 범위를 점검해서 위험도 순으로 정리해 줘.

### 6. Add agents and scheduling · role `planning-execution` · default **Superpowers `writing-plans`**
Skip when: one agent is enough.
Prompt (ko):
> 한 흐름이 안정적으로 돌면 그때 두 번째 에이전트와 예약 실행을 붙이는 계획을 세워 줘. 실행 로그와 비용 상한을 같이 넣어 줘.

## Approval gates
API keys, external messages, purchases or money movement, account changes, deletion, publishing, production access, enabling background or scheduled runs.

## Avoid
Design skills, many agents before one works, background runs before the synchronous flow is reliable.

## Example
"Claude와 다른 에이전트가 협업하는 자동화 봇" → this recipe. Brief fields to settle: 상대 에이전트가 무엇인지, 주고받는 방식, 사람이 승인할 지점.
