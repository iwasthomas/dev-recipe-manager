# Recipe: Direct (no extra tools)
Group: None
Use when: the request is clear and small: one file, one screen, a script, a style tweak, a calculator.
Done when: the working result plus one line on the defaults chosen.

## Questions
No fixed ones. `../SKILL.md` step 1 still applies: ask what is open, then get a yes.

## 스킬 모음
- 기본: none
- 상황별: —
- 안 씀: everything else

## Steps
### 1. Build · no tool
Prompt (ko):
> <요청> 을 만들어 줘. 내가 말하지 않은 부분은 가장 흔한 기본값으로 정하고, 무엇을 골랐는지 마지막에 한 줄씩 알려 줘. 계산이나 규칙이 있는 부분은 테스트를 같이 써 줘.

If it touches a UI screen or its copy: end the prompt with the consumer UX line from `../SKILL.md` step 3 (role `consumer-ux-rules`).

Point: Workflow skills add questions and documents that a small task does not need. Stating the chosen defaults keeps the user in control without installing anything.

### 2. Check · no tool
Prompt (ko):
> 방금 만든 것을 실제로 실행해서 핵심 동작 한 가지와 잘못된 입력 한 가지를 확인하고 결과를 보여 줘.

## Approval gates
Only if the user asks to deploy or publish.

## Avoid
PRD, roadmap, design skills, Playwright, Context7, Superpowers pipeline. If Superpowers is installed, its brainstorming fast path already builds clear small requests directly; do not force a design doc.

## Example
"간단한 부가세 계산기 웹앱" → this recipe. Worth stating as defaults: 공급가액→합계 방향과 그 반대, 10% 세율, 원 단위 처리(반올림/절사), 면세 미지원.
