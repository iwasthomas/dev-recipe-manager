# Recipe: Legacy project (understand, extend, refactor)
Group: Existing code
Use when: planned change in an unfamiliar or established codebase. Failures with unknown cause use `debug-incident.md`.
Done when: a short map of the affected area, a bounded change plan, the change, and passing targeted + regression tests.

## Questions
None: read the code instead of asking.

## 스킬 모음
- 기본: Superpowers (`writing-plans`, `test-driven-development`)
- 상황별: Serena (project-check recommends it, or many references to trace) · Understand Anything (large or unfamiliar repo; scope it)
- 안 씀: design skills, full-repo scans by default, rewrites

## Steps
### 1. Read the basics · no tool
Prompt (ko):
> 이 저장소의 빌드·테스트·실행 방법, 주요 디렉터리, 최근 변경 이력을 요약하고, 에이전트용 안내 파일(CLAUDE.md 또는 AGENTS.md)이 없으면 초안을 제안해 줘. 아직 아무것도 고치지 마.

### 2. Map (large or unfamiliar repos) · role `architecture-map` · default **Understand Anything**
Skip when: the repo is small or the change touches one module.
Prompt (ko):
> /understand 를 <관련 모듈 경로> 범위로 실행해서 이번 변경과 관련된 구성 요소와 의존 관계를 보여 줘. 실행 전에 범위와 예상 비용을 먼저 알려 줘.

### 3. Navigate precisely · role `code-navigation` · default **Serena**
Skip when: the host's own search is enough (small repo).
Prompt (ko):
> Serena로 바꿀 심볼의 정의와 모든 참조를 찾아 영향 범위를 목록으로 보여 줘.

Point: Map tools answer "what is where"; symbol tools answer "what breaks if I change this". Both only when the repo needs both.

### 4. Plan · role `planning-execution` · default **Superpowers `writing-plans`**
Skip when: the change is small → `bugfix-small.md`.
Prompt (ko):
> 기존 관례를 지키는 범위 안에서 변경 계획을 세워 줘. 넓은 재작성은 빼고, 각 단계의 확인 방법을 적어 줘.

### 5. Build and test · Superpowers `test-driven-development`
Prompt (ko):
> 바뀔 동작에 대한 테스트를 먼저 쓰고 구현해 줘. 끝나면 관련 테스트와 전체 회귀 테스트를 돌려 결과를 보여 줘.

## Approval gates
Installing Serena or Understand Anything (and UA's `--auto-update` commit hook), dependency upgrades, schema changes, pushing.

## Avoid
Design skills, full-repo scans by default, rewrites.
