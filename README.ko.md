[English](README.md) · **한국어**

# Dev Recipe Manager

**만들고 싶은 걸 말하면, 쓸 스킬은 에이전트가 고릅니다.**

에이전트용 스킬과 MCP 서버가 많아졌습니다. 디자인 생성기, 기획 절차, 코드 탐색기, 브라우저 도구까지 다양합니다. 그런데 같은 일을 하겠다는 스킬이 여럿이고, 일부는 세션마다 자동으로 불러와지며, 훅을 설치하는 것도 있습니다.

Dev Recipe Manager는 이런 도구 중 **엄선한 목록** 위에 얹는 스킬 하나입니다. 만들 결과물을 말하면 질문 몇 개로 범위를 좁히고, 레시피를 고른 뒤, 필요한 만큼만 묶은 스킬 모음을 줍니다. 단계마다 그대로 복사해 쓰는 요청 문장도 함께 줍니다.

설치, 연결, 배포는 그 작업 하나하나에 "예"라고 답하기 전에는 하지 않습니다.

```
"그날 데이트 코스랑 날씨에 맞는 옷을 추천해 주는 사이트나 어플을 만들려고 해."
        │
        ▼
 grill-me ──► 레시피 브리프    웹 또는 앱? 로그인? 위치 정보? 어떤 데이터 API?
        │
        ▼
 레시피 ────► mini-app + 보안 검토(위치 정보) + 문서 조회(날씨·장소 API)
        │
        ▼
 스킬 모음 ─► Hallmark · Superpowers · Context7 · Chrome DevTools MCP
              일부러 뺀 것: Serena, Understand Anything (신규 프로젝트)
        │
        ▼
 PRD.md → ROADMAP.md (MVP / v1 / 나중) → "확정하고 MVP부터 시작할까요?"
```

이 예시를 처음부터 끝까지 따라간 기록은 [`docs/examples/date-course-outfit.md`](docs/examples/date-course-outfit.md)에 있습니다.

## 하는 일

- **질문은 한 번에 끝냅니다.** [grill-me](https://github.com/mattpocock/skills)로 짧은 브리프를 채웁니다. 무엇을 만드는지, 신규인지 기존인지, 민감 데이터가 있는지, UI 비중, 플랫폼을 묻습니다. 이후 단계는 같은 질문을 다시 하지 않습니다.
- **정해진 목록에서만 고릅니다.** 목록에 없는 도구는 아무거나 추천하지 않고, 목록에 없다고 말합니다.
- **도구 0개도 정답입니다.** 부가세 계산기 같은 작은 작업은 PRD도 플러그인도 없이 바로 만듭니다.
- **PRD → ROADMAP → MVP 순서로 만듭니다.** 새 작업은 한 화면 분량의 PRD와 세 단계 로드맵부터 쓰고, 한 번 승인을 받은 뒤 MVP만 만듭니다.
- **디자인 생성기는 프로젝트당 하나만 씁니다.** Hallmark로 첫 시안을 만들고, 마음에 들지 않으면 Taste Skill로 바꾸자고 제안합니다. 한 페이지에 둘을 같이 쓰지 않습니다.
- **프로젝트와 함께 커집니다.** 신규 프로젝트는 가볍게 시작합니다. 코드가 커지면 읽기 전용 규모 점검(`scripts/project-check.mjs`)이 Serena, Understand Anything, Playwright, 보안 검토를 제안합니다.
- **모든 곳에 승인 단계가 있습니다.** 설치, 훅, 전역 설정, 계정, API 키, 배포, 운영 환경 접근은 각각 따로 승인받습니다. 설치 명령은 출처 목록에서만 가져오고, 그 목록에는 명령마다 어디서, 언제 확인했는지 적혀 있습니다.

## 레시피

| 묶음 | 레시피 | 용도 |
|---|---|---|
| 앱 | `mini-app` | 화면 몇 개나 저장 기능이 있는 작은 도구 |
| 앱 | `saas` | 계정, 사용자 데이터, 결제, 여러 사용자 |
| 웹사이트 | `landing-page` | 버튼 하나로 이끄는 한 페이지 |
| 웹사이트 | `website` | 공통 레이아웃을 쓰는 여러 페이지 |
| 아티팩트 | `document-artifact` | 한 원본으로 인쇄용 PDF와 모바일 웹을 함께 |
| 위젯 | `phone-widget` | iOS·Android 홈 화면 위젯 |
| 기존 코드 | `ui-redesign` · `legacy-project` · `debug-incident` · `bugfix-small` | 있는 것을 바꾸고, 파악하고, 고치기 |
| 에이전트 | `ai-agent` | 챗봇, 도구를 쓰는 에이전트, 자동화 |
| 없음 | `direct` | 작고 분명한 일은 바로 만들기 |

어느 레시피에도 맞지 않는 요청에는 가장 가까운 레시피를 제안하고, 목록으로 다룰 수 없는 부분을 그대로 알려 줍니다.

## 엄선한 도구 목록

| 역할 | 도구 |
|---|---|
| 요구사항 정리 | [grill-me / grilling](https://github.com/mattpocock/skills) |
| 계획, TDD, 디버깅 | [Superpowers](https://github.com/obra/superpowers) |
| 디자인 (새로 만들기) | [Hallmark](https://github.com/Nutlope/hallmark) → [Taste Skill](https://github.com/Leonxlnx/taste-skill) |
| 디자인 (기존 UI, 네이티브 화면) | [Impeccable](https://github.com/pbakaus/impeccable) |
| 디자인 (지침만) | [Frontend Design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) |
| 디자인 참고 데이터 (선택) | [UI/UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) |
| 디자인 시스템 / 컴포넌트 / 효과 | [Astryx](https://github.com/meta/astryx) · [21st MCP](https://github.com/21st-dev/magic-mcp) · [Hairline](https://github.com/lucasmarkes/hairline) |
| 코드 탐색 / 구조 지도 | [Serena](https://github.com/oraios/serena) · [Understand Anything](https://github.com/KnowifyLab/Understand-Anything) |
| 문서 조회 | Context7 |
| 브라우저 확인 / E2E | [Chrome DevTools MCP](https://github.com/ChromeDevTools/chrome-devtools-mcp) · Playwright |

이 저장소에는 위 도구가 하나도 들어 있지 않습니다. Dev Recipe Manager는 이름만 알려 주고, 승인을 받은 뒤 각 도구의 원래 출처에서 설치합니다. 도구별 라이선스, 훅, 데이터 수집 여부는 [`catalog/sources.md`](skills/dev-recipe-manager/catalog/sources.md)에 정리했습니다.

## 설치

**Claude Code (플러그인)**
```
/plugin marketplace add iwasthomas/dev-recipe-manager
/plugin install dev-recipe-manager@dev-recipe-manager
```

**Claude Code / Codex (스킬 폴더 복사)**
- Claude Code: `skills/dev-recipe-manager/`를 프로젝트의 `.claude/skills/`에 복사합니다. 모든 프로젝트에서 쓰려면 `~/.claude/skills/`에 복사합니다.
- Codex: `.agents/skills/`(또는 `~/.agents/skills/`)에 복사합니다.

**다른 에이전트**
[`adapters/host-compatibility.md`](skills/dev-recipe-manager/adapters/host-compatibility.md)를 보세요. Muse를 지원하고, 스킬을 지원하지 않는 환경에서는 수동 방식으로 쓸 수 있습니다.

grill-me([mattpocock/skills](https://github.com/mattpocock/skills))가 설치돼 있으면 가장 잘 동작합니다. 없으면 이 스킬이 브리프 질문을 직접 합니다.

## 써 보기

```
Dev Recipe Manager로 [만들고 싶은 것]을 만들 스킬 모음을 골라 줘. 설치는 내 승인을 받은 뒤에 해 줘.
```

## 내 방식으로 바꾸기

`user-preferences.example.md`를 `SKILL.md` 옆에 `user-preferences.md`로 복사해서 고치면 됩니다. 바꿀 수 있는 것은 이렇습니다.
- 쓰지 않을 도구
- 디자인 생성기 순서
- PRD·ROADMAP 단계 끄기
- 규모 점검 기준값

## 상태

`v0.2.0`입니다. Claude Code에서 처음부터 끝까지 시험했습니다. 새 앱 요청이 grill-me, 레시피, 스킬 모음, PRD·ROADMAP까지 이어졌고, 아무것도 설치하지 않았습니다. Codex와 Muse의 설치 경로는 각 도구의 문서를 따른 것이고, 아직 실제로 실행해 보지는 않았습니다. 바뀐 내용은 [`CHANGELOG.md`](CHANGELOG.md)에 있습니다.

## 고지

이 프로젝트는 목록에 있는 도구의 제작자와 관계가 없고, 그들의 보증을 받지 않았습니다. 도구 이름은 각 소유자에게 있습니다. 설치 명령은 각 프로젝트의 공식 문서에서 가져왔고, 가져온 날짜를 `sources.md`에 적어 두었습니다. 설치 전에 출처를 확인하세요.

## 라이선스

[MIT](LICENSE). 이 저장소에 있는 파일에만 적용되며, 추천하는 도구들에는 적용되지 않습니다.
