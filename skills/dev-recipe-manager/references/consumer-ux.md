# Consumer UX rules

Rules for any screen that ordinary people use. Two layers, so Toss-specific rules do not leak into other projects.

- **Layer A: general.** Apply to every project with a consumer-facing UI (`mini-app`, `saas`, `landing-page`, `website`, `ui-redesign`).
- **Layer B: Apps in Toss (앱인토스) only.** Apply only when the brief says the product is an 앱인토스 mini-app. Never apply to other projects.

Source: Apps in Toss "UI/UX 가이드" (`developers-apps-in-toss.toss.im/design/consumer-ux-guide`), read in full 2026-12-20 through a fetch agent and paraphrased here. Re-read the page before relying on a rule for a review submission: the page says failing the standards or using a confirmed dark pattern means the review is not approved. This is a design reference, not a tool: nothing here is installed.

## Layer A: general

### A1. Dark patterns (each one breaks trust; treat as blockers)
1. No ad or consent sheet covering the screen on entry. The first thing the user sees is what they came for. A notification-consent bottom sheet counts.
2. Nothing blocks leaving. Pressing back must not raise a consent or promo sheet.
3. Always a way to decline. Never a layout whose only option is the product's preferred button.
4. No surprise full-screen ads. Choosing an action must not open an ad instead of its result.
5. Honest CTA. The button label says what happens next, not a repeat of the value already on screen or a vague word. No exaggerated or duplicated sub-text above it.

### A2. Copy
- Positive phrasing: say what the user can do ("~하면 할 수 있어요") instead of "안 돼요 / 없어요". If only a benefit is unavailable, say so without making the whole product sound unusable.
- Dialog dismiss button: "닫기", not "취소", unless it really cancels the user's task.
- Active voice by default. Passive only for service end/expiry, explaining effects on the user (연체, 해지, 적용), or reassuring in sensitive notices.
- Avoid stacked honorifics ("~시겠어요?", "계시다", "여쭈다", "께"); keep a casual, friendly tone. Avoid noun+noun compounds; unfold them into verbs.
- Negative sentences are fine when policy blocks the service (give the reason) or when naming exactly which feature is unavailable.

### A3. Graphics
- Graphics explain the screen; they do not decorate it. One core graphic per screen, others smaller or plain icons.
- Size follows information density. Never push key information below the fold.
- No begging, guilt or pleading expressions (that is a dark pattern). No meaningless particles or heavy gradients.
- Show the real situation: no error icon without an error, no spinner when nothing is loading.
- Own graphics: clean and simple (not hand-drawn or cartoon in a product with a plain style), high resolution, readable in light and dark mode (mid-brightness colours), balanced so they do not outshine text or the CTA.

### A4. Resolution
- Design on one logical resolution and scale; do not keep per-device layouts or compute layout from physical pixels.
- Provide 1x and 2x assets (3x only where quality is critical).
- Test on 3 to 5 representative devices: different aspect ratios, one with a large safe area, one small screen.

## Layer B: Apps in Toss only

### B1. Branding
- Logo: 600x600 px, square with sharp corners, background required and visible in light and dark mode; if the logo has its own background, fill the whole area. Upload it in the 앱인토스 console.
- Brand name: Korean recommended (예: "토스", not "Toss"). Enter it in the console.
- SDK 2.x: set `brand.icon` and `brand.displayName` in `granite.config.ts` (React Native: inside `appsInToss`). SDK 3.x: `brand` has neither field; do not add them. Check the project's SDK version first.
- The product must stay clearly distinct from Toss itself.

### B2. Navigation and tab bar
- Use the 앱인토스 navigation bar component; follow the game or non-game guide linked from the page.
- A tab bar is optional. If used: Toss floating style, 2 to 5 tabs, never a look-alike of Toss's own bottom tab.

### B3. Tone
- All in-product copy in 해요체, every context. Write "돼요", not "되어요".
- "시나요?" / "셨나요?" only when asking from the user's own context, when the user must judge their own situation, or in surveys.

### B4. Toss graphic assets
- Toss icons, emoji and 토스트-generated images are Toss IP: only for operating and promoting the service inside 앱인토스, never in logos, thumbnails or other app info, never elsewhere.
- Icons 24 to 40 px, one at a time. Do not crop, recolour or distort the provided smartphone mockups.
- 토스트-generated images need Toss design-team approval (about one day) before real screens. 3D or animation only from Toss-provided modules.

### B5. Resolution
- Portrait logical resolution about 360x640 to 420x740 (landscape 640x360 to 740x420). Game mini-apps are full screen: no margins, no letterboxing on rotation, safe areas for notch and Dynamic Island.

## How the agent uses this file
- Read Layer A when writing the PRD acceptance criteria and again as a checklist before reporting a UI as done.
- Read Layer B only when the brief says 앱인토스. If unsure, ask one question: "앱인토스 미니앱으로 낼 건가요?"
- Page rules change. When a review is at stake, re-read the source page and say which rule you checked.
