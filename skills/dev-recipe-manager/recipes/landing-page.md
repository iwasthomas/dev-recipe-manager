# Recipe: Landing page
Group: Website
Use when: one page that introduces one product, event or shop and gets the visitor to press one button.
Done when: a deployed page and the plan document it was built from.

## Questions
1. 사진이나 그림이 화면의 중심인가요? 예 → Taste Skill · 아니요, 모름 → Hallmark
2. 방문자가 입력하는 것이 있나요 (신청, 문의)? 예 → a place to store it and `security-review` · 아니요, 모름 → none
3. 닮고 싶은 화면이 있나요? 캡처 → follow the capture · 사이트 이름 → `style-reference` · 없음, 모름 → the generator picks the direction
4. 스크롤이나 등장 효과가 필요한가요? 예 → Emil `animate` · 아니요, 모름 → none

## 스킬 모음
- 기본: Hallmark · Chrome DevTools MCP
- 상황별: Emil `animate` + `review-animations` (scroll or entrance motion; keep it restrained) · shadcn MCP with `@magicui` / `@react-bits` (animated text, backgrounds or sections; shadcn/ui projects, no account) · 21st MCP (a specific component is missing; needs an account) · Hairline (pointer-reactive line figures) · awesome-design-md, one document (the user names a site whose look they want and gives no capture; `../catalog/tool-catalog.md` § Style reference selection) · Taste Skill instead of Hallmark (photos or artwork lead the page)
- 상황별 규칙: `references/consumer-ux-principles.md` §1 and §3 (CTA honesty, copy, graphics)
- 안 씀: auth, database, Serena, Superpowers pipeline, a second design generator

## Steps
### 1. Plan · no tool
Prompt (ko):
> 코드는 아직 쓰지 말고 계획 문서부터 써 줘. 이 페이지를 볼 사람, 한 문장 가치, 방문자가 누를 버튼 하나, 섹션 순서, 출시 전에 확인할 것을 담아 줘. 모르는 내용은 지어내지 말고 질문으로 남겨 줘.

Point: Design and checks then work from the same brief; open questions stop invented copy.

### 2. Design · role `design-generator` · default **Hallmark**
Prompt (ko):
> Hallmark로 계획 문서대로 랜딩 페이지를 만들어 줘. 로고와 사진은 assets 폴더 것을 쓰고, 가격·날짜·고객 수처럼 문서에 없는 정보는 넣지 말고 자리만 표시해 줘.

Point: Hallmark refuses invented facts and lints its own output.
Use instead when: the user does not like the Hallmark draft, or photos or artwork lead the page → **Taste Skill** · the page already exists → `ui-redesign.md` with **Impeccable** · wants palette/font data first and Python is available → add **UI/UX Pro Max** as a reference only.

### 3. Optional extras
- A ready-made component or effect the brief names (animated text, a background, a section) → role `component-source`, picked by `../catalog/tool-catalog.md` § Component source selection: shadcn MCP with `@magicui` / `@react-bits` for a React page with shadcn/ui, Magic UI MCP without shadcn, 21st MCP if the user accepts an account, otherwise build it. Pick one. Custom scroll or entrance motion stays with Emil `animate`.
  Prompt (ko):
  > shadcn MCP로 @magicui와 @react-bits에서 <필요한 효과, 예: 히어로 제목이 한 글자씩 나타나는 효과> 후보를 세 개까지 찾아 줘. 각각 설치되는 파일과 추가되는 패키지, 라이선스를 보여 주고, 내가 고른 것만 추가해 줘. 디자인 생성기가 정한 색과 글꼴에 맞춰 고치고, 움직임 줄이기 설정에서는 멈추게 해 줘.
- Line figures that react to the pointer → role `motion-effect` (Hairline).

### 4. Check · role `browser-check` · default **Chrome DevTools MCP**
Prompt (ko):
> 개발 서버를 모바일 크기로 열어 Lighthouse 검사를 돌리고 접근성과 SEO 실패 항목을 고칠 순서대로 정리해 줘. 하나씩 고치고 다시 검사하되, 못 고친 항목은 이유와 함께 남겨 줘.

### 4b. Consumer UX check · role `consumer-ux-rules` · reference
Prompt (ko):
> CTA 라벨만 읽고 도착 화면이 예측되는지, 가격·조건이 보이는지, 가짜 긴급성이나 핵심 내용을 가리는 팝업이 없는지 확인하고 문제는 목록으로 보여 줘.

Point: checklist in `../references/consumer-ux-principles.md` §3.

### 5. Deploy · role `deployment`
Prompt (ko):
> 내가 고른 호스팅에 배포하고, 배포된 주소에서 버튼 링크와 이미지가 모두 열리는지 확인해 줘.

## Approval gates
Installing tools, 21st account/API key, each registry component before it is added, deploying.

## Avoid
Auth, database, Serena, Superpowers pipeline, more than one design generator.
