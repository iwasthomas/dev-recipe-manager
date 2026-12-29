# Recipe: Document and artifact (print and web)
Group: Artifact
Use when: leaflet, invitation, brochure, report, slides, microsite or interactive document, especially when one content needs both a print PDF and a mobile web version.
Done when: the print-ready PDF and/or web version, checked against the printer's or platform's spec.

## Questions
1. 사진이나 그림이 화면의 중심인가요? 예 → Taste Skill · 아니요, 모름 → Hallmark
2. 닮고 싶은 화면이 있나요? 캡처 → follow the capture · 사이트 이름 → `style-reference` · 없음, 모름 → the generator picks the direction

Assume without asking: print only if the request says so · older readers too (large type, high contrast) · nothing for readers to fill in. Something to fill in (attendance, a guestbook) needs a place to store it and `security-review`.

## 스킬 모음
- 기본: Hallmark (or Taste Skill for image-led print) · Chrome DevTools MCP
- 상황별: awesome-design-md, one document (the user names a site whose look they want and gives no capture; `../catalog/tool-catalog.md` § Style reference selection) · Playwright (PDF regenerated automatically) · Frontend Design (host cannot run Node)
- 안 씀: PRD and ROADMAP, app infrastructure, accounts, E2E suites, Serena, Understand Anything

## Steps
### 1. Spec · no tool
Prompt (ko):
> 만들기 전에 대화에 짧게 정리해 줘: 받는 사람, 들어갈 문구와 사진 목록, 웹이면 공개 범위, 인쇄하면 판형(mm)·도련(보통 3mm)·인쇄소가 요구하는 PDF 규격. 모르는 것은 자리만 표시해 줘. 문서 파일은 만들지 마.

Point: Print specs decide the layout grid; asking the printer first avoids a re-layout.

### 2. One source · no tool
Skip when: only a print version or only a screen version → build it in step 3.
Prompt (ko):
> 하나의 HTML/CSS로 만들고, 인쇄용은 @page와 print 스타일로 판형·도련·여백을 잡고, 화면용은 모바일 우선으로 반응형으로 만들어 줘. 문구는 한 곳에만 두어 두 버전이 어긋나지 않게 해 줘.

Point: Two separate files drift apart after the first correction.

### 3. Design · role `design-generator` · default **Hallmark**
Skip when: the user provides a finished design or template.
Prompt (ko):
> Hallmark로 이 문서의 분위기에 맞는 방향을 골라 디자인해 줘. 내가 주지 않은 이름, 날짜, 장소, 사진은 넣지 말고 자리만 표시해 줘.

Use instead when: the user does not like the Hallmark draft, or photos or artwork lead the piece (poster, invitation with photos) → **Taste Skill** · the host cannot run Node → **Frontend Design**.

### 4. Fonts · no tool
Prompt (ko):
> 사용할 한글 글꼴의 라이선스가 인쇄와 웹 배포를 모두 허용하는지 확인하고, PDF에는 글꼴을 포함(임베드)해 줘.

### 5. Export and check · role `browser-check` · default **Chrome DevTools MCP**
Prompt (ko):
> 브라우저 인쇄로 PDF를 만들고, 페이지 수, 잘림, 도련, 글꼴 포함 여부를 확인해 줘. 웹 버전은 모바일 크기로 열어 확인해 줘.

Use instead when: PDF must be regenerated automatically → Playwright `page.pdf()` in a script.

## Approval gates
Publishing the web version (default: unlisted or private for personal events), sending files to a printer, using personal photos in any external service.

## Avoid
App infrastructure, accounts, E2E suites, invented details.

## Example
"상견례 리플릿, 인쇄용 PDF + 모바일 웹" → this recipe. Ask: 판형과 인쇄소 규격, 들어갈 가족 정보 범위, 웹 공개 여부.
