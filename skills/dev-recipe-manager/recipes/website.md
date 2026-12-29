# Recipe: Website
Group: Website
Use when: several pages with navigation and a shared layout (company, portfolio, docs-style site).
Done when: deployed site, a locked design system file, checked key journeys.

## Questions
1. 사진이나 그림이 화면의 중심인가요? 예 → Taste Skill · 아니요, 모름 → Hallmark
2. 방문자가 입력하는 것이 있나요 (문의, 신청)? 예 → a place to store it and `security-review` · 아니요, 모름 → none
3. 앞으로 내용을 자주 바꾸나요? 예 → content in its own files, apart from the layout · 아니요, 모름 → in the pages
4. 닮고 싶은 화면이 있나요? 캡처 → follow the capture · 사이트 이름 → `style-reference` · 없음, 모름 → the generator picks the direction

## 스킬 모음
- 기본: Hallmark (with `design.md` lock) · Chrome DevTools MCP
- 상황별: Emil `animate` + `review-animations` (menus, drawers, page transitions) · `break-ui` (long titles, empty lists) · Playwright (maintained by a team) · Astryx (wants ready React components; changes the stack) · shadcn MCP with `@magicui` / `@react-bits` (a missing animated component or effect; shadcn/ui projects) · awesome-design-md, one document (the user names a site whose look they want and gives no capture; `../catalog/tool-catalog.md` § Style reference selection) · Taste Skill instead of Hallmark (portfolio or image-led site)
- 상황별 규칙: `references/consumer-ux-principles.md` §1 and §3
- 안 씀: auth/backend unless a feature needs it, a second design generator, Serena

## Steps
### 1. Plan · no tool
Prompt (ko):
> 코드 전에 사이트맵, 페이지별 목적, 방문자의 주요 이동 경로 2~3개, 필요한 콘텐츠 목록을 정리해 줘. 없는 콘텐츠는 질문으로 남겨 줘.

### 2. Design system · role `design-generator` · default **Hallmark**
Prompt (ko):
> Hallmark로 홈 페이지를 먼저 만들고, 마음에 들면 그 시스템을 design.md로 잠가 줘. 다른 페이지는 그 파일을 따라 만들어 줘.

Point: Locking the system after the first page keeps later pages consistent without a separate design tool.
Use instead when: the user does not like the Hallmark draft, or portfolio or image-led site → **Taste Skill** · an existing brand system to keep → **Impeccable** (`/impeccable document` then build) · wants ready design-system components in React → **Astryx** (changes the UI stack; ask first).

### 3. Build · no tool
Prompt (ko):
> 공통 레이아웃(헤더, 푸터, 내비게이션)을 먼저 만들고 페이지 템플릿을 거쳐 개별 페이지를 만들어 줘.

### 4. Check · role `browser-check` · default **Chrome DevTools MCP**
Prompt (ko):
> 모든 페이지를 모바일과 데스크톱 크기로 열어 깨진 링크, 콘솔 에러, 접근성 문제를 찾아 고쳐 줘. 주요 이동 경로는 직접 눌러 봐 줘.

Use instead when: the site will be maintained by a team → add Playwright tests for the key journeys.

### 4b. Consumer UX check · role `consumer-ux-rules` · reference
Prompt (ko):
> 내비게이션과 뒤로 가기가 예측대로 움직이는지, 이동을 막는 불필요한 팝업이 없는지, 그래픽이 내용 이해를 돕는지 확인하고 문제는 목록으로 보여 줘.

Point: checklist in `../references/consumer-ux-principles.md` §3.

### 5. Deploy · role `deployment`
Prompt (ko):
> 내가 고른 호스팅에 배포하고 배포 주소에서 모든 페이지가 열리는지 확인해 줘.

## Approval gates
Installing tools, introducing a design-system library, each registry component before it is added, deploying.

## Avoid
Auth/backend unless a feature needs it; a second design generator.
