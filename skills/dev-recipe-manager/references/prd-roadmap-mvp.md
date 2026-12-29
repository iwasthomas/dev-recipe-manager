# PRD → ROADMAP → MVP

The default way to start building. It runs after routing and before the recipe's build steps.

## When it applies
- **Applies to:** new work that will keep being used (`recipe-index.md` § Step 1).
- **Skipped for:** work used once, `direct` and `bugfix-small`. Used once: the content list in the chat is the plan; go on to design after one "이대로 만들까요?".
- **Existing code** (`ui-redesign`, `motion-polish`, `legacy-project`, `debug-incident`): write a short change plan instead (goal, files in scope, checks). Skip the PRD.
- **User preference** `workflow:` in the preferences file (`../SKILL.md` § User preferences):
  - `prd-roadmap-mvp` (default): run it.
  - `none`: skip it unless the user asks.

## Steps
1. **PRD.** Fill `../templates/PRD.md` from the recipe brief and the grilling answers:
   - Copy decisions, non-goals and accepted risks as they were settled.
   - Unknown facts go under Open questions, never guessed.
   - Any UI: cut the scope with `consumer-ux-principles.md` §1.6 and take UX acceptance criteria from its §3.
   - Keep it to what the MVP needs; one screen of text is usually enough.
2. **ROADMAP.** Fill `../templates/ROADMAP.md` with three phases:
   - **MVP:** the thinnest slice that proves the core value.
   - **v1:** what makes it usable every day.
   - **Later:** ideas that are parked.
   Every phase needs acceptance criteria. External accounts, API keys and costs go in the phase where they are first needed.
3. **Approval.** Show both files, then ask once:
   > PRD와 ROADMAP을 이대로 확정하고 MVP부터 시작할까요?
   Edits go back into the files. Do not re-run grilling.
4. **MVP only.** Run the recipe's build steps scoped to the MVP phase. Superpowers `writing-plans`, if it is in the skill set, plans the MVP only.
5. **Close the phase.** When the MVP acceptance criteria pass:
   - tick them in ROADMAP;
   - run `../scripts/project-check.mjs`;
   - ask before starting v1.

## Language
Write headings and content in the user's language (Korean by default in `user-preferences.example.md`); translate the template headings.

## Files
- Several projects in one repository: "project root" below means the folder being set up; each folder has its own pair.
- Write `PRD.md` and `ROADMAP.md` at the project root, or under `docs/` if the project already keeps docs there.
- Never overwrite existing ones; update them instead.
