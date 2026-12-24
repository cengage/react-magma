# Proposal

## Why

[Issue #2921](https://github.com/cengage/react-magma/issues/2921):
Tabs generate `aria-controls` values even when no corresponding panel
exists, causing accessibility violations. This affects both panel-free
examples and applications that use tabs to switch externally rendered
content.

## What Changes

- Generate `aria-controls` only for the active tab with a matching mounted panel, for styled and unstyled tabs; use the panel's actual ID, including a consumer ID.
- Preserve styled Tab's explicit `aria-controls` precedence, including inactive tabs. Leave CustomTab's explicit/child override behavior unchanged.

Panel mounting, click, keyboard, focus and callback behavior remain unchanged and covered by existing tests.

Unlike the issue's expectation that every tab reference a panel, omit generated references when no panel exists; do not create panels or automatically link external content. Consumers remain responsible for associating externally rendered content with their tabs.

Non-goals: contrast fixes, ScrollSpy scroll-area keyboard access, multiple simultaneous panels, duplicate child rendering, CustomTab precedence changes, and the generated-ID announcement lookup's limitations for custom IDs/external content.

## Capabilities

### New Capabilities

- `tabs`: Generated references to the active mounted panel and preservation of explicit styled Tab references.

### Modified Capabilities

None; this is the first main spec planned for Tabs.

## Impact

Affected packages: `react-magma-dom` (Tabs components and tests) and `react-magma-docs` (a short external-content note). No public props or exports change, and no dependency is added. ARIA output intentionally changes by removing dangling generated references and correcting custom-ID targets; planned patch classification remains subject to the required compatibility review. Add exactly one new Changeset for both packages and leave existing Changesets untouched.

Acceptance: an Axe DevTools scan of the updated local `/api/tabs/` page reports zero `aria-valid-attr-value` findings without adding panels to examples. Other accessibility findings are outside this fix. Scan preparation and evidence requirements are recorded in design.md and tasks.md.
