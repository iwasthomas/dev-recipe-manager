# Recipe index

Several projects in one repository: go through every step below once per folder, with that folder's brief. Folders do not share a recipe or an add-on limit. Skills the user already picked for a folder stay even above the limit; the limit is for what you add.

## Step 0: does this need a recipe at all?

Check in order. Stop at the first match.

| If the request is… | Use |
|---|---|
| Clear, small, new, one file (a calculator, a script) | `direct.md` (no tools; questions and a yes still apply) |
| A bug or typo with a known location, or a small fix that adds no new behaviour or screen (a new feature is never this, however small: go to Step 1) | `bugfix-small.md` |
| A failure or wrong behaviour whose cause is unknown | `debug-incident.md` |

## Step 1: what is made, and how it is used

Two separate guesses. **What is made** picks the recipe and its tools; **how it is used** sets how heavy the steps are. The words are the ones to use with the user.

| What is made | Brief says… | Recipe |
|---|---|---|
| 문서·초대장 | PDF, print, slides, invitation, leaflet, report, one-off microsite | `document-artifact.md` |
| 웹사이트 | One page for one product, event or shop | `landing-page.md` |
| 웹사이트 | Several pages with navigation and a shared layout | `website.md` |
| 앱·도구 | A tool with several screens, saved data or files to work on. Several must-have features, or it saves over the user's own files → its § Work tool | `mini-app.md` |
| 앱·도구 | Accounts, server-side user data, payments, several users | `saas.md` |
| 위젯 | A widget on the phone's home screen (iOS or Android) | `phone-widget.md` |
| 기존 화면·코드 | Better look or usability, same behaviour | `ui-redesign.md` |
| 기존 화면·코드 | Only the motion: transitions, bottom sheets, gestures, animations that feel wrong | `motion-polish.md` |
| 기존 화면·코드 | Understand, extend or refactor an unfamiliar codebase | `legacy-project.md` |
| AI 에이전트 | Chatbot, tool-using agent, several agents, scheduled automation | `ai-agent.md` |

| How it is used | Usually | Weight |
|---|---|---|
| **한 번 쓰고 끝** (one occasion, then nobody opens or edits it) | 문서·초대장 | Few decisions, so few questions. No PRD or ROADMAP, no variants, no project block: content list → design → check |
| **내가 계속 씀** | 앱·도구, 위젯, AI 에이전트 | PRD and ROADMAP; features in phases; each one tried with the user's real data or files |
| **남들도 계속 씀** | 웹사이트, anything with a login | As above, plus first-time and error screens, `security-review` when it takes in anyone's data, and who fixes and backs it up |

기존 화면·코드 has no weight to guess: it follows its recipe with a short change plan.

- If two recipes fit, pick the one closer to the deliverable and say why in one line. "아티팩트" says where it runs, not what it is: a tool published as an artifact is 앱·도구.
- **"Site or app"** (the user is open to either): unless a store release is required, start with a mobile-first web app in `mini-app` or `saas`. Store-published native apps are outside the curated list.
- **Login decides App recipes:** no accounts or server-side user data → `mini-app`; accounts or data shared between users → `saas`.
- **Also ask, for anything not used once:** "언제까지, 어느 정도로 만들까요?" In a hurry → no variants, MVP only. Default: no hurry.
- **Nothing fits** (for example a store-published mobile app, a desktop program or a game): offer the nearest recipe, list which of its steps still apply, and say plainly that the curated list has no tool for the rest. Do not recommend tools outside the list.

## Step 2: add-ons (at most two, or three when an outside API is involved)

Not counted: anything the recipe already lists in its 스킬 모음 box or steps, `consumer-ux-rules` and `korean-writing` (reference files that install nothing). `security-review` is never dropped for the limit. When more than the limit match, keep the rows nearest the top and name what was left out.

| Trigger | Add role |
|---|---|
| Login, personal or financial data, **location**, payments, uploads, public API | `security-review` |
| Data from an outside API (weather, maps, places, payments) | `docs-lookup` (Context7 if available) + API keys, quotas and costs listed as approval items in the ROADMAP phase that needs them |
| An AI or LLM feature inside the product (recommendations, generation, chat) | Borrow from `ai-agent.md` its failure tests (step 4) and cost cap (step 6), and send no personal data to the model unless approved |
| A concrete component or effect is missing (a section, animated text, an animated background) | `component-source`, picked by `tool-catalog.md` § Component source selection (shadcn MCP → Magic UI MCP → 21st MCP with an account → build it). Only when the brief names the piece |
| The user names a site or brand whose look they want and gives no screen capture | `style-reference` (awesome-design-md, one document): rules, step and prompt in `tool-catalog.md` § Style reference selection |
| The design calls for pointer-reactive line figures | `motion-effect` |
| Any UI screen or its copy, small edits included (not documents or phone widgets) | `consumer-ux-rules`: `consumer-ux-principles.md` §1 in every plan, design, build and fix prompt, §3 as the final check |
| The brief says the product ships as an 앱인토스 (Apps in Toss) mini-app | `consumer-ux-rules` §2 as well; ask once if unclear |
| The user works in Korean | `korean-writing`: on by default. One line in the project block; `fluent-korean.md` is read only for Korean prose of several paragraphs, not for chat replies or screen copy |
| The UI has transitions, drawers, menus or other motion to build or review | `motion-craft` (Emil `animate`, `review-animations`); an existing app with many animations → `improve-animations` first |
| Lists, names or counts come from users or an API (long text, empty, huge numbers) | `ui-stress-test` (Emil `break-ui`) |
| A web app mainly used on a phone (PWA, bottom sheet, full-screen layout) | `mobile-feel` (Emil `mobile-native`) |
| The user corrected the design several times in a session | `taste-memory`: tell them to run `/learn-taste` at the end (user-invoked only) |
| The user wants a ready design system and the stack fits | `design-system-library` |
| Hosting already chosen and deployment is in scope | `deployment` |

**"Look at it from the Toss UX point of view"** with no other goal: this is a review, not a recipe. Follow `consumer-ux-principles.md` §6, report the findings, and change nothing until asked.

## Step 3: size check (existing projects)

`../scripts/project-check.mjs` prints which tools the project's size and signals call for (Serena, Understand Anything, Playwright, security review, Impeccable `audit`). New projects start without them; the check recommends them once the project grows. Thresholds: `../user-preferences.example.md`.

Roles map to tools in `../catalog/tool-catalog.md`.
