# Repository Guidelines

React Magma is Cengage's accessible React component library. These instructions govern **developing and refactoring this repository**; humans should also read `CONTRIBUTING.md`. Consumer instructions for using the published library are maintained separately in `packages/react-magma-dom/ai-src/` and shipped as `react-magma-dom/ai/`. Keep repository workflows out of that consumer guide.

## Working Efficiently

- Read [OpenWiki quickstart](openwiki/quickstart.md) first, then only the architecture/workflow section relevant to the task. Use the [agent task guide](openwiki/workflows/agent-tasks.md) for bug fixes, props, components, shared code, docs and focused commands.
- Start with `git status --short --branch`; preserve existing work and establish the release track before editing. Check `.nvmrc`, Node/npm versions, the selected branch's scripts and package peer dependencies instead of assuming that another track has the same tooling or React APIs.
- Search the affected package with `rg --files` / `rg -n` before widening to the repository. Read the implementation, nearby tests and relevant hook/context; read bounded sections of large files rather than dumping them in full.
- Skip generated/vendor output during ordinary searches: `node_modules/`, `dist/`, `lib/`, `public/`, `.cache/`, `.nx/`, `coverage/`, `storybook-static/` and `.git/`. Inspect installed declarations, generated metadata, snapshots, lockfiles or changelogs only when the task requires them; never hand-edit build output.
- Keep changes focused. Follow a comparable component, but check it against current rules rather than copying an existing exception. Avoid repository-wide formatting, dependency upgrades or unrelated cleanup. Ask when requirements or a public-API decision are unclear; resolve routine implementation choices from existing conventions.

## Project Structure & Module Organization

Lerna + Nx npm workspace (`workspaces`: `packages/*`, `website/*`).

- `packages/react-magma-dom` — the core browser component library (`react-magma-dom`).
- `packages/charts` (`@react-magma/charts`) and `packages/dropzone` (`@react-magma/dropzone`) — add-on packages.
- `website/react-magma-docs` — Gatsby documentation site (MDX).
- `website/react-magma-landing` — marketing/landing site.
- `tests/playwright` — Playwright checks against Storybook (`scope: playwright`).
- `plop-templates/` + `scripts/plopfile.ts` — scaffolding for new components.
- `react-magma-icons` — a separate dependency/repository, not a local workspace. Verify icon names in the installed package; new SVG assets belong in [cengage/react-magma-icons](https://github.com/cengage/react-magma-icons).
- `packages/react-magma-dom/ai-src/` — source for the generated consumer AI guide; add or update the discovery card in the owning package's `ai-src/discovery/` when adding a public component (format: [CONTRIBUTING.md](CONTRIBUTING.md#ai-component-discovery-metadata)). Do not edit generated `ai/` directly.

Inside `packages/react-magma-dom/src/`: `components/` (one folder per component), `hooks/`, `i18n/`, `inverse/` (inverse/dark-surface theming), `theme/` (the Magma theme + tokens), `utils/`. Component folders commonly use either `index.tsx` for a simple implementation or `ComponentName.tsx` plus `index.ts` re-exports for scaffolded/split components. Tests and stories are colocated as `ComponentName.test.js` and `ComponentName.stories.tsx` when that component has them, with snapshots under `__snapshots__/`. Shared internal styled pieces live in their own folders (e.g. `StyledButton/`). Public surface is re-exported from `src/index.ts`; many components use paired value/type exports, while some established areas use `export *` or selected nested exports.

## Build, Test, and Development Commands

Use Node `>=22.14.0` and npm `>=11.11.0` (`.nvmrc` pins `v22.14.0`); install with `npm ci --legacy-peer-deps`, matching CI. Installation runs `postinstall` → `build:lite`; reuse a working installation unless dependencies changed. This v7 track targets React 18 (`peerDependencies: react ^18.3.1`) and Emotion 11.

- `npm run storybook` — Storybook on port 6006.
- `npm run docs` — Gatsby docs site locally (port 8000).
- `npm run build` — `compiler-checks` + `lint` (via `prebuild`), then builds all packages.
- `npm run build:lite` — builds all packages except the docs site.
- `npm run compiler-checks` — TypeScript checks across workspaces.
- `npm run lint` / `npm run lint:fix` — ESLint check / autofix.
- `npm run format` — Prettier write across `src`; `npm run fix:all` runs format + lint:fix.
- `npm test` / `npm run test-watch` — Jest from the repo root (`pretest` generates/checks the consumer AI guide and runs compiler checks).
- `npm run test-dom` — `react-magma-dom` tests in watch mode.
- `npm run playwright:test` — Playwright Storybook tests.
- `npm run plop` — scaffold a component with index, test, stories, and docs.
- `npm run changeset` — interactive helper for humans; agents write changesets manually as described below.
- `npm run check:pkgs` / `npm run fix:pkgs` — manypkg workspace consistency.

## Coding Style & Naming Conventions

Match existing components before introducing new patterns (`CONTRIBUTING.md`: stay consistent, stay focused, discuss API changes with the team first).

- **TypeScript + React**, usually function components with `React.forwardRef` for DOM-backed public components. Generic wrappers such as `Select`/`Combobox` are plain functions where that pattern fits better. PascalCase folders/components; component code may be `index.tsx` or `ComponentName.tsx` with `index.ts` re-exports; tests as `ComponentName.test.js`.
- **Compatibility**: preserve omitted-prop defaults, controlled/uncontrolled behavior, callback payloads/timing, prop forwarding, ref targets and context precedence. Refactors must preserve behavior; prefer additive optional props over changing an existing contract. Check consumers before changing shared hooks, theme/i18n interfaces, DOM structure or style hooks.
- **Styling**: Emotion `@emotion/styled`. Do not hard-code colors or use the default `magma` object as a styling source for new component styling; read from `ThemeContext` (default = Magma theme) and theme tokens so custom themes work. Existing code imports `magma` for type/key defaults and a few fallbacks; follow local patterns carefully. Support inverse surfaces via `useIsInverse` / the `inverse` module.
- **Variants** as string `enum`s exported alongside the component (e.g. `ButtonColor`, `ButtonSize`); document defaults with `@default` JSDoc on the props interface.
- **Ids**: use `useGenerateId` from `utils`; do not generate ids inline.
- **i18n**: user-facing strings come through `I18nContext`, not literals.
- **Accessibility**: preserve semantic elements, accessible names, ARIA relationships, keyboard navigation and focus management. Use native interaction semantics and existing focus/ref helpers. Check inverse/custom themes and SSR assumptions when affected; do not disable accessibility checks to make a change pass.
- **Prettier**: 2-space indent, 80-char width, single quotes, semicolons, `trailingComma: es5`, `arrowParens: avoid`, LF endings.
- **ESLint**: alphabetized `import/order` with `react` first and `newlines-between: always`; React Hooks + `jsx-a11y` recommended; `no-console` (only `warn`/`error`); blank line required before `return` and after `const`/`let`/`var` blocks; unused vars allowed only when prefixed `_`; avoid `any` (warns). `lint:ci` fails on warnings when explicitly run; current workflows do not invoke it.

## Testing Guidelines

Jest + Testing Library + `@testing-library/jest-dom` + Emotion snapshots + `jest-axe`. Add tests beside changed components, assert behavior and accessibility (`jest-axe`) where relevant, and update `__snapshots__` intentionally (review diffs). Playwright specs under `tests/playwright/tests/storybook/**` cover Storybook flows. No enforced coverage threshold; reports land in `coverage/`.

During implementation, use a non-watch, exact-path Jest run from the [task guide](openwiki/workflows/agent-tasks.md#iterate-with-focused-checks). Widen coverage for shared code and use the final checks below before completion. A passing axe test does not verify keyboard/focus or screen-reader behavior; inspect `axe-helper.js` exclusions and record any browser/assistive-tech verification still needed.

For bug fixes, verify that the new tests actually cover the change: run them without the fix and confirm they fail, then restore the fix and confirm they pass. A test that passes without the fix does not prove anything; rewrite it or mark it as a regression guard (e.g. "should not move focus when...").

`@react-magma/charts` and `@react-magma/dropzone` import `react-magma-dom` from `packages/react-magma-dom/dist`, not from `src`. After changing a `react-magma-dom` component they use (e.g. `Dropdown`, `Button`, `Tooltip`), rebuild it (`cd packages/react-magma-dom && npm run build`) before running their tests; a stale local `dist` makes them pass locally and fail on CI.

## Branching, Commits & Pull Requests

- **Start changes on `dev`** (v7, React 18) and target `dev` in PRs — not `main`. Then cherry-pick/adapt the change for **`v6/dev`** (v6, React 17), preserving its React compatibility and tooling; validate the adaptation separately. v7 (`dev`/`main`) and v6 (`v6/dev`/`v6/main`) are the supported tracks. **v4 and v5 are unsupported; do not backport changes to them.** Existing legacy branches/workflows are not evidence of current support. For releases, use the repository's `release-react-magma` skill rather than reconstructing its procedure.
- **Conventional Commits**, scoped by component, package, or docs area: `feat(TreeView): support folder expansion`, `fix(chart): add accessible chart role`, `docs(OpenWiki): correct repository guidance`, `docs(AGENTS): clarify commit rules`. commitlint relaxes subject/scope casing; husky `commit-msg` validates and `pre-commit` runs lint-staged (eslint --fix + prettier).
- **Changesets are always added manually**: create a file under `.changeset/<descriptive-name>.md` for every change, including code, docs, CI, dependency, and workflow-only changes. Format — YAML frontmatter mapping each changed package to a semver bump, then a one-line summary:

  ```md
  ---
  'react-magma-dom': patch
  ---

  fix(Button): correct disabled focus ring
  ```

  Use `patch` for fixes, docs, CI, dependency, and workflow-only changes; `minor` for additive features; and `major` for breaking changes. List every affected package (`react-magma-dom`, `@react-magma/charts`, `@react-magma/dropzone`, `react-magma-docs`); for repo infrastructure that primarily affects docs, Storybook, previews, or publishing workflows, use `react-magma-docs`. Do not rely on `npm run changeset`'s prompts — write the file directly.

- **PRs**: link the issue, describe the change, include UI screenshots/GIFs for visual changes, list test steps and edge cases, update docs for public-API changes. Expect thorough review — keep PRs focused; raise unrelated fixes with the team rather than bundling them.

## Definition of Done

Before considering a change complete:

1. `npm run compiler-checks`, `npm run lint`, `npm test`, and `npm run build` all pass clean. A change is not done until tests and the build are green.
2. A changeset file exists for every change.
3. Docs/stories are updated for public-API changes.
4. **Breaking-change review**: this library is consumed by many downstream products, so a backward-incompatible change is high-cost. Before finalizing, launch an expert review agent (e.g. via the `Agent` tool / `general-purpose` subagent) to audit the diff specifically for changes that break adopters — removed/renamed exports or props, changed prop types or defaults, altered DOM structure or class/`data-*` hooks, accessibility regressions, theme-token removals, and changed runtime behavior of existing public APIs. If any are found, flag them, bump the changeset to `major`, and document a migration path; prefer an additive, deprecation-first approach over a hard break.

Report failed or unavailable checks with their cause; do not claim the change is complete or a check passed when it did not. Keep unrelated baseline failures separate from regressions introduced by the task.

## Documentation Notes

New or changed public components need Storybook stories and an MDX page under `website/react-magma-docs/src/pages/api/`, plus design guidance under `src/pages/design/` when appropriate. Keep wording and structure consistent with existing docs pages.

## OpenWiki

This repository has documentation located in the /openwiki directory.

Start here:

- [OpenWiki quickstart](openwiki/quickstart.md)

OpenWiki includes repository overview, architecture notes, contribution/release workflows, testing guidance and the [agent task guide](openwiki/workflows/agent-tasks.md).

When working in this repository, read the OpenWiki quickstart first, then follow only the links relevant to the current task's architecture, workflow and testing.

## Responses

Use the user's language and keep answers short and concrete. Report the resulting behavior, list changed files with paths, summarize checks actually run and identify remaining risks/blockers. For PRs, follow `.github/pull_request_template.md`, link the issue and give reproducible test steps. Keep code, JSDoc, documentation and changeset summaries consistent with the repository's English conventions.
