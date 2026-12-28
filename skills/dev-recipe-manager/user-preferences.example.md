# User preferences (example)

Copy to `.dev-recipe-manager/preferences.md` at the repository root and edit. The skill reads it after routing, and `scripts/project-check.mjs` reads the thresholds from it.
A `user-preferences.md` next to `SKILL.md` is read only when the project file does not exist. Use it only in a copied skill folder: inside a plugin's folder it is lost when the plugin updates and is missing in cloud sessions.
Preferences can exclude tools, set defaults and change thresholds. They never override the approval gates.

## Exclude
- (none)

## Prefer
- design-generator: Hallmark (first draft)
- design-fallback: Taste Skill (when the Hallmark draft is not liked)
- design-review: Unslop for one to a few web screens, Impeccable for more
- requirements-engine: mattpocock `grilling` (`/grill-me`)

## Workflow
- workflow: prd-roadmap-mvp   (PRD → short ROADMAP → MVP first; `none` to skip)

## Language
- Prompts and summaries in Korean.

## Install scope
- Project scope by default. Ask before any global install.

## Size thresholds (`scripts/project-check.mjs`)
Draft values; change the numbers to taste. Keep the `- key: number` form.
- serenaFiles: 150
- serenaLines: 20000
- understandFiles: 500
- e2eUiFiles: 5
- auditUiFiles: 30
