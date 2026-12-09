# Playwright and axe Watcher

Run the existing Storybook interaction tests in the configured browsers:

```sh
npm run playwright:test
```

To scan the same scenarios with [axe Watcher](https://docs.deque.com/devtools-for-web/4/en/wa-ts-playwright-test/),
set the following environment variables in your shell and run:

```sh
npm run playwright:axe
```

| Environment variable     | Value                                                          |
| ------------------------ | -------------------------------------------------------------- |
| `AXE_LINTER_WATCHER_API` | Axe **Developer Hub** API key; use a project admin's key in CI |
| `AXE_WATCHER_PROJECT_ID` | Project ID from the project's Configure page in Developer Hub  |
| `AXE_WATCHER_SERVER_URL` | Optional server URL; defaults to `https://axe.deque.com`       |

Keep credentials in your local environment or GitHub Actions settings. In CI,
the API key is the repository secret `AXE_LINTER_WATCHER_API`, and the project
ID is the repository variable `AXE_WATCHER_PROJECT_ID`.

This setup supports `dev` (v7) and `v6/dev` (v6). PRs to either active
track run against their own checkout; pushes to either integration branch also
run Watcher. Keep the fixture, test tooling, and workflow changes synchronized
through cherry-picks. Each track keeps its existing browser projects and stories.
The Playwright package pins its own TypeScript compiler to support v6's older
application toolchain. The Watcher command checks its types and lint first.

Both tracks can use the same Developer Hub project and key. Results retain their
source branch and build ID. CI provides the repository's actual default branch
through `AXE_WATCHER_DEFAULT_BRANCH`; the shared default baseline remains `dev`.
Independent per-track baselines can be configured separately if gating is added.

Watcher runs the existing specs serially in Chromium with its browser extension.
It scans the Storybook preview iframe or the standalone story document, including
portals. Automatic scans capture states before interactions and flush the final
state at teardown. A missing story root fails the Watcher test. CI retries share
a build ID to keep their results together. Use `test` and `expect` from
`fixtures.ts` in new specs.

Results are sent to the configured Developer Hub project, using your organization's
accessibility settings. `axe-linter.yml` configures the separate static linter.
The Playwright HTML report is saved to `tests/playwright/axe-report/` and uploaded
as a CI artifact. Missing credentials and setup errors fail the Watcher command;
ordinary tests do not require credentials. Fork and Dependabot PRs skip Watcher.

Accessibility findings are reported in Developer Hub; they do not fail this test
run. A future [Developer Hub status check](https://docs.deque.com/developer-hub/2/en/dh-github-action/)
can enforce an accessibility threshold.

Watcher 4.7.1 does not propagate every upload error: some HTTP failures only
produce a warning, and some network errors are silent unless SDK debugging is
enabled. A passing Playwright run therefore does not confirm delivery. After the
first CI run, verify that a new run and its scanned states appear in Developer
Hub. Automatic delivery verification is outside this reporting-only integration.
