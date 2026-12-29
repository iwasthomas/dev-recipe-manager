# Recipe: Small bug fix or change
Group: Existing code
Use when: existing code, something is wrong, the location or cause is roughly known, the fix is small. Not for a new feature or a change of look.
Done when: a failing test that now passes, the fix, and the regression run.

## Questions
None.

## 스킬 모음
- 기본: none
- 상황별: Superpowers `test-driven-development` (already installed)
- 안 씀: architecture tools, design skills, grilling

## Steps
### 1. Reproduce · no tool
Prompt (ko):
> 고치기 전에 이 버그를 재현하는 테스트부터 써서 실패하는 것을 보여 줘. 재현이 안 되면 무엇을 확인했는지 알려 줘.

Point: A failing test proves the bug and later proves the fix.

### 2. Fix · role `planning-execution` · default **no tool**
Prompt (ko):
> 가장 작은 수정으로 그 테스트를 통과시켜 줘. 관련 없는 코드나 서식은 건드리지 마.

If it touches a UI screen or its copy: end the prompt with the consumer UX line from `../SKILL.md` step 3 (role `consumer-ux-rules`).

Use instead when: Superpowers is installed → its `test-driven-development` skill covers steps 1–2.

### 3. Verify · no tool
Prompt (ko):
> 관련 테스트 전체를 돌리고 결과를 보여 줘. 바꾼 파일과 이유를 한 줄씩 정리해 줘.

## Approval gates
Pushing, opening a PR, or deploying.

## Avoid
Architecture tools, design skills, requirements interviews. If the cause turns out unknown, switch to `debug-incident.md`.
