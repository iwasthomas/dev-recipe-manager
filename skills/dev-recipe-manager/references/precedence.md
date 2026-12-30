# Precedence with other installed skills

Some skills load on every session or trigger on broad descriptions, so they can take over before this skill's recipe applies. Handle them explicitly.

## Known always-on or broad-trigger skills (checked 2026-12-18)

| Skill | Behaviour | Consequence |
|---|---|---|
| Superpowers `using-superpowers` | Injected at session start by a hook in hook-based hosts; tells the agent to invoke any skill with even a 1% chance of applying, before clarifying questions | Constant context cost; `brainstorming` may start a second question round |
| Superpowers `brainstorming` | "Use before any creative work"; has a fast path for clear small requests | Duplicates grilling if both run on the same question |
| Hallmark, Taste Skill, Impeccable, Frontend Design, UI/UX Pro Max | All five descriptions match "build a new UI" | With several installed, which one runs is unpredictable |
| Unslop | Description matches "polish, clean up or redesign a screen" | Overlaps with Impeccable on existing UI; keep one per project and name it in the prompt |
| Emil `emil-design-eng` | Description matches "building or reviewing a UI component's interactions and polish" when no narrower skill fits | Not a generator, but it can answer polish requests before the recipe's tool; name the Emil skill in the prompt (`/emil:animate` in plugin installs, `/animate` with `npx skills`) |

## Rules

1. **The user's words win.** "그냥 해 줘", "질문 없이" or a recipe the user picked skips other skills' mandatory steps for this task; say so in one line.
2. **One question engine: grilling.** Requirements come from one `grilling` session. It first asks the recipe's `## Questions`, then every decision still open (`../SKILL.md` step 1); after the recommendation is approved, for recipes that ask for it (`saas`, `ai-agent`), it continues into risk questions (permissions, deletion, recovery, irreversible actions) and ends by writing **decisions, non-goals, accepted risks and acceptance criteria** into the PRD. Do not run Superpowers `brainstorming` on the same question; if it triggers anyway, hand it the brief and the PRD as the approved design.
3. **Superpowers does the doing.** Use it for `writing-plans`, `test-driven-development` and `systematic-debugging` only.
4. **Scale the pipeline to the recipe.** New work follows `prd-roadmap-mvp.md`; `direct` and `bugfix-small` need no PRD, plan document or worktree. Tests stay where behaviour changes.
5. **One design generator per project.** Pick it with `../catalog/tool-catalog.md` § Design skill selection and put its name in every design prompt ("Hallmark로 …"); naming a skill is the only reliable way to make it the one that runs. If another generator is already installed, use it or say why not; do not add a second. The one planned switch is Hallmark → Taste Skill after the user rejects a Hallmark draft: Hallmark is removed first (tool-catalog rule 5).
6. **Report the cost.** When recommending an always-on skill or a skill with a hook, say that it loads or runs every session in hosts that support it.
