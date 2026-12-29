# Recipe: Phone home-screen widget
Group: Widget
Use when: a widget on the iPhone or Android home screen that shows data at a glance (weather, schedule, a counter, a goal).
Done when: the widget builds and runs on a device or simulator in each size the brief named, its data and refresh logic are tested, and the user has checked the device checklist.

## Questions
1. iPhone인가요, 안드로이드인가요? Decides the framework in steps 2 to 5 · 모름 → ask which phone they carry
2. 보여 줄 내용은 어디에 있나요? 앱이나 웹 서비스 → `docs-lookup` for its API, key as an approval item · 직접 입력, 모름 → typed in and kept on the phone
3. 위젯을 담을 앱이 이미 있나요? 예 → add to it · 아니요, 모름 → a minimal host app first
4. 눌러서 바꾸는 것이 있나요? 예 → an interaction step and its tests · 아니요, 모름 → display only

## 스킬 모음
- 기본: Impeccable (native iOS/Android references) · Superpowers `test-driven-development`
- 상황별: Context7 (platform widget docs, if available on the host) · UI/UX Pro Max (`--stack swiftui` or `jetpack-compose`; needs Python)
- 안 씀: `consumer-ux-rules` (widgets skip it, per `../catalog/tool-catalog.md`) · Hallmark and Taste Skill (web pages only) · Chrome DevTools MCP and Playwright (no browser) · Serena, Understand Anything
- 목록에 없음: a device or simulator automation tool. Step 6 is a manual checklist.

## Steps
### 1. Widget brief · role `requirements-engine` · default **grilling** (continues the brief)
Skip when: the brief already answers every item below.
Prompt (ko):
> grilling으로 레시피 브리프에 이어서, 이미 정한 것은 다시 묻지 말고 위젯에 필요한 것만 물어 줘: 플랫폼(iOS/Android/둘 다), 위젯을 담을 앱이 이미 있는지, 보여 줄 데이터와 그 출처·인증 방식, 갱신 주기, 위젯 크기, 눌렀을 때 열릴 화면.

Point: A home-screen widget lives inside a host app and cannot refresh whenever it likes; the data source and refresh rate decide the whole design.

### 2. Platform rules · role `docs-lookup` · default **official platform docs** (Context7 if available)
Prompt (ko):
> 대상 플랫폼의 현재 공식 문서로 홈 화면 위젯을 만드는 방법을 확인해 줘. 필요한 확장(target)과 UI 프레임워크, 지원 크기, 갱신 횟수 제한, 앱과 위젯이 데이터를 공유하는 방법을 정리하고, 문서에서 확인 못 한 것은 따로 표시해 줘.

Point: Widgets usually need a native extension (for example WidgetKit with SwiftUI on iOS, an App Widget or Jetpack Glance on Android). Confirm it in the docs instead of assuming, because the rules change between OS versions.

### 3. Design · role `design-generator` · default **Impeccable** (native)
Prompt (ko):
> Impeccable로 이 위젯을 <iOS/Android> 네이티브 기준으로 설계해 줘. 크기별로 보여 줄 정보의 우선순위를 정하고, 한눈에 읽히는지, 다크 모드와 글자 크기 확대에서도 괜찮은지 봐 줘. 내가 주지 않은 데이터 값은 지어내지 말고 예시라고 표시해 줘.

Use instead when: Python is available and you want stack-specific rules → add UI/UX Pro Max (`--stack swiftui` or `--stack jetpack-compose`) as a reference only.

### 4. Data and refresh logic · Superpowers `test-driven-development`
Prompt (ko):
> 위젯 화면과 분리해서, 데이터를 가져와 위젯용 값으로 바꾸는 부분과 다음 갱신 시점을 정하는 부분을 테스트부터 써서 만들어 줘. 네트워크 실패, 빈 데이터, 오래된 데이터일 때 무엇을 보여 줄지도 테스트에 넣어 줘.

Point: Widget UI is hard to test automatically; the logic behind it is not. Keep the logic separate so most behaviour is covered by tests.

### 5. Build and audit · Impeccable `audit` (native)
Prompt (ko):
> 위젯 UI를 구현한 뒤 Impeccable audit을 네이티브 기준으로 돌려서 접근성, 크기별 잘림, 대비 문제를 고칠 순서대로 정리해 줘.

### 6. Device check · no tool (manual)
Prompt (ko):
> 내가 실제 기기나 시뮬레이터에서 확인할 체크리스트를 만들어 줘: 위젯 추가, 크기별 표시, 다크 모드, 글자 크기 최대, 네트워크를 끈 상태, 오랜 시간 뒤 갱신, 눌렀을 때 열리는 화면.

Point: The curated list has no device automation tool, so this step is the user's.

## Approval gates
Developer accounts and signing (Apple Developer Program, Google Play Console), API keys for the data source, location or other permissions the widget asks for, publishing to a store.

## Avoid
Web design generators, browser tools, building the host app's other features before the widget works.

## Example
"아이폰 홈 화면에 오늘 날씨와 우산 필요 여부를 보여 주는 위젯" → this recipe. Brief fields to settle: 날씨 데이터 출처와 키, 위치 권한, 갱신 주기, 위젯 크기, 담을 앱이 있는지.
