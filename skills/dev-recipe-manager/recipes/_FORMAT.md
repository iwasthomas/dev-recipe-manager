# Recipe format

Every recipe uses this shape so the agent can drop steps cleanly.

```
# Recipe: <name>
Group: <App | Website | Artifact | Widget | Existing code | Agent | None>
Use when: <one line>
Done when: <the deliverable the user ends with>

## Questions
<fork questions in order of effect, each with "answer → tool or step" and a default; or "None">

## 스킬 모음
- 기본: <tools used on every run of this recipe>
- 상황별: <tool (condition)>
- 안 씀: <tools left out, and why>

## Steps
### <n>. <phase> · role `<role>` · default **<tool>** (or "no tool")
Skip when: <condition>
Prompt (ko):
> <copy-ready request naming the skill; facts the user did not give stay as questions>
Point: <why this step and prompt work>
Use instead when: <condition> → <tool from the curated list>

## Approval gates
## Avoid
```

Rules
- Every tool named here must be in `../catalog/tool-catalog.md`.
- A question belongs in `## Questions` only if its answers lead to different tools or steps, and only in words that fit every deliverable of the recipe.
- Step 1 takes over the recipe brief from grilling. It never asks again what the brief settled.
- One default tool per step. Alternatives only with a condition.
- Design steps follow `../catalog/tool-catalog.md` § Design skill selection and put the skill's name in the prompt.
- Recipes do not repeat the consumer UX line; `../SKILL.md` step 3 adds it to every plan, design, build and fix prompt when `consumer-ux-rules` applies.
- Prompts never ask the agent to invent prices, dates, names or quotes.
- A step whose tool is unavailable keeps its prompt. It runs without the tool only after the user agreed to that (`../SKILL.md` step 5).
- Install commands are not repeated here; see `../catalog/sources.md`.
