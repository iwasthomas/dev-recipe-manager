**한국어** · [English](README.en.md)

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/banner-ko-dark.svg" />
    <img src="assets/banner-ko-light.svg" alt="Dev Recipe Manager" width="100%" />
  </picture>
</p>

<p align="center">
  <a href="CHANGELOG.md"><img src="https://img.shields.io/badge/version-0.16.0-c4231f?style=flat" alt="버전 0.15.0" /></a>
  &nbsp;
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-152238?style=flat&amp;logo=github&amp;logoColor=white" alt="MIT 라이선스" /></a>
  &nbsp;
  <a href="#설치"><img src="https://img.shields.io/badge/Claude%20Code-plugin-152238?style=flat" alt="Claude Code 플러그인" /></a>
  &nbsp;
  <a href="#설치"><img src="https://img.shields.io/badge/Codex-skill-152238?style=flat" alt="Codex 스킬" /></a>
  &nbsp;
  <a href="#레시피"><img src="https://img.shields.io/badge/recipes-13-152238?style=flat" alt="레시피 13개" /></a>
</p>

**Dev Recipe Manager**는 코딩 에이전트가 쓸 스킬을 대신 골라 줍니다. 만들고 싶은 것을 말하면 질문 몇 개로 범위를 좁히고, 레시피를 고른 뒤, 엄선한 목록에서 꼭 필요한 스킬만 묶어 줍니다. 단계마다 그대로 복사해 쓰는 요청 문장도 함께 줍니다. 설치는 승인하기 전에는 하지 않습니다.

## 진행 순서

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/flow-ko-dark.svg" />
    <img src="assets/flow-ko-light.svg" alt="설치, 질문, 레시피와 스킬 선택, 승인, 스킬 설치, PRD, 만들기 순서와 갈림길을 담은 순서도" width="100%" />
  </picture>
</p>

1. **부르기.** 켠 프로젝트에서는 새 기능이나 디자인 요청만 해도 시작합니다. 오타, 위치가 분명한 버그, 무엇을 어떻게 바꿀지 분명히 말한 수정은 바로 고칩니다.
2. **질문.** 남은 결정이 없을 때까지 묻습니다.
3. **승인.** 이해한 내용과 설치할 것을 보여 주고 기다립니다. 레시피, 고른 이유, 쓸 스킬은 처음 정할 때와 바뀔 때만 보여 줍니다. 처음 부른 프로젝트라면 계속 쓸지도 여기서 묻습니다.
4. **설치와 만들기.** 승인한 스킬을 모두 설치해 확인한 뒤, PRD와 ROADMAP을 거쳐 MVP부터 만듭니다.

## 시작하기

```
/plugin marketplace add iwasthomas/dev-recipe-manager
/plugin install dev-recipe-manager@dev-recipe-manager
```

이렇게 설치하면 **모든 프로젝트**에서 쓸 수 있습니다(user 범위). 한 프로젝트에만 쓰려면 [설치](#설치)를 보세요. 설치만으로는 아무 일도 하지 않습니다. `/dev-recipe-manager`로 불러서 **켠 프로젝트에서만 개발·디자인 요청에 스스로 시작**합니다. 스킬 구성은 프로젝트마다 한 번 고르고, 질문은 결정할 것이 남은 새 기능이나 디자인 작업에서만 합니다. 승인하시면 `CLAUDE.md`나 `AGENTS.md`에 짧은 규칙을 남겨서, 고른 스킬과 UX 원칙이 계속 적용됩니다.

설치한 뒤 프로젝트에서 이렇게 부릅니다.

```
/dev-recipe-manager
```

### 켜고 끄기

> [!IMPORTANT]
> **프로젝트마다 켜야 동작합니다(0.15.0부터).** 스킬을 부르면 "이 프로젝트에서 계속 쓸까요?"를 묻고, 승인하면 `.dev-recipe-manager/gate-on` 파일을 만듭니다. 이 파일이 없는 폴더에서는 훅이 아무것도 하지 않습니다. 말로 "켜 줘", "꺼 줘"라고 해도 되고, 파일을 커밋하면 다른 PC와 클라우드에서도 켜집니다(플러그인은 그곳에도 있어야 합니다). **0.14.0 이하에서 쓰던 프로젝트는 한 번 다시 켜야 합니다.** 켠 프로젝트의 순서는 질문 → 레시피와 스킬 선택 → 승인 → 설치 → 만들기입니다.

`CLAUDE.md`나 `AGENTS.md`는 고치지 않아도 되고, 고른 스킬을 다음 세션에도 기억시키고 싶을 때만 선택해서 남깁니다. **Codex**는 `codex plugin marketplace add iwasthomas/dev-recipe-manager`와 `codex plugin add dev-recipe-manager@dev-recipe-manager`로 설치하고, **`/hooks`에서 훅을 한 번 신뢰해야** 훅이 돕니다(업데이트로 스크립트가 바뀌면 다시 신뢰합니다).

<details>
<summary>훅이 보장하는 것과 한계</summary>
<br />

| 무엇 | 얼마나 보장되나 |
|---|---|
| 세션을 시작할 때 이 순서를 알려 주기 (훅) | 켠 프로젝트에서 매번 들어갑니다 |
| 프로젝트 파일을 처음 고치기 전에 멈추기 (훅) | 파일 편집 도구와 흔한 셸 쓰기(`>`, `tee`, `sed -i`, `cp`, `npm install` 등)는 막힙니다. 세션마다 처음 한 번 열어야 합니다. 분명한 수정은 에이전트가 확인 창 없이 열고(분명한지는 AI의 판단입니다), 그 밖의 작업은 승인이 필요합니다. Claude Code는 확인 창(권한 확인을 건너뛰는 모드에서도 뜹니다), Codex는 확인 창을 띄우는 훅 기능이 없어 **"승인" 한 단어로 답**해야 합니다 |
| 질문을 제대로 했는지 | **보장되지 않습니다.** AI의 판단입니다. 확인 창이 떴을 때 질문을 못 받았다면 거절하세요 |

훅이 막지 못하는 것: 스크립트나 프로그램이 안에서 쓰는 파일(`python build.py` 등), MCP 도구로 쓰는 파일, 같은 세션의 두 번째 작업. 훅이 없는 곳: 플러그인 없이 스킬 폴더만 복사한 경우, Muse, Claude Duet. 저장소 `.claude/settings.json`의 훅은 클라우드 프로젝트 스레드에서 실행되지 않습니다. Node가 필요합니다. 답할 사람이 없는 실행(`claude -p`, `codex exec`, 예약 작업)에서는 파일 수정이 거절되므로 `DEV_RECIPE_MANAGER_GATE=off`로 끄세요. 켠 폴더 안의 하위 폴더 하나만 끄려면 그곳에 `.dev-recipe-manager/gate-off` 파일을 만듭니다.

**Codex의 한계:** 열린 결정이 없어질 때까지 묻는 흐름은 Codex에서 확인되지 않았습니다. 시험은 `codex exec`(codex-cli 0.172.0, gpt-6-luna)로만 했고 대화형 Codex는 시험하지 않았습니다. 시험 세션의 Codex 기본 지침에는 멈춰서 묻기보다 가정하고 실행하는 쪽을 강하게 선호한다는 내용이 있었습니다. 이것이 가장 큰 원인이라고 추측하지만, 원인을 하나씩 떼어 시험하지는 않았습니다. 훅은 파일 쓰기를 막을 뿐 질문을 더 하게 만들지 못합니다. "추천대로 해 줘"는 남은 결정까지 맡기는 말로 읽힐 수 있으니 구체적으로 답하는 편이 낫습니다(이것도 추측에 따른 권장입니다).

</details>

## 써 보기

**요청 예시**

> /dev-recipe-manager 그날 데이트 코스랑 날씨에 맞는 옷을 추천해 주는 사이트나 앱을 만들 스킬 모음을 골라 줘. 설치는 내 승인을 받은 뒤에 해 줘.

켠 프로젝트에서는 명령 없이 "예약 기능 추가해 줘"처럼 말해도 시작합니다. "목차 간격을 더 넓혀"처럼 분명한 수정은 바로 고칩니다. 설정한 프로젝트에서 새 기능을 만들 때는 질문과 승인만 하고, 스킬 구성은 바꿀 때만 다시 고릅니다.

### 예시

<p align="center">
  <img src="assets/example-ko.svg" width="100%" alt="데이트 코스 앱 요청이 grill-me 질문, mini-app 레시피, 도구 네 개짜리 스킬 모음을 거쳐 승인을 받고, 설치한 뒤 PRD와 ROADMAP을 쓰는 예시" />
</p>

<p align="center">
  <a href="docs/examples/date-course-outfit.md">이 예시 전체 보기</a> · <a href="#동작-방식">동작 방식</a> · <a href="#레시피">레시피</a> · <a href="#설치">설치 방법</a>
</p>

## 왜 만들었나

에이전트용 스킬과 MCP 서버가 계속 늘고 있습니다. 디자인 생성기, 기획 절차, 코드 탐색기, 브라우저 도구까지 있습니다. 같은 일을 하겠다는 도구가 여럿이고, 어떤 것은 세션마다 자동으로 불러와지며, 훅을 설치하는 것도 있습니다. 매번 골라 쓰기 번거롭고, 서로 충돌하는 두 개를 같이 설치하기도 쉽습니다.

Dev Recipe Manager는 엄선한 목록 위에 얹는 스킬 하나입니다. 어떤 도구가 어떤 일을 맡는지, 그리고 언제 쓸 가치가 없는지 알고 있습니다.

## 동작 방식

**두 가지를 짐작해 한 번만 확인합니다.** 무엇을 만드는지(문서·초대장, 웹사이트, 앱·도구, 위젯, 기존 화면·코드, AI 에이전트)는 도구를 정하고, 어떻게 쓰는지(한 번 쓰고 끝, 내가 계속 씀, 남들도 계속 씀)는 단계의 무게를 정합니다. 한 번 쓰고 끝나는 것은 PRD 없이 바로 만듭니다.

**만들기 전에 묻습니다.** [grill-me](https://github.com/mattpocock/skills)로 이해가 맞을 때까지 묻습니다. 레시피의 갈림길 질문은 최소한이고 개수 제한은 없습니다. 모른다고 하신 것은 가정으로 보여 주고, 최종 추천에는 도구를 하나로 정해 이유와 함께 적습니다.

**목록 안에서만 고릅니다.** 목록에 없는 도구가 필요한 일이면 아무거나 추천하지 않고 목록에 없다고 말합니다. 도구 0개도 정답입니다. 부가세 계산기는 PRD도 플러그인도 없이 바로 만듭니다.

**PRD → ROADMAP → MVP 순서로 만듭니다.** 새 작업은 한 화면 분량의 PRD와 세 단계 로드맵(MVP, v1, 나중)부터 씁니다. 한 번 승인을 받으면 MVP만 만듭니다. 모르는 것은 추측하지 않고 열린 질문으로 남깁니다.

**디자인 생성기는 프로젝트당 하나입니다.** Hallmark로는 시안만 만들고, 마음에 들지 않으면 Hallmark를 빼고 Taste Skill(기본은 작은 판)로 같은 브리프에서 새로 만들자고 제안합니다. 있는 화면을 통째로 새로 뽑을 때도 같고, 화면을 다듬기 전에 지금 디자인을 직접 고르셨는지 먼저 묻습니다. 한 페이지에 둘을 같이 쓰지 않습니다.

**설정은 한 번만 합니다.** 설치가 끝나면 프로젝트의 `CLAUDE.md`나 `AGENTS.md`에 어떤 일에 어떤 스킬을 쓰는지와 UX 원칙·한국어 글쓰기 지침 문서의 위치를 짧게 남길지 묻습니다. 새 세션도 이 규칙을 읽으므로, 이 스킬을 부르지 않은 평소 요청에도 적용됩니다.

**한 저장소에 프로젝트가 여럿이면 폴더마다 레시피를 고릅니다.** 레시피의 스킬은 그 폴더에 설치하고, 폴더의 `CLAUDE.md`에 레시피 이름과 어떤 일에 어떤 스킬을 쓰는지 남깁니다. 최상위에는 이 스킬처럼 저장소 전체에 필요한 것만 둡니다.

**프로젝트와 함께 커집니다.** 신규 프로젝트는 가볍게 시작합니다. 코드가 커지면 읽기 전용 규모 점검(`scripts/project-check.mjs`)이 Serena, Understand Anything, Playwright, 보안 검토를 제안합니다.

**승인 뒤에 만들고, 설치는 그 전에 끝냅니다.** 이해한 내용과 쓸 스킬을 보여 주고 승인을 받은 뒤, 필요한 스킬을 모두 설치해 읽히는지 확인하고 시작합니다. 없는 스킬이 있으면 조용히 건너뛰지 않고 멈춥니다.

**단계마다 승인받습니다.** 설치, 훅, 전역 설정, 계정, API 키, 배포, 운영 환경 접근은 각각 따로 "예"를 받아야 합니다. 설치 명령은 출처 목록에서만 가져오고, 그 목록에는 명령마다 어디서, 언제 확인했는지 적혀 있습니다.

<details>
<summary>결과로 받는 것</summary>

<br />

| 항목 | 내용 |
|---|---|
| 브리프 | 결과물, 신규 여부, 규모, 민감 데이터, UI와 자료, 쓰는 사람과 장소, 플랫폼, 배포 위치 |
| 스킬 모음 | 도구별 역할과 상태(이미 있음, 설치 필요, 계정 필요, 확인 필요) |
| 단계 | 단계마다 복사해 쓰는 요청 문장과 "이럴 땐 이 도구" |
| 일부러 뺀 것 | 쓰지 않는 도구와 그 이유 |
| 승인 항목 | 설치, 키, 계정, 배포처럼 "예"가 필요한 모든 것 |
| 첫 단계 | 지금 바로 할 일 |

</details>

## 레시피

| 묶음 | 레시피 | 용도 |
|---|---|---|
| 앱 | `mini-app` | 화면 몇 개나 저장 기능이 있는 작은 앱, 기능이 많거나 내 파일을 바꾸는 작업 도구 |
| 앱 | `saas` | 계정, 사용자 데이터, 결제, 여러 사용자 |
| 웹사이트 | `landing-page` | 버튼 하나로 이끄는 한 페이지 |
| 웹사이트 | `website` | 공통 레이아웃을 쓰는 여러 페이지 |
| 아티팩트 | `document-artifact` | 한 원본으로 인쇄용 PDF와 모바일 웹을 함께 |
| 위젯 | `phone-widget` | iOS·Android 홈 화면 위젯 |
| 기존 코드 | `ui-redesign` · `motion-polish` · `legacy-project` · `debug-incident` · `bugfix-small` | 있는 것을 바꾸고, 파악하고, 고치기 |
| 에이전트 | `ai-agent` | 챗봇, 도구를 쓰는 에이전트, 자동화 |
| 없음 | `direct` | 작고 분명한 일은 바로 만들기 |

어느 레시피에도 맞지 않는 요청에는 가장 가까운 레시피를 제안하고, 목록으로 다룰 수 없는 부분을 그대로 알려 줍니다.

## 엄선한 도구 목록

| 역할 | 도구 |
|---|---|
| 요구사항 정리 | [grill-me / grilling](https://github.com/mattpocock/skills) |
| 계획, TDD, 디버깅 | [Superpowers](https://github.com/obra/superpowers) |
| 새 UI | [Hallmark](https://github.com/Nutlope/hallmark) 먼저, 다음은 [Taste Skill](https://github.com/Leonxlnx/taste-skill) |
| 기존 UI | 웹 화면 몇 개면 [Unslop](https://github.com/heydamir/unslop), 화면이 많거나 네이티브면 [Impeccable](https://github.com/pbakaus/impeccable) |
| 비슷한 서비스 조사, 시안 비교, 모션·인터랙션 완성도, 극단 데이터 검증 (생성기 아님) | [Emil Kowalski's skills](https://github.com/emilkowalski/skills) |
| 소비자 UX 원칙, 기획부터 마지막 점검까지 적용 (흐름, 다크패턴, 문구, 그래픽, 앱인토스 전용 층) | [앱인토스 UI/UX 가이드](https://developers-apps-in-toss.toss.im/design/consumer-ux-guide) · [토스 제품 원칙](https://toss.im/tossfeed/article/tossproductprinciples), `references/consumer-ux-principles.md`에 요약 |
| 한국어 글쓰기 지침 (긴 글을 쓸 때만 읽음) | [fluent-korean](https://github.com/snflkd/fluent-korean) (MIT), `references/fluent-korean.md`에 원문 포함 |
| 디자인 지침만 | [Frontend Design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) |
| 디자인 참고 데이터 (선택) | [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) |
| 스타일 참고 문서, 하나만 (특정 사이트를 말했는데 캡처가 없을 때) | [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) (MIT) |
| 디자인 시스템, 컴포넌트, 효과 | [Astryx](https://github.com/meta/astryx) · [21st MCP](https://github.com/21st-dev/magic-mcp) · [shadcn MCP](https://ui.shadcn.com/docs/mcp)와 [Magic UI](https://magicui.design)·[React Bits](https://github.com/DavidHDev/react-bits) 레지스트리 · [Magic UI MCP](https://github.com/magicuidesign/mcp) · [Hairline](https://github.com/lucasmarkes/hairline) |
| 코드 탐색, 구조 지도 | [Serena](https://github.com/oraios/serena) · [Understand Anything](https://github.com/KnowifyLab/Understand-Anything) |
| 문서 조회 | Context7 |
| 브라우저 확인, E2E | [Chrome DevTools MCP](https://github.com/ChromeDevTools/chrome-devtools-mcp) · Playwright |

이 저장소에는 위 도구가 하나도 들어 있지 않습니다. 참고 문서 두 개(소비자 UX 원칙, 한국어 글쓰기 지침)만 들어 있습니다. Dev Recipe Manager는 이름만 알려 주고, 승인을 받은 뒤 각 도구의 원래 출처에서 설치합니다. 도구별 라이선스, 훅, 데이터 수집 여부는 [`catalog/sources.md`](skills/dev-recipe-manager/catalog/sources.md)에 있습니다.

## 설치

Claude Code 안에서 실행합니다. 스킬 이름 앞에 `dev-recipe-manager:`가 붙어서 다른 스킬과 겹치지 않습니다.

```
/plugin marketplace add iwasthomas/dev-recipe-manager
/plugin install dev-recipe-manager@dev-recipe-manager
```

위 방법은 **모든 프로젝트**에 설치합니다(기본값이 user 범위). **한 프로젝트에만** 설치하려면 프로젝트 폴더의 터미널에서 실행하세요.

```bash
claude plugin marketplace add iwasthomas/dev-recipe-manager --scope project
claude plugin install dev-recipe-manager@dev-recipe-manager --scope project
```

이 설정은 프로젝트의 `.claude/settings.json`에 기록됩니다. 이 스킬은 입구 역할이라 전역에 두고, 추천받은 도구만 프로젝트별로 설치하는 것을 권합니다.

[mattpocock/skills](https://github.com/mattpocock/skills)의 grill-me가 설치돼 있으면 가장 잘 동작합니다. 없으면 이 스킬이 브리프 질문을 직접 합니다.

<details>
<summary>Claude Code, 플러그인 없이</summary>

<br />

`skills/dev-recipe-manager/`를 프로젝트의 `.claude/skills/`에 복사합니다. 모든 프로젝트에서 쓰려면 `~/.claude/skills/`에 복사합니다. `/dev-recipe-manager`로 부릅니다. 이 방법에는 훅이 없습니다.

</details>

<details>
<summary>Codex</summary>

<br />

`skills/dev-recipe-manager/`를 프로젝트의 `.agents/skills/`나 `~/.agents/skills/`에 복사합니다. `$dev-recipe-manager`로 부를 수 있고, 켠 프로젝트에서는 스스로 시작할 수 있습니다. 폴더를 복사하는 이 방법에는 훅이 없습니다. 훅까지 쓰려면 위의 `codex plugin` 명령으로 설치하세요.

</details>

<details>
<summary>Muse와 다른 에이전트</summary>

<br />

[`adapters/host-compatibility.md`](skills/dev-recipe-manager/adapters/host-compatibility.md)를 보세요. Muse는 `~/workspace/custom-skills`에서 스킬을 읽습니다. 스킬을 지원하지 않는 에이전트는 `SKILL.md`와 고른 레시피를 직접 붙여 넣어 쓸 수 있습니다.

</details>

<details>
<summary>Claude Duet</summary>

<br />

`skills/dev-recipe-manager/`를 ZIP으로 만들어 claude.ai에 올립니다. 계정에 올린 스킬은 Claude Duet에서도 보입니다. Duet에는 `/plugin` 명령이 없어서, 이 스킬은 스킬 모음 고르기와 PRD·ROADMAP 작성까지 하고, 설치가 필요한 도구는 claude.ai 설정에서 켜거나 올리라고 안내합니다. Anthropic 디렉터리에 있는 플러그인은 설치 카드를 띄우고, 누르는 건 사용자입니다. 훅은 쓸 수 없습니다. Duet에서 처음부터 끝까지 실행해 보지는 않았습니다. [호스트 표](skills/dev-recipe-manager/adapters/host-compatibility.md)를 보세요.

</details>

<details>
<summary>클라우드 세션과 Claude 앱</summary>

<br />

클라우드 세션(claude.ai/code, `claude --cloud`)은 내 PC가 아니라 저장소에서 시작합니다. 공식 문서 기준은 다음과 같습니다.

| 스킬을 둔 곳 | 클라우드 세션에서 |
|---|---|
| 내 PC (`~/.claude/skills`, `/plugin`으로 설치한 플러그인) | 안 보임 |
| 프로젝트 저장소 (`.claude/skills/`) | 보임 |
| 저장소의 하위 폴더 (`<폴더>/.claude/skills/`) | 그 폴더의 파일을 읽은 뒤에 보임. 프로젝트 스레드에서는 한 번 시험했을 때 보이지 않아, 그 폴더의 `CLAUDE.md`에 경로를 적어 둠 |
| 저장소 설정에 선언한 마켓플레이스 | 적용 안 됨 (Anthropic 호스팅 환경) |
| claude.ai 계정에서 켠 스킬·플러그인 | 보임 (세션 시작 때 동기화) |
| 저장소의 `.mcp.json`에 적은 MCP 서버 | 저장소 하나로 연 세션에서는 됨. 프로젝트 스레드에서는 안 됨 (claude.ai 커넥터 사용) |
| 저장소 설정에 적은 훅 | 프로젝트 스레드에서는 실행 안 됨 |

클라우드에서 쓰려면 `skills/dev-recipe-manager/`를 프로젝트 저장소의 `.claude/skills/dev-recipe-manager/`로 복사해 커밋하거나, 스킬 폴더를 ZIP으로 만들어 claude.ai에 올리세요. claude.ai 계정에서 플러그인으로 켜면 클라우드 세션에도 따라옵니다. 그 환경에서 확인 창이 뜨는지는 시험하지 않았습니다. 추천받은 도구도 마찬가지입니다. 클라우드에서도 작업한다고 말하면 양쪽에서 모두 되는 설치 방법을 고릅니다([`sources.md`](skills/dev-recipe-manager/catalog/sources.md)의 "PC and cloud").

클라우드 환경에는 Node 22가 깔려 있고 npm과 GitHub는 기본으로 허용됩니다. 다른 호스트가 필요한 도구는 환경 설정에 도메인을 추가하기 전까지 "Host not allowed"로 실패할 수 있습니다.

확인하지 못한 것: 저장소에 `enabledPlugins`만 적어 둔 경우 클라우드에서의 동작.

</details>

## 설치 전 주의사항

이미 설치해 둔 스킬이 이 스킬과 경쟁할 수 있습니다. 먼저 확인하세요.

- **디자인 생성기는 하나만 켜 두세요.** "새 UI를 만들어 줘"에 반응하는 스킬은 Hallmark 대신 실행될 수 있습니다. 특히 Anthropic의 `frontend-design` 플러그인은 설명이 거의 모든 UI 요청에 해당해서 자주 끼어듭니다. Hallmark를 쓰는 동안에는 이것과 다른 디자인 스킬을 꺼 두세요. 아니면 요청에 도구 이름을 적으면 됩니다. 예: "Hallmark로 …".
- **TDD·디버깅 스킬을 겹쳐 쓰지 마세요.** Superpowers와 mattpocock/skills에는 각각 테스트 우선 스킬과 디버깅 스킬이 있습니다. 한쪽만 고르세요. 둘 다 켜 두면 에이전트가 어느 쪽을 따를지 알 수 없습니다.
- **grill-me는 가능하면 켜 두세요.** 필수는 아니지만 권장합니다. Dev Recipe Manager는 mattpocock/skills의 `grilling` 스킬로 브리프 질문을 하고, 이 스킬은 질문마다 추천 답을 먼저 제시합니다. 없으면 이 스킬이 같은 질문을 한 번에 직접 묻습니다. 다만 질문 방식은 더 단순합니다.
- **Emil 스킬은 두 번째 생성기가 아니라 조사·시안·모션 도구입니다.** 전체를 설치하면 스킬 23개가 컨텍스트에 추가되고, `emil-design-eng`가 알아서 끼어들 수 있으니 요청에 Emil 스킬 이름을 적으세요.
- **훅을 확인하세요.** 일부 도구는 매 턴마다 실행되는 훅을 추가합니다. Taste Skill에는 Stop 훅이 있고, Hallmark는 편집 훅을 추가할 수 있습니다. Dev Recipe Manager는 설치 전에 훅을 보여 주고 따로 승인을 받습니다.
- **켜 둔 스킬은 적게 유지하세요.** 켜진 스킬은 세션 시작 때마다 이름과 설명이 컨텍스트에 들어갑니다. 자주 쓰지 않는 것은 꺼 두세요.
- **코딩 에이전트에서 쓰세요.** 일반 채팅 창에서는 설치 명령과 규모 점검 스크립트가 실행되지 않을 수 있습니다. Claude Code, Claude 앱의 Code 탭, Codex에서 쓰는 것을 지원합니다.

## 내 방식으로 바꾸기

`user-preferences.example.md`를 프로젝트 루트의 `.dev-recipe-manager/preferences.md`로 복사해서 고치고 커밋합니다. 쓰지 않을 도구, 디자인 생성기 순서, PRD·ROADMAP 단계 끄기, 규모 점검 기준값을 바꿀 수 있습니다. 프로젝트에 있는 파일은 플러그인을 업데이트해도 남고 클라우드 세션에서도 읽힙니다. `SKILL.md` 옆의 `user-preferences.md`는 스킬 폴더를 복사해 쓸 때만 쓸모가 있고, 프로젝트에 설정 파일이 없을 때만 읽힙니다.

## 상태

버전 0.16.0입니다. 게이트 훅은 단위 테스트(`tests/hooks/`)와, Claude Code 2.1.358과 Codex 0.172.0에 플러그인으로 설치해 가짜 모델 서버로 편집·셸 쓰기 차단과 열리는 방식을 확인했습니다. 실제 화면에서 확인 창을 누르는 것과 클라우드에서의 동작은 시험하지 않았습니다. 추천 단계는 대표 요청을 실제 에이전트에 보내 시험합니다(`tests/routing/`). 그렇게 실행한 것은 12개이고, 0.8.0의 `landing-effects`와 남은 레시피를 모두 덮도록 0.8.1에서 추가한 4개, 0.12.0에서 추가한 3개는 아직 에이전트가 스킬을 직접 따라 해 본 확인만 거쳤습니다. 비용이 들지 않는 정적 검사(`node tests/static/check.mjs`)는 `main`에 푸시할 때와 PR마다 실행됩니다. 버전 일치, 모든 레시피의 색인과 테스트 케이스, 레시피 절, 스킬 문서에 적힌 파일 경로, 규모 점검 스크립트를 확인하고, 확인한 지 90일이 넘은 출처는 경고합니다. Claude Code에서 처음부터 끝까지 시험한 것은 0.2.0이 마지막입니다. 그때 새 앱 요청이 grill-me, 레시피, 스킬 모음, PRD·ROADMAP까지 이어졌고, 아무것도 설치하지 않았습니다. Codex, Muse, Claude Duet 경로는 각 도구의 문서나 일부 확인을 바탕으로 했고, 아직 처음부터 끝까지 실행해 보지 않았습니다. 바뀐 내용은 [CHANGELOG](CHANGELOG.md)에 있습니다.

## 고지

이 프로젝트는 목록에 있는 도구의 제작자와 관계가 없고, 그들의 보증을 받지 않았습니다. 도구 이름은 각 소유자에게 있습니다. 설치 명령은 각 프로젝트의 공식 문서에서 가져왔고, 가져온 날짜를 `sources.md`에 적어 두었습니다. 설치 전에 출처를 확인하세요.

## 라이선스

[MIT](LICENSE). 이 저장소의 파일에만 적용되며, 추천하는 도구들에는 적용되지 않습니다. `references/fluent-korean.md`의 저작권은 snflkd(2026)에게 있고, 이 문서도 [MIT](skills/dev-recipe-manager/references/fluent-korean.LICENSE)입니다.
