# Consumer UX principles

Principles for UI screens and their copy, down to a one-line change: applied while planning and building, then checked at the end. It is a reference, not a tool: nothing is installed.

**Scope tags.** `[전체]` applies to every UI. `[앱인토스]` applies only when the brief says the product ships as an 앱인토스 (Apps in Toss) mini-app; never to other projects.
**Basis tag.** `일반 의견` is this package's own advice: no listed source states it. Say so when citing it.
**Strength tags.** `필수` is an Apps in Toss review or policy rule (the page says failing it means the review is not approved). `권장` is general good practice.

- Source: Apps in Toss UI/UX guide, `developers-apps-in-toss.toss.im/design/consumer-ux-guide` (Markdown copy: same URL plus `.md`). Last confirmed 2026-12-20, paraphrased, not copied.
- Source of §1.6: Toss product principles, `toss.im/tossfeed/article/tossproductprinciples` (published 2025-09-17, read 2026-12-23, paraphrased; two images on the page were not read).
- Sources of §1.7 (read 2026-12-25): TDS BottomCTA, `tossmini-docs.toss.im/tds-mobile/components/BottomCTA/check-first/` · Apple HIG Buttons and Layout · WCAG 2.2 SC 2.5.8 and 2.4.11 · Android accessibility help (touch target size) · WebKit "Designing Websites for iPhone X" · Chrome "viewport resize behavior". Read partly through a summarising fetch tool, so check the wording before quoting.
- The project's own rules win. Its screen, UX, copy, voice and style rules are never replaced by this file.
- The page shows no last-updated date or version, so "last confirmed" is the date this file was checked against it. Every claim in this file was re-checked against the Markdown copy on 2026-12-20. The docs index also lists a 서비스 오픈 정책 that is revised from time to time (its URL looked broken): `확인 필요`.
- Anything not on those pages and not tagged `일반 의견` is `확인 필요`. Re-read the page before an 앱인토스 submission; SDK, console and asset URLs change.

## 1. General principles `[전체]`

### 1.1 Dark patterns and user control
| Rule | 강도 |
|---|---|
| No ad, promo or consent sheet covers the screen when the user enters (a notification-consent sheet counts) | 필수 in 앱인토스, 권장 elsewhere |
| Back or leave is never blocked by a consent, subscription or purchase prompt | 필수 in 앱인토스, 권장 elsewhere |
| Every prompt has a reasonable way out: decline, close, later | 필수 in 앱인토스, 권장 elsewhere |
| No ad or promo appears where the user expected the result of their action (surprise full-screen ad) | 필수 in 앱인토스, 권장 elsewhere |
| No guilt, fear or pleading in copy or graphics; no fake urgency or countdowns | 권장 (pleading graphics are a dark pattern in 앱인토스) |

### 1.2 CTA and predictable results
- The label alone tells the user what happens next; it does not repeat what the screen already says, and it is not vague. `필수` in 앱인토스, `권장` elsewhere.
- No exaggerated or duplicated sub-text above the CTA. 권장.
- Destructive, paid or sensitive actions state result, cost and impact before the user commits. 권장.

### 1.3 Copy
- Short, clear, fits the context. Active voice by default; passive is fine for service end or expiry, effects on the user (연체, 해지, 적용) and reassurance. 권장.
- Positive phrasing by default ("~하면 할 수 있어요"); negative sentences are right when policy blocks something (give the reason) or when naming exactly which feature is unavailable. 권장.
- A dialog's dismiss button reads "닫기", not "취소", unless it really cancels the user's task. 권장.
- Errors say cause, effect and what the user can do next. 권장.
- Avoid stacked honorifics and noun+noun chains. 권장.
- Korean copy uses 해요체 by default ("돼요", not "되어요"). 권장; 필수 in 앱인토스 (§2). This file extends the 앱인토스 rule to other projects as a default; the project's own tone wins.

### 1.4 Graphics and hierarchy
- Graphics explain; they do not decorate. Size follows information density; one core graphic per screen. 권장.
- Graphics never hide key information or push it below the fold, and never outshine text or the CTA. 권장.
- No meaningless particles or heavy gradients. Show the true situation: no error icon without an error, no spinner when nothing loads. 권장.
- Icons that illustrate a screen or a list item: 24 to 40 px by default (the picture, not the tap area: §1.7). 권장; 필수 in 앱인토스 (§2). Extended from the 앱인토스 rule the same way; the project's design system wins. Toss's own icons stay 앱인토스 only.
- Own graphics: clean, high resolution, readable in light and dark mode. 권장.
- Motion has a purpose and never delays or blocks the CTA (see §4).

### 1.5 Resolution `[전체]` 권장
One logical resolution, scaled; 1x and 2x assets (3x only where quality is critical); test on 3 to 5 devices: different aspect ratios, one large safe area, one small screen. No per-device layouts.

### 1.6 Flow and scope `[전체]` 권장
The ten Toss product principles. They decide what to build and in what order, so use them from the plan on.

| Principle | Do |
|---|---|
| Casual Concept | Explain in everyday words; no internal or technical terms |
| Simple Policy | Keep the rules behind the product simple; a polished screen cannot hide complicated rules |
| Value First | Show what the user gets before asking for sign-up, permission or input |
| Clear Action | The next action is obvious without reading |
| Context Based | Finish the task where it started; the whole journey connects, with no detours or forced steps |
| Easy to Answer | Every question can be answered within three seconds; fill in defaults and recommendations, fetch what the user cannot recall. Three easy questions beat one hard one; none is best |
| Explain Why | Say why an input, permission or step is needed |
| One Thing | One core message per screen |
| No More Loading | Remove waiting by changing the flow, the policy or the technology |
| Minimum Features | A new feature is the last resort; leave it out of the MVP unless the core flow needs it |

### 1.7 Phone screen layout `[전체]` 권장
For phone-width screens.

| Rule | Basis |
|---|---|
| Task screens (form, step, confirm, pay): the main button sits at the bottom, full width, and stays there while the content scrolls | TDS BottomCTA; use outside Toss: 일반 의견 |
| Controls used often, and the close button of a sheet or dialog, sit where the thumb reaches: the lower part of the screen, clear of the very edge | 일반 의견 (evidence is mixed: some touch studies favour the middle of the screen) |
| One visually primary button per screen | 일반 의견; stricter than Apple HIG (one or two) |
| First screen: do not stack several buttons at the bottom. Keep one; move the rest into the content, a text link or a menu | 일반 의견 |
| Two buttons side by side at the bottom only for a real either/or choice, told apart by style, not size | Apple HIG (style, not size); limit: 일반 의견 |
| Fewer buttons never means hiding decline, close or back | §1.1 |
| Add the bottom safe area to the bar's normal padding (`env(safe-area-inset-bottom)`, needs `viewport-fit=cover`) | WebKit, TDS |
| With the keyboard open, the focused field and the main button stay visible or reachable by scrolling | TDS, Chrome |
| A fixed bar covers nothing: pad the page end by its height and set `scroll-padding-bottom` | WCAG 2.4.11 (focus); page end: 일반 의견 |
| Tap areas at least 44x44 CSS px, with space between; a 24 px icon still needs the larger area | Apple, Android (48 dp, 8 dp apart); px mapping: 일반 의견 |

Do not fix a button to the bottom when (일반 의견): the page is for reading · the first screen is led by content (invitation, portfolio, gallery) · the layout is desktop width · there is no single main action.

## 2. Apps in Toss only `[앱인토스]`
Apply only after the brief says 앱인토스. Check the project's SDK version first.

| Area | Rule | 강도 |
|---|---|---|
| Logo | 600x600 px, square, sharp corners, background required and visible in light and dark; fill the area if the logo has its own background; upload in the console | 필수 |
| Brand name | Korean recommended (예: "토스", not "Toss"); enter it in the console | 필수 (name) / 권장 (Korean) |
| SDK config | 2.x: `brand.icon` and `brand.displayName` in `granite.config.ts` (React Native: inside `appsInToss`). 3.x: `brand` has neither field, do not add them | 필수; version differs |
| Distinct from Toss | The service must be clearly distinguishable from Toss | 필수 |
| Navigation bar | Use the 앱인토스 component; game and non-game guides exist. The page lists them as plain text with no link, so their content is unread: `확인 필요`. Pointers from the docs index (`llms.txt`, not read): `/documentation/common/navigationbar.md`, launch checklists `/checklist/app-game.md` and `/checklist/app-nongame.md` | 필수 |
| Tab bar | Optional. If used: Toss floating style, 2 to 5 tabs, never a look-alike of Toss's own bottom tab | 필수 |
| Tone | All copy in 해요체; "돼요", not "되어요". "시나요?" only for the user's own context, self-judgement or surveys | 필수 |
| Toss graphic assets | Toss icons, emoji and 토스트 images are Toss IP: only inside the 앱인토스 service UI and its promotion; never in logos or thumbnails, never reused elsewhere. Do not copy them into other projects | 필수 |
| Icons | 24 to 40 px, one at a time; mockups used as provided (no crop, recolour, distortion) | 필수 |
| 토스트 images | Need Toss design-team approval (about one day); 3D or animation only from Toss-provided modules | 필수 |
| Resolution | Portrait about 360x640 to 420x740 (landscape 640x360 to 740x420). Game mini-apps are full screen: no margins, no letterboxing on rotation, safe areas for notch and Dynamic Island | 필수 for games, 권장 otherwise |

## 3. Review checklist
Run at the end of every UI recipe, separately from the browser check and from motion review.

General `[전체]`
- [ ] Each screen has one core message, and its questions can be answered in about three seconds, with defaults filled in.
- [ ] The user sees the value, and the reason, before being asked for sign-up, permission or input.
- [ ] First entry: no unrequested popup or permission prompt blocks the main task.
- [ ] Back, close, decline, cancel and retry paths work.
- [ ] Each primary CTA's result can be predicted from its label.
- [ ] Empty, error and limited states say what to do next; long text and small screens still read clearly.
- [ ] Paid, destructive or sensitive actions show result and cost first.
- [ ] No fake urgency, hidden conditions or guilt copy.
- [ ] Phone: a task screen has one main button at the bottom; frequent controls and close are within thumb reach; the first screen does not stack buttons at the bottom.
- [ ] Phone: a fixed bar clears the safe area, hides no content, and works with the keyboard open; tap areas are at least 44x44 px.
- [ ] Korean copy is 해요체 and icons are 24 to 40 px, unless the project has its own rule.

Per recipe: SaaS: plans, add-ons, cancellation, account deletion and data export are not hidden or pre-selected against the user. Landing page: the CTA names the real destination, price and conditions are visible, no fake countdown. Website: navigation and back behave predictably, no needless interstitials. Redesign: no close, decline or cancel path got hidden for looks.

앱인토스 `[앱인토스]`
- [ ] SDK version noted and `brand` set the way that version needs.
- [ ] Logo, brand name, navigation bar and tab bar match the page; open questions marked `확인 필요`.
- [ ] Copy is 해요체; Toss assets used only inside the service.

## 4. Motion versus these principles
Emil's skills judge motion quality; this file judges user control and clarity. Run both, never merged. When they conflict, user understanding, control and accessibility win:
- No decorative motion by default; motion never delays the CTA or blocks input.
- Back, close and interruption stay possible during any animation (`interrupt-ui` is outside the curated subset; ask before using it).
- Respect `prefers-reduced-motion`. Remove motion that drops frames or has no clear meaning.

## 5. Role split
| Tool or file | Does | Does not |
|---|---|---|
| Hallmark, Taste Skill | Generate new UI (one per project) | Define consumer UX policy |
| Impeccable, Unslop | Critique and improve existing UI | Force 앱인토스 rules on other products |
| UI/UX Pro Max | Reference data | Generate or set policy |
| Emil's skills | Motion, interaction, mobile feel, edge-case data | Replace the dark-pattern check |
| This file | Dark patterns, CTA, copy, graphics, 앱인토스 rules | Impose a visual style or a brand's voice |
| Chrome DevTools MCP, Playwright | Verify real behaviour | Define policy |

## 6. How the agent uses this file
- Load it for requests that build, change or review a UI screen or its copy, small edits included. Read §2 only for 앱인토스.
- **Plan:** use §1.6 to cut the MVP scope and the screen list.
- **Design and build:** follow §1. Put the file's full path in every design, build and fix prompt, so the rules still apply when the user pastes the prompt into another session. For everyday requests that never mention this skill, the block that `dev-recipe-manager` leaves in the project's instruction file points here.
- **Before done:** run the §3 checklist as its own step.
- **When reviewing a screen:** read the source page first (links at the top) and cite the rule behind each finding. Mark a finding the source does not cover as "일반 의견". If the page cannot be opened, say so, judge by this file and give its "last confirmed" date.
- If unsure about the platform, ask once: "앱인토스 미니앱으로 낼 건가요?"
