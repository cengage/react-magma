# Agent task guide

Use this page when contributing to React Magma itself. Repository policy stays in
[`AGENTS.md`](../../AGENTS.md); this page supplies task routes and command recipes.
Read only the matching task and the relevant architecture notes. Commands below
run from the repository root. Check the selected branch's `package.json` and Jest
configuration before reusing a command from another release track.

For the spec-driven development workflow, start with
[OpenSpec contribution guidance](../../CONTRIBUTING.md#spec-driven-development-with-openspec).

## Choose the smallest useful route

| Task                   | Start with                                                                | Follow through                                                                                                                                                                                                                         |
| ---------------------- | ------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Fix component behavior | Component implementation, local hook/context, colocated tests             | Reproduce the reported interaction; cover the failing case and unchanged neighboring behavior. Check the story and API page for documented behavior.                                                                                   |
| Add an optional prop   | Props/JSDoc, defaults, component barrel and `src/index.ts`                | Preserve behavior when omitted; check context precedence, controlled/uncontrolled state and refs. Add focused tests, a story/example and API documentation. Dropzone props are copied into `api/dropzone.mdx` manually.                |
| Refactor shared code   | Hook/helper and its references, found with `rg` in the affected packages  | Preserve callback timing/payloads, ref targets, focus, DOM hooks and context semantics. Check direct consumers and dependent-package integration.                                                                                      |
| Add a component        | One comparable public component, `scripts/plopfile.ts`, `plop-templates/` | Use `npm run plop`; review generated names, imports, exports and placeholders. Complete behavior, refs, theme/inverse/i18n, meaningful tests, stories, API docs and changeset. After `npm run plop`, manually create `ai-src/discovery/<Component>.md` in the owning package on tracks with this directory; plop does not generate it. See [card format](../../CONTRIBUTING.md#ai-component-discovery-metadata). |
| Change docs or tooling | Exact page/config, its examples and referenced script                     | Keep public API examples aligned with source and generated prop metadata. Follow the existing MDX frontmatter/layout. Check the relevant build and package ownership.                                                                  |

Architecture: [core](../architecture/component-library.md),
[charts/dropzone](../architecture/satellite-packages.md),
[documentation](../architecture/documentation-site.md).

## Iterate with focused checks

Find paths first; components may use `index.tsx` or a named implementation file.
Use exact test paths instead of reading a whole large test file or starting watch
mode for a one-off check:

```sh
rg --files packages/react-magma-dom/src/components/Dropdown
rg -n 'focus|disabled|mainButtonRef' packages/react-magma-dom/src/components/Dropdown/Dropdown.test.js
npx --no-install jest --runTestsByPath packages/react-magma-dom/src/components/Dropdown/Dropdown.test.js --runInBand --coverage=false
```

For a shared hook, search its users before selecting related tests:

```sh
rg -n 'useFocusLock' packages/react-magma-dom/src packages/charts/src packages/dropzone/src
npx --no-install jest --findRelatedTests packages/react-magma-dom/src/hooks/useFocusLock.ts --runInBand --coverage=false
```

Related-test discovery follows imports; it does not prove that all behavior or
cross-package consumers are covered. Include directly affected component tests
and widen to the full suite for shared theme, i18n, focus or state changes.

For Charts/Dropzone changes that also affect core, rebuild core **before** running
the dependent package tests. Storybook aliases core to `src`, but these Jest
imports resolve the built package from `dist`; a working story can hide stale
test inputs. The docs site also uses built core and `dist/properties.json`.

```sh
npm run build --workspace=react-magma-dom
npx --no-install jest packages/dropzone/src --runInBand --coverage=false
```

Replace the test path with `packages/charts/src` for charts. Do not hand-edit
`dist`, prop metadata or snapshots to make a check pass. Review intended snapshot
updates explicitly. These focused commands do not replace the final checks in
`AGENTS.md`. Direct Jest intentionally bypasses root npm lifecycle scripts; run
the normal `npm test` during final validation.

## Check behavior at the right level

- For a bug, demonstrate that the regression test fails with only the fix removed
  and passes with it restored. Preserve unrelated work while doing so.
- Cover relevant keyboard/mouse paths, focus return, disabled/read-only states,
  explicit props versus context, inverse/custom themes and localized defaults.
  A new optional prop needs coverage with the prop omitted as well as supplied.
- Use existing role/accessible-name queries and `userEvent` patterns where they
  model the interaction. Keep a targeted DOM/style assertion when that is the
  contract being fixed; avoid snapshots as the only behavior check.
- Await or return asynchronous interactions and assertions (`waitFor`, `findBy`,
  async `userEvent` calls). A green suite summary with a nonzero exit code or
  environment-teardown error is still a failed check; report baseline failures.
- Inspect the package's `axe-helper.js` exclusions. A passing axe test does not
  establish keyboard, focus or screen-reader behavior. For browser/assistive-tech
  bugs, record the affected browser/OS/AT and the manual reproduction still needed.
- Use the matching Storybook/Playwright story when coverage exists or a browser
  regression warrants it. Check `tests/playwright/playwright.config.ts` for the
  selected track's browser projects; do not rename story IDs used by tests casually.
- Preserve server rendering: avoid browser-only work during render and retain
  server/client markup assumptions when changing device detection or announcements.

## Keep consumer and contributor guidance separate

Developer instructions live in the repository root and OpenWiki, outside package
publish directories. Inspect each package's `files` field before adding nested
instructions: Charts and Dropzone publish `src` as well as `dist`.

On tracks containing `packages/react-magma-dom/ai-src/`, change the sources there,
not generated `ai/`. Component additions also need a discovery card at
`ai-src/discovery/<Component>.md` in the owning package; see the
[card format](../../CONTRIBUTING.md#ai-component-discovery-metadata).
Generation derives public exports from the package barrels. Run the available
`generate-ai` and `check-ai` scripts for that track.
Consumer guidance describes using the installed library and must not acquire
repository-only branching, changeset or release instructions.

When changing publish boundaries, inspect a dry-run manifest from each affected
package directory with `npm pack --dry-run --ignore-scripts --json`. This checks
packing existing artifacts only; it does not validate lifecycle generation or
replace the package build. Root `AGENTS.md` and OpenWiki should be absent.

## Recheck these rules after changing them

Walk through a component bug, an optional prop, a shared-hook refactor, a new
component and a docs-only change. For each, verify that the instructions identify
the correct source/tests/docs, preserve existing public behavior, choose an
available non-watch command and reach the final checklist. Resolve documented
paths and commands against this checkout; old PRs are examples, not policy.
