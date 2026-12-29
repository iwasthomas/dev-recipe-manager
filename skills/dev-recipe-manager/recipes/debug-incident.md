# Recipe: Debug an incident
Group: Existing code
Use when: something fails or behaves wrongly and the cause is unknown, often in a large or unfamiliar codebase.
Done when: a root cause backed by evidence, a reproduction, a fix or mitigation proposal, and what was ruled out.

## Questions
None: ask only for what the evidence lacks.

## 스킬 모음
- 기본: Superpowers `systematic-debugging`
- 상황별: Serena (stack trace does not localize the problem) · Understand Anything (one module, scoped) · Context7 (version-specific framework behaviour)
- 안 씀: design skills, grilling, a whole-repo scan as the first move

## Steps
### 1. Collect evidence · no tool
Prompt (ko):
> 아직 코드를 고치지 마. 증상, 처음 발생 시점, 최근 배포/설정 변경, 에러 메시지와 스택트레이스, 재현 조건을 정리해 줘. 운영 서버나 DB에는 접근하지 말고, 필요한 로그가 있으면 어떤 것인지 나에게 요청해 줘.

Point: Most time is lost on guesses made before the evidence is in. Production access is the user's call.

### 2. Hypotheses · role `debugging` · default **Superpowers `systematic-debugging`**
Prompt (ko):
> systematic-debugging 방식으로 원인 가설을 가능성 순으로 세우고, 각 가설을 확인하거나 배제할 가장 싼 확인 방법을 적어 줘. 확인은 하나씩 하고 결과를 기록해 줘.


### 3. Narrow the code · role `code-navigation` · default **Serena**
Skip when: the stack trace already points to a few files.
Prompt (ko):
> Serena로 스택트레이스에 나온 메서드부터 호출 관계와 참조를 따라가서, 문제 값이 어디서 만들어지고 바뀌는지 경로를 보여 줘.

Point: Symbol and reference lookup is far cheaper than reading whole packages. For Java, Serena needs the Java language server; check it starts before relying on it.

### 4. Map the area (optional) · role `architecture-map` · default **Understand Anything**
Skip when: steps 2–3 already localized the problem.
Prompt (ko):
> 전체 저장소 말고 <모듈 경로>만 대상으로 /understand 를 실행하고, 테스트·빌드 산출물·생성 코드는 제외해 줘. 실행 전에 예상 범위를 먼저 알려 줘.

Point: The first full run on a large repository can use a lot of tokens; scope it.

### 5. Version-specific behaviour · role `docs-lookup` · default **official docs** (Context7 if available)
Skip when: the cause is in project code only.
Prompt (ko):
> 이 프로젝트의 <프레임워크> 버전을 빌드 파일에서 확인하고, 그 버전 문서 기준으로 이 동작이 정상인지 알려 줘.

### 6. Fix proposal · no tool
Prompt (ko):
> 원인을 재현하는 테스트를 먼저 쓰고, 수정안과 대안, 그리고 영향 범위를 보여 줘. 적용은 내가 승인한 뒤에 해.

## Approval gates
Any access to production systems, running queries against shared databases, restarting services, applying the fix, deploying.

## Avoid
Design skills, requirements interviews, a whole-repo architecture scan as the first move.

## Example
"처음 보는 대형 Java/Spring 프로젝트의 장애 원인" → this recipe. Ask first: 증상과 에러 로그, 재현 가능 여부, 로그 접근 방법, JDK/Spring 버전.
