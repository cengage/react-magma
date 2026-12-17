# Change Log

## 6.0.4-v6-next.6

### Patch Changes

- b5c2923: fix(Select): preserve single and multiple selections while disabled, including open-menu selection and clear actions.
- Updated dependencies [b5c2923]
  - react-magma-dom@6.1.1-v6-next.6

## 6.0.4-v6-next.5

### Patch Changes

- 7027e3e: fix(DatePicker): close the calendar when disabled and preserve the selected date
- Updated dependencies [7027e3e]
  - react-magma-dom@6.1.1-v6-next.5

## 6.0.4-v6-next.4

### Patch Changes

- 28fe089: ci(Playwright): add axe Watcher Storybook scans using the configured API key secret
- 6864d05: docs(agents): clarify contributor workflows, focused validation and supported release tracks

## 6.0.4-v6-next.3

### Patch Changes

- 77de9cd: docs: update Empty State usage illustrations

## 6.0.4-v6-next.2

### Patch Changes

- c1a0341: ci(axe-linter): add Deque axe accessibility linter action for pull requests

## 6.0.4-v6-next.1

### Patch Changes

- Updated dependencies [9049658]
  - react-magma-dom@6.1.1-v6-next.0
  - @react-magma/charts@15.0.2-v6-next.0
  - @react-magma/dropzone@15.1.1-v6-next.0

## 6.0.4-v6-next.0

### Patch Changes

- 9863ccb: chore(release): sync the published 6.1.0 state from v6/main into v6/dev

## 6.0.3

### Patch Changes

- 6ee4775: fix(docs): keep the latest release of each major visible on the landing page after v6 publishes

## 6.0.2

### Patch Changes

- 37ff51f: fix(docs): refresh the version index and routes after v6 stable releases

## 6.0.1

### Patch Changes

- chore(AI): add AI agent guidance for Magma components and theme tokens, with setup instructions
- feat(Dropzone): allow consumers to customize the browse button color and text
- fix(Modal, DefinitionList): resolve axe violations in stories
- fix(TreeView): use heading markup in stories
- chore: require `react-magma-icons` `^3.3.1`
- feat(Tagline): add a reusable tagline typography component
- docs: refresh rebrand design guidelines
- chore(release): sync the published 6.0.0 state from v6/main into v6/dev
- chore(Input): use an outlined help icon in the Help Link example
- fix(TreeView): correct screen reader announcements for tree items

  Expansion, selection and `expandAll`/`collapseAll` are each announced once and
  name the item they apply to, through a single live region owned by `TreeView`.
  Keyboard selection is announced — it was previously silent — and a branch reports
  the status it ends up in, saying its subitems followed only when they actually
  did. `IndeterminateCheckbox` announces only a change the user made on it.

  New optional i18n strings under `treeView`: `itemExpandedAnnounce`,
  `itemCollapsedAnnounce`, `allItemsExpandedAnnounce`, `allItemsCollapsedAnnounce`,
  `itemSelectedAnnounce`, `itemDeselectedAnnounce`, `itemPartiallySelectedAnnounce`,
  `branchSelectedAnnounce`, `branchDeselectedAnnounce`. Each falls back to English
  on its own, so a partially translated section is safe.

  `i18n.expansionState` is deprecated in favour of `treeView.itemExpandedAnnounce`
  / `itemCollapsedAnnounce`, which also name the item acted on. A translation
  supplied through it still takes effect, as long as its replacement is left at
  its default.

  Notes for tests asserting on the accessibility tree:

  - `li[role="treeitem"]` is now the only element carrying selection state. The
    checkbox inside a tree item is `aria-hidden`, so `getByRole('checkbox')` no
    longer matches inside a tree — query it with
    `getByLabelText(label, { selector: 'input' })` or the `<itemId>-checkbox` test
    id, and assert state on the item's `aria-checked`.
  - Layout wrappers carry `role="none"`, siblings share one `ul[role="group"]` per
    branch, and the per-item live regions are replaced by one region after the
    tree (`<testId>-announce`).
  - Announcements are published on a short delay, so assertions on announcement
    text need `waitFor` or fake timers.
  - Wording changed: `All subitems are selected` is now
    `<label>, selected, all subitems selected`.

- chore(playwright): update Playwright to 1.64.1
- chore: update `react-magma-icons` to `^3.3.0`
- docs(changelog): sync the v6 changelog page through v6.0.0
- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
- Updated dependencies
  - react-magma-dom@6.1.0
  - @react-magma/dropzone@15.1.0
  - @react-magma/charts@15.0.1

## 6.0.1-v6-next.14

### Patch Changes

- f755570d1: chore(Input): use an outlined help icon in the Help Link example

## 6.0.1-v6-next.13

### Patch Changes

- Updated dependencies [32a13ca99]
  - @react-magma/charts@16.0.0-v6-next.5

## 6.0.1-v6-next.12

### Patch Changes

- Updated dependencies [61c8021a1]
  - @react-magma/charts@16.0.0-v6-next.4
  - @react-magma/dropzone@16.0.0-v6-next.4
  - react-magma-dom@6.1.0-v6-next.16

## 6.0.1-v6-next.11

### Patch Changes

- 6ba2a94f2: feat(Tagline): add a reusable tagline typography component
- 6b36ff93a: docs: refresh rebrand design guidelines
- Updated dependencies [bdca9196b]
- Updated dependencies [6ba2a94f2]
  - react-magma-dom@6.1.0-v6-next.11

## 6.0.1-v6-next.10

### Patch Changes

- 8e143601c: chore: require `react-magma-icons` `^3.3.1`
- Updated dependencies [8e143601c]
  - react-magma-dom@6.1.0-v6-next.10
  - @react-magma/charts@16.0.0-v6-next.3
  - @react-magma/dropzone@16.0.0-v6-next.3

## 6.0.1-v6-next.9

### Patch Changes

- bbb1d0413: chore(AI): add AI agent guidance for Magma components and theme tokens, with setup instructions
- Updated dependencies [bbb1d0413]
  - react-magma-dom@6.1.0-v6-next.9

## 6.0.1-v6-next.8

### Patch Changes

- 84eb2b561: feat(Dropzone): allow consumers to customize the browse button color and text
- Updated dependencies [84eb2b561]
  - @react-magma/dropzone@16.0.0-v6-next.2

## 6.0.1-v6-next.7

### Patch Changes

- f94c273b1: docs(changelog): sync the v6 changelog page through v6.0.0

## 6.0.1-v6-next.6

### Patch Changes

- 60dcea0a4: fix(TreeView): use heading markup in stories
- Updated dependencies [8b76cb9e5]
  - react-magma-dom@6.1.0-v6-next.7

## 6.0.1-v6-next.5

### Patch Changes

- aa567d952: fix(Modal, DefinitionList): resolve axe violations in stories

## 6.0.1-v6-next.4

### Patch Changes

- 42c8b5f48: chore(playwright): update Playwright to 1.64.1

## 6.0.1-v6-next.3

### Patch Changes

- 1a6cccd17: fix(TreeView): correct screen reader announcements for tree items

  Expansion, selection and `expandAll`/`collapseAll` are each announced once and
  name the item they apply to, through a single live region owned by `TreeView`.
  Keyboard selection is announced — it was previously silent — and a branch reports
  the status it ends up in, saying its subitems followed only when they actually
  did. `IndeterminateCheckbox` announces only a change the user made on it.

  New optional i18n strings under `treeView`: `itemExpandedAnnounce`,
  `itemCollapsedAnnounce`, `allItemsExpandedAnnounce`, `allItemsCollapsedAnnounce`,
  `itemSelectedAnnounce`, `itemDeselectedAnnounce`, `itemPartiallySelectedAnnounce`,
  `branchSelectedAnnounce`, `branchDeselectedAnnounce`. Each falls back to English
  on its own, so a partially translated section is safe.

  `i18n.expansionState` is deprecated in favour of `treeView.itemExpandedAnnounce`
  / `itemCollapsedAnnounce`, which also name the item acted on. A translation
  supplied through it still takes effect, as long as its replacement is left at
  its default.

  Notes for tests asserting on the accessibility tree:

  - `li[role="treeitem"]` is now the only element carrying selection state. The
    checkbox inside a tree item is `aria-hidden`, so `getByRole('checkbox')` no
    longer matches inside a tree — query it with
    `getByLabelText(label, { selector: 'input' })` or the `<itemId>-checkbox` test
    id, and assert state on the item's `aria-checked`.
  - Layout wrappers carry `role="none"`, siblings share one `ul[role="group"]` per
    branch, and the per-item live regions are replaced by one region after the
    tree (`<testId>-announce`).
  - Announcements are published on a short delay, so assertions on announcement
    text need `waitFor` or fake timers.
  - Wording changed: `All subitems are selected` is now
    `<label>, selected, all subitems selected`.

- Updated dependencies [1a6cccd17]
- Updated dependencies [1a6cccd17]
  - react-magma-dom@6.1.0-v6-next.2
  - @react-magma/charts@16.0.0-v6-next.2
  - @react-magma/dropzone@16.0.0-v6-next.1

## 6.0.1-v6-next.2

### Patch Changes

- Updated dependencies [77ed889bf]
  - @react-magma/charts@15.0.1-v6-next.1

## 6.0.1-v6-next.1

### Patch Changes

- 478635752: chore: update `react-magma-icons` to `^3.3.0`
- Updated dependencies [478635752]
  - react-magma-dom@6.0.1-v6-next.0
  - @react-magma/charts@15.0.1-v6-next.0
  - @react-magma/dropzone@15.0.1-v6-next.0

## 6.0.1-v6-next.0

### Patch Changes

- cc9370eda: chore(release): sync the published 6.0.0 state from v6/main into v6/dev

## 6.0.0

### Major Changes

- 0c7bc99f1: feat: apply the 2026 Magma rebrand across components and documentation

  - Replace legacy semantic color ramps with the new primitive and brand palette.
  - Update component colors, typography, interaction states, spacing, and styling.
  - Refresh the documentation navigation, homepage, examples, branding, and accessibility guidance.
  - Align Dropzone and Charts with the updated theme tokens.

  See the [2026 theme migration guide](https://react-magma.cengage.com/api-intro/2026-theme-migration/) for guidance on replacing removed color tokens and preserving legacy border radii.

### Patch Changes

- 556392833: chore(react-magma-landing): update landing page with new rebrand style
- Updated dependencies [0c7bc99f1]
  - react-magma-dom@6.0.0
  - @react-magma/dropzone@15.0.0
  - @react-magma/charts@15.0.0

## 6.0.0-v6-next.1

### Patch Changes

- 556392833: chore(react-magma-landing): update landing page with new rebrand style

## 6.0.0-v6-next.0

### Major Changes

- 0c7bc99f1: feat: apply the 2026 Magma rebrand across components and documentation

  - Replace legacy semantic color ramps with the new primitive and brand palette.
  - Update component colors, typography, interaction states, spacing, and styling.
  - Refresh the documentation navigation, homepage, examples, branding, and accessibility guidance.
  - Align Dropzone and Charts with the updated theme tokens.

  See the [2026 theme migration guide](https://react-magma.cengage.com/api-intro/2026-theme-migration/) for guidance on replacing removed color tokens and preserving legacy border radii.

### Patch Changes

- Updated dependencies [0c7bc99f1]
  - react-magma-dom@6.0.0-v6-next.1
  - @react-magma/dropzone@15.0.0-v6-next.1
  - @react-magma/charts@15.0.0-v6-next.1

## 5.4.0

### Minor Changes

- 9ecda2276: feat(docs): update navigation structure and styling

### Patch Changes

- 9ecda2276: Documentation deployment: resume v4/React 17 prerelease docs and Storybook builds after synchronizing v4.16.0 into v4/dev.
- 9ecda2276: feat(Tag): Add data visualization color tokens and new color options.

  - Adds `dataViz*` color tokens to the theme and reuses them for `chartColors` and `chartColorsInverse`.
  - Adds `blue`, `teal`, `pink` and `purple` options to `TagColor`.
  - Updates existing Tag styling: `TagColor.primary` and `TagColor.default` backgrounds and text colors, inverse colors, the outline (now a `border` instead of a `box-shadow`), fixed heights, text weight, and the dismiss icon (`CancelIcon` is now `CloseIcon`).

- Updated dependencies [9ecda2276]
- Updated dependencies [9ecda2276]
- Updated dependencies [9ecda2276]
- Updated dependencies [9ecda2276]
- Updated dependencies [9ecda2276]
  - @react-magma/charts@13.3.1
  - react-magma-dom@4.17.0

## 5.3.8

### Patch Changes

- 96be337e7: feat(charts): add `additionalContent` prop for additional content between toolbar and chart
- 96be337e7: feat(charts): add `titlePrefix` and `titleSuffix` props to the chart toolbar
- 96be337e7: chore: Update landing page with v5.
- 96be337e7: fix(docs): preserve default multi-select i18n aria label templates in the Select internationalization example
- 96be337e7: fix(IconButton): remove redundant `aria-label` from examples
- 96be337e7: fix(docs): prevent doubled padding on MainNav accordion trigger headings
- 96be337e7: fix(RadioGroup): use `containerStyle` in docs example
- 96be337e7: Documentation deployment: resume v4/React 17 prerelease docs and Storybook builds after synchronizing v4.15.0 into v4/dev.
- Updated dependencies [96be337e7]
- Updated dependencies [96be337e7]
- Updated dependencies [96be337e7]
- Updated dependencies [96be337e7]
- Updated dependencies [96be337e7]
- Updated dependencies [96be337e7]
- Updated dependencies [96be337e7]
- Updated dependencies [96be337e7]
- Updated dependencies [96be337e7]
- Updated dependencies [96be337e7]
- Updated dependencies [96be337e7]
- Updated dependencies [96be337e7]
- Updated dependencies [96be337e7]
- Updated dependencies [96be337e7]
- Updated dependencies [96be337e7]
- Updated dependencies [96be337e7]
- Updated dependencies [96be337e7]
- Updated dependencies [96be337e7]
  - react-magma-dom@4.16.0
  - @react-magma/charts@13.3.0
  - @react-magma/dropzone@13.0.1

## 5.3.7

### Patch Changes

- 4eef42a02: chore: Update landing page with v5

## 5.3.6

### Patch Changes

- 3f22c5b3e: Release tooling: add a Codex workflow for cross-track fix audits and v4/v5 stable releases.
- 3f22c5b3e: TreeView documentation: clarify that `additionalContent` must render content rather than `null`.
- 3f22c5b3e: Charts documentation: consolidate accessible chart toolbar guidance into Getting Started, Chart Types, and Chart Demos.
- 3f22c5b3e: FormGroup documentation: correct component examples and guidance.
- 3f22c5b3e: Documentation tooling: add v4-specific React 17 architecture, testing, release, and contribution guidance, and document the configurable Charts toolbar heading level.
- 3f22c5b3e: Release workflow: publish v4 stable packages under `v4-latest` and keep release lock metadata aligned so v5 remains on npm's `latest` tag.
- 3f22c5b3e: Documentation: remove the deprecated `@react-magma/schema-renderer` and `@cengage-patterns/header` packages and their pages.
- Updated dependencies [3f22c5b3e]
- Updated dependencies [3f22c5b3e]
- Updated dependencies [3f22c5b3e]
- Updated dependencies [3f22c5b3e]
- Updated dependencies [3f22c5b3e]
- Updated dependencies [3f22c5b3e]
- Updated dependencies [3f22c5b3e]
- Updated dependencies [3f22c5b3e]
- Updated dependencies [3f22c5b3e]
- Updated dependencies [3f22c5b3e]
- Updated dependencies [3f22c5b3e]
- Updated dependencies [3f22c5b3e]
- Updated dependencies [3f22c5b3e]
- Updated dependencies [3f22c5b3e]
- Updated dependencies [3f22c5b3e]
- Updated dependencies [3f22c5b3e]
- Updated dependencies [3f22c5b3e]
- Updated dependencies [3f22c5b3e]
- Updated dependencies [3f22c5b3e]
  - @react-magma/charts@13.2.0
  - react-magma-dom@4.15.0
  - @react-magma/dropzone@13.0.0

## 5.3.5

### Patch Changes

- Updated dependencies [d368a9894]
- Updated dependencies [d368a9894]
  - @react-magma/dropzone@12.0.5
  - @react-magma/charts@13.1.1

## 5.3.5-next.0

### Patch Changes

- Updated dependencies [ff5c7c9c7]
- Updated dependencies [ff5c7c9c7]
  - @react-magma/dropzone@12.0.5-next.0
  - @react-magma/charts@13.1.1-next.0

## 5.3.4

### Patch Changes

- 0f0fd2878: chore(ci): Switch the publish and preview workflows to `ubuntu-latest` to fix Node out-of-memory errors
- 1aef43f36: chore(docs): Fix Gatsby build by correcting CHANGELOG formatting.
- 1aef43f36: chore(ci): Add Snyk security scanning to the CI/CD pipeline.
- 1aef43f36: fix(docs): CodeSandbox examples now launch correctly from documentation pages.
- 1aef43f36: chore(deps): Update `uuid` to 11.1.1.
- Updated dependencies [1aef43f36]
- Updated dependencies [1aef43f36]
- Updated dependencies [1aef43f36]
- Updated dependencies [1aef43f36]
- Updated dependencies [1aef43f36]
- Updated dependencies [1aef43f36]
- Updated dependencies [1aef43f36]
- Updated dependencies [1aef43f36]
- Updated dependencies [1aef43f36]
- Updated dependencies [1aef43f36]
- Updated dependencies [1aef43f36]
- Updated dependencies [1aef43f36]
  - react-magma-dom@4.14.0
  - @react-magma/charts@13.1.0
  - @react-magma/dropzone@12.0.4
  - @react-magma/schema-renderer@14.0.1
  - @cengage-patterns/header@15.0.1

## 5.3.4-next.3

### Patch Changes

- e398406b6: fix(CodeSandbox): Fix CodeSandbox launch issue in documentation

## 5.3.4-next.2

### Patch Changes

- 81b5300dd: chore: Fix build
- f73d54809: chore: add Snyk security scanning to CI/CD
- f73d54809: chore: update uuid to 11.1.1
- Updated dependencies [b00af414c]
- Updated dependencies [fb4c1f19a]
- Updated dependencies [f6364883d]
- Updated dependencies [0cfe72a2e]
- Updated dependencies [606fa2410]
- Updated dependencies [f448af016]
- Updated dependencies [637f28516]
- Updated dependencies [f73d54809]
  - react-magma-dom@4.14.0-next.1
  - @react-magma/charts@14.0.0-next.1
  - @react-magma/schema-renderer@15.0.0-next.1
  - @react-magma/dropzone@13.0.0-next.1
  - @cengage-patterns/header@16.0.0-next.1

## 5.3.4-next.1

### Patch Changes

- Updated dependencies [72cef0432]
  - react-magma-dom@4.13.1-next.0
  - @react-magma/charts@13.1.1-next.0
  - @react-magma/dropzone@12.0.5-next.0
  - @react-magma/schema-renderer@14.0.2-next.0
  - @cengage-patterns/header@15.0.2-next.0

## 5.3.4-next.0

### Patch Changes

- b2c0be1bc: chore: Manually sync v4/main -> v4/dev (4.13.0)

## 5.3.3

### Patch Changes

- 3fa7c5753: fix(Accordion): Update doc example.
- 3fa7c5753: Chore: update react-magma-icons version
- 3fa7c5753: chore: Manually sync main -> dev (4.12.1)
- Updated dependencies [3fa7c5753]
- Updated dependencies [3fa7c5753]
- Updated dependencies [3fa7c5753]
- Updated dependencies [3fa7c5753]
- Updated dependencies [3fa7c5753]
- Updated dependencies [3fa7c5753]
- Updated dependencies [3fa7c5753]
- Updated dependencies [3fa7c5753]
- Updated dependencies [3fa7c5753]
- Updated dependencies [3fa7c5753]
  - @react-magma/charts@13.1.0
  - react-magma-dom@4.13.0
  - @react-magma/schema-renderer@14.0.1
  - @cengage-patterns/header@15.0.1
  - @react-magma/dropzone@12.0.4

## 5.3.3-next.4

### Patch Changes

- Updated dependencies [a8ae4ab55]
  - react-magma-dom@4.13.0-next.4
  - @react-magma/schema-renderer@15.0.0-next.2
  - @cengage-patterns/header@16.0.0-next.2

## 5.3.3-next.3

### Patch Changes

- cab09c2ad: Chore: update react-magma-icons version
- Updated dependencies [cab09c2ad]
- Updated dependencies [cab09c2ad]
- Updated dependencies [cab09c2ad]
  - @react-magma/charts@14.0.0-next.1
  - react-magma-dom@4.13.0-next.2
  - @react-magma/dropzone@12.0.4-next.1
  - @react-magma/schema-renderer@15.0.0-next.1
  - @cengage-patterns/header@16.0.0-next.1

## 5.3.3-next.2

### Patch Changes

- fe4223dab: fix(Accordion): Update doc example.

## 5.3.3-next.1

### Patch Changes

- Updated dependencies [8e280adf5]
  - react-magma-dom@4.12.2-next.0
  - @react-magma/charts@13.0.4-next.0
  - @react-magma/dropzone@12.0.4-next.0
  - @react-magma/schema-renderer@14.0.2-next.0
  - @cengage-patterns/header@15.0.2-next.0

## 5.3.3-next.0

### Patch Changes

- 4b570f73c: chore: Manually sync main -> dev (4.12.1)

## 5.3.2

### Patch Changes

- 36452c03a: fix(Checkbox, ListItem): Wrap checkbox doc examples in List/ListItem for semantic HTML. Forward rest props on ListItem component.
- 36452c03a: fix(Combobox): Add aria-labels and proper button semantics to custom indicator doc examples.
- 36452c03a: fix(DefinitionList): Fix semantic structure in custom-styled doc example. Replace flexbox wrappers with CSS grid.
- 36452c03a: fix(Form): Add screen reader announcements for form reset and improve error summary in doc examples.
- 36452c03a: fix(IconButton, Modal, Form, Accordion, NavTabs): Improve accessibility in doc examples. Add `role="tablist"`, `role="tab"`, and `role="presentation"` to NavTabs source.
- Updated dependencies [36452c03a]
- Updated dependencies [36452c03a]
- Updated dependencies [36452c03a]
- Updated dependencies [36452c03a]
- Updated dependencies [36452c03a]
- Updated dependencies [36452c03a]
- Updated dependencies [36452c03a]
- Updated dependencies [36452c03a]
  - react-magma-dom@4.12.1
  - @react-magma/charts@13.0.3
  - @react-magma/dropzone@12.0.3
  - @react-magma/schema-renderer@14.0.1
  - @cengage-patterns/header@15.0.1

## 5.3.2-next.6

### Patch Changes

- 914282f2a: fix(Definition List): Update doc examples.

## 5.3.2-next.5

### Patch Changes

- f5fa98354: fix(Checkbox): Update doc examples.

## 5.3.2-next.4

### Patch Changes

- Updated dependencies [2712b8907]
- Updated dependencies [2712b8907]
  - react-magma-dom@4.12.1-next.0
  - @react-magma/charts@13.0.3-next.0
  - @react-magma/dropzone@12.0.3-next.0
  - @react-magma/schema-renderer@14.0.1-next.0
  - @cengage-patterns/header@15.0.1-next.0

## 5.3.2-next.3

### Patch Changes

- 3699ab645: fix(IconButton & Modal & Form & Accordion & Nav Tabs): Fix doc examples to enhance accessibility.

## 5.3.2-next.2

### Patch Changes

- 40a9c8bd6: fix(Docs): Fix docs issues on the `Combobox` page.

## 5.3.2-next.1

### Patch Changes

- 80b7a7b44: fix(Docs): Fix docs issues on the `Form` page.

## 5.3.2-next.0

### Patch Changes

- 13a0edfe6: Chore: Sync main to dev after v4 release

## 5.3.1

### Patch Changes

- e23b1a2f9: chore: pin eslint-plugin-mdx to v2
- e23b1a2f9: chore: combine workflows into publish.yml and preview.yml.
- e23b1a2f9: chore: Update publish.yml files to fix publishing issues.
- e23b1a2f9: chore: Add support for trusted publishers
- e23b1a2f9: chore: fix Hyperlink docs issue
- e23b1a2f9: fix(docs): Fix docs issues.
- e23b1a2f9: fix(docs): added new script for mdx tscheck to improve type checking in documentation
- e23b1a2f9: fix(publish): Add missing repository.url to package.json for npm provenance verification.
- e23b1a2f9: fix(Tag, Button, Input, Combobox, DataGrid, RadioButton): Fix accessibility issues for examples.
- e23b1a2f9: Manually sync main -> dev (v4.11.0)
- e23b1a2f9: Cleanup changelogs
- Updated dependencies [e23b1a2f9]
- Updated dependencies [e23b1a2f9]
- Updated dependencies [e23b1a2f9]
- Updated dependencies [e23b1a2f9]
- Updated dependencies [e23b1a2f9]
- Updated dependencies [e23b1a2f9]
- Updated dependencies [e23b1a2f9]
- Updated dependencies [e23b1a2f9]
- Updated dependencies [e23b1a2f9]
- Updated dependencies [e23b1a2f9]
- Updated dependencies [e23b1a2f9]
- Updated dependencies [e23b1a2f9]
- Updated dependencies [e23b1a2f9]
- Updated dependencies [e23b1a2f9]
- Updated dependencies [e23b1a2f9]
- Updated dependencies [e23b1a2f9]
- Updated dependencies [e23b1a2f9]
- Updated dependencies [e23b1a2f9]
- Updated dependencies [e23b1a2f9]
- Updated dependencies [e23b1a2f9]
- Updated dependencies [e23b1a2f9]
- Updated dependencies [e23b1a2f9]
- Updated dependencies [e23b1a2f9]
- Updated dependencies [e23b1a2f9]
- Updated dependencies [e23b1a2f9]
- Updated dependencies [e23b1a2f9]
- Updated dependencies [e23b1a2f9]
- Updated dependencies [e23b1a2f9]
  - @react-magma/charts@13.0.2
  - react-magma-dom@4.12.0
  - @react-magma/dropzone@12.0.2
  - @react-magma/schema-renderer@14.0.0
  - @cengage-patterns/header@15.0.0

## 5.3.1-next.12

### Patch Changes

- Updated dependencies [347359010]
  - @react-magma/dropzone@14.0.0-next.3

## 5.3.1-next.11

### Patch Changes

- Updated dependencies [6cd334279]
  - @react-magma/dropzone@14.0.0-next.2

## 5.3.1-next.10

### Patch Changes

- ac5a19b2c: chore: fix Hyperlink docs issue

## 5.3.1-next.9

### Patch Changes

- Updated dependencies [d88363512]
  - react-magma-dom@4.12.0-next.4
  - @cengage-patterns/header@15.0.0-next.2

## 5.3.1-next.8

### Patch Changes

- Updated dependencies [0223aac78]
- Updated dependencies [6009a5824]
- Updated dependencies [a939d4eea]
- Updated dependencies [de8db8f39]
  - react-magma-dom@4.12.0-next.3
  - @react-magma/charts@14.0.0-next.2
  - @react-magma/dropzone@14.0.0-next.1
  - @react-magma/schema-renderer@14.0.0-next.1
  - @cengage-patterns/header@15.0.0-next.1

## 5.3.1-next.7

### Patch Changes

- b5c6fdc04: fix(Tag & Button & Input & Combobox & Datagrid & RadioButton): Fix accessibility issues for examples.

## 5.3.1-next.6

### Patch Changes

- 0fc596b03: chore: pin eslint-plugin-mdx to v2
- 75e16fb29: chore: combine workflows into publish.yml and preview.yml.
- ffadd0283: chore: Update publish.yml files to fix publishing issues.
- Updated dependencies [9e45d2ff0]
  - react-magma-dom@4.11.1-next.2

## 5.3.1-next.5

### Patch Changes

- 3248b4eaa: chore: Add support for trusted publishers
- fdb81200c: chore: Add support for trusted publishers
- bc00a54ef: chore: Add support for trusted publishers

## 5.3.1-next.4

### Patch Changes

- 3dbb15705: fix(docs): Fix docs issues.

## 5.3.1-next.3

### Patch Changes

- Updated dependencies [aa87f4460]
  - react-magma-dom@4.11.1-next.0
  - @react-magma/charts@13.0.2-next.1
  - @react-magma/dropzone@13.0.1-next.0
  - @react-magma/schema-renderer@13.0.1-next.0
  - @cengage-patterns/header@14.0.1-next.0

## 5.3.1-next.2

### Patch Changes

- Updated dependencies [2adadea18]
  - @react-magma/charts@13.0.2-next.0

## 5.3.1-next.1

### Patch Changes

- 18c7b0b4c: fix(docs): added new script for mdx tscheck to improve type checking in documentation

## 5.3.1-next.0

### Patch Changes

- e2c1f365e: Manually sync main -> dev (v4.11.0)
- e2c1f365e: chore: Manually sync main -> dev (4.11.0)

## 5.3.0

### Minor Changes

- 5810cc13d: feat(Modal): New `headerLevel` prop. If not passed, header will default to level 2.

### Patch Changes

- 5810cc13d: fix(Docs): update error message for phone input and password input in stories and docs
- 5810cc13d: chore: match workflows with dev and main
- 5810cc13d: chore: Update React-magma-icons version to 3.2.4
- 5810cc13d: chore: Update React-magma-icons version to 3.2.2
- 5810cc13d: fix(AIButton): Fix typescript issue for Sandbox examples.
- 5810cc13d: fix(Accordion): Fix bug with not-announced `Expand All/Collapse All` button
- 5810cc13d: fix(Alert): Fix a SyntaxError in the Dismissible section.
- 5810cc13d: fix(NavTabs, Tabs, Toast): Fix different issues.
- 5810cc13d: fix(Nav Tabs): Update documentation to include `aria-labelledby` attribute for multi-instance examples.
- 5810cc13d: fix(Select): Fix issue when scrollbar appears because of padding and negative margin.
- 5810cc13d: fix(TimePicker): Fix issue accessibility issues for examples.
- 5810cc13d: fix(Banner): small fix for docs
- 5810cc13d: fix(Progress Bar & Radio Button & Native Select & Spinner): Fix various accessibility issues in example components.
- 5810cc13d: fix(Button Group & Date Picker & Tag & AIButton): Fix typescript issues.
- 5810cc13d: fix(Modal & Drawer): Added aria-haspopup="dialog" for trigger buttons and updated documentation.
- 3e5c35196: chore: Manually sync main -> dev (4.10.1)
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
- Updated dependencies [5810cc13d]
  - react-magma-dom@4.11.0
  - @react-magma/charts@13.0.1
  - @react-magma/dropzone@13.0.0
  - @react-magma/schema-renderer@13.0.0
  - @cengage-patterns/header@14.0.0

## 5.3.0-next.18

### Patch Changes

- 9a93d9235: fix(AIButton): Fix typescript issue for Sandbox examples.

## 5.3.0-next.17

### Patch Changes

- 59716083d: fix(Button Group & Date Picker & Tag & AIButton): Fix typescript issues.

## 5.3.0-next.16

### Patch Changes

- e9f92e19d: fix(Progress Bar & Radio Button & Native Select & Spinner): Fix various accessibility issues in example components.

## 5.3.0-next.15

### Patch Changes

- ebd48ce4d: fix(TimePicker): Fix issue accessibility issues for examples.

## 5.3.0-next.14

### Patch Changes

- 78bd1155d: fix(Docs): update error message for phone input and password input in stories and docs

## 5.3.0-next.13

### Patch Changes

- 6a323e594: fix(Banner): small fix for docs

## 5.3.0-next.12

### Patch Changes

- 6f2a6e824: chore: Update React-magma-icons version to 3.2.4

## 5.3.0-next.11

### Patch Changes

- 3e73eab61: fix(Alert): Fix a SyntaxError in the Dismissible section.

## 5.3.0-next.10

### Patch Changes

- 6c3720603: fix(Accordion): Fix bug with not-announced `Expand All/Collapse All` button

## 5.3.0-next.9

### Patch Changes

- 46593ab6c: fix(Nav Tabs): Update documentation to include `aria-labelledby` attribute for multi-instance examples.
- Updated dependencies [93d509836]
  - react-magma-dom@4.11.0-next.16

## 5.3.0-next.8

### Patch Changes

- 04e3fd25d: fix(NavTabs, Tabs, Toast): Fix different issues.

## 5.3.0-next.7

### Patch Changes

- 67d8b6c4a: chore: Update React-magma-icons version to 3.2.2

## 5.3.0-next.6

### Patch Changes

- d764a8cfd: fix(Select): fix issue when scrollbar appears because of padding and negative margin.

## 5.3.0-next.5

### Patch Changes

- Updated dependencies [2e6c1e441]
  - react-magma-dom@4.11.0-next.3
  - @react-magma/charts@13.0.0-next.1
  - @react-magma/dropzone@13.0.0-next.1
  - @react-magma/schema-renderer@13.0.0-next.1
  - @cengage-patterns/header@14.0.0-next.1

## 5.3.0-next.4

### Patch Changes

- d5a38466a: fix(Modal & Drawer): Added aria-haspopup="dialog" for trigger buttons and updated documentation.

## 5.3.0-next.3

### Patch Changes

- Updated dependencies [560f6cffe]
  - react-magma-dom@4.10.2-next.0
  - @react-magma/charts@12.0.2-next.0
  - @react-magma/dropzone@12.0.2-next.0
  - @react-magma/schema-renderer@12.0.2-next.0
  - @cengage-patterns/header@13.0.2-next.0

## 5.3.0-next.2

### Minor Changes

- 2d79e879a: feat(Modal): New `headerLevel` prop. If not passed, header will default to level 2.

## 5.2.2-next.1

### Patch Changes

- b8a27612a: chore: match workflows with dev and main

## 5.2.2-next.0

### Patch Changes

- 3e5c35196: chore: Manually sync main -> dev (4.10.1)

## 5.2.1

### Patch Changes

- 49d826503: fix: Update internalization for Date Picker.
- 49d826503: chore: Manually sync main -> dev (4.10.0)
- 49d826503: fix(Docs): revert-replace "GATSBY_EMPTY_ALT" as alt text for empty alts.
- 49d826503: chore:migrate storybook to use Component Story Format 3 (CSF3) for all stories
- Updated dependencies [49d826503]
- Updated dependencies [49d826503]
  - @react-magma/charts@12.0.1
  - react-magma-dom@4.10.1
  - @react-magma/dropzone@12.0.1
  - @react-magma/schema-renderer@12.0.1
  - @cengage-patterns/header@13.0.1

## 5.2.1-next.5

### Patch Changes

- ce9950359: fix(Docs): revert-replace "GATSBY_EMPTY_ALT" as alt text for empty alts.

## 5.2.1-next.4

### Patch Changes

- Updated dependencies [10d3a7285]
  - react-magma-dom@4.10.1-next.0
  - @react-magma/charts@12.0.1-next.0
  - @react-magma/dropzone@12.0.1-next.0
  - @react-magma/schema-renderer@12.0.1-next.0
  - @cengage-patterns/header@13.0.1-next.0

## 5.2.1-next.3

### Patch Changes

- de7919a1b: fix: Update internalization for Date Picker.

## 5.2.1-next.2

### Patch Changes

- b3c172c75: fix(Docs): replace "GATSBY_EMPTY_ALT" as alt text for empty alts.

## 5.2.1-next.1

### Patch Changes

- d0255ffb9: chore:migrate storybook to use Component Story Format 3 (CSF3) for all stories

## 5.2.1-next.0

### Patch Changes

- 24a508621: chore: Manually sync main -> dev (4.10.0)

## 5.2.0

### Minor Changes

- ef8a2740a: chore: Add new charts to the docs - `Combo`, `Step` and `Sparkline`. Uncomment existing charts - `Bubble`, `Gauge`, `Meter`, `Radar`, `Boxplot`, `Bullet`, `Histogram` and `Scatter`.

### Patch Changes

- ef8a2740a: chore: Add Playwright initial configuration and some example tests.
- ef8a2740a: chore: add documentation for css prop and emotion v11 media query overrides
- ef8a2740a: chore: Add clarification to the `hoverable` prop for Popover.
- ef8a2740a: chore: Add page for `useDeviceDetect` hook.
- ef8a2740a: chore: Add warning for `Tooltip` that the child element must be able to accept a ref.
- ef8a2740a: chore: fix react-magma-dom next version
- ef8a2740a: fix(Tooltip & Accordion): Fix storybook issues with Tooltip and Accordion components.
- ef8a2740a: fix(Date Picker): Update focus behaviour to shift focus to selected date
- ef8a2740a: chore: Add error to `onDateChange` and `onTimeChange` examples.
- ef8a2740a: fix(Definition List, Loading Indicator, Native Select, Nav Tabs, Popover): Fix docs issues.
- ef8a2740a: chore: fix instructions and update message for `LineChart`
- ef8a2740a: chore: Fix broken `Focus Trap` section.
- ef8a2740a: chore: Fix small bugs in the documentation.
- ef8a2740a: chore: Manually sync main -> dev (4.9.0)
- ef8a2740a: Bring 4.9.1 changes to dev
- ef8a2740a: chore: Update README and CODEOWNERS
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
- Updated dependencies [ef8a2740a]
  - @react-magma/charts@12.0.0
  - react-magma-dom@4.10.0
  - @react-magma/dropzone@12.0.0
  - @react-magma/schema-renderer@12.0.0
  - @cengage-patterns/header@13.0.0

## 5.2.0-next.18

### Patch Changes

- a212c0f1e: chore: Fix small bugs in the documentation.

## 5.2.0-next.17

### Patch Changes

- 5d393b464: fix(Definition List, Loading Indicator, Native Select, Nav Tabs, Popover): Fix docs issues.

## 5.2.0-next.16

### Patch Changes

- 4b9cfef65: chore: fix build by removing bad changeset
- Updated dependencies [f51613699]
  - @react-magma/charts@12.0.0-next.4

## 5.2.0-next.15

### Patch Changes

- bc0ce2fb4: chore: Fix broken `Focus Trap` section.

## 5.2.0-next.14

### Patch Changes

- ed22933f2: chore: Add clarification to the `hoverable` prop for Popover.
- 4e907ab49: fix (Date Picker): Improve test cases to fix failing test during the build.
- Updated dependencies [97483b1c2]
  - react-magma-dom@4.10.0-next.23

## 5.2.0-next.13

### Patch Changes

- 531bdb9b0: chore: add documentation for css prop and emotion v11 media query overrides

## 5.2.0-next.12

### Patch Changes

- 685b29014: fix (Date Picker): Update focus behaviour - shifting focus to selected date.

## 5.2.0-next.11

### Patch Changes

- 8887aeeba: chore: fix instructions and update message for `LineChart`
- Updated dependencies [6893e3223]
  - react-magma-dom@4.10.0-next.18

## 5.2.0-next.10

### Minor Changes

- 141106421: chore: Add new charts to the docs - `Combo`, `Step` and `Sparkline`. Uncomment existing charts - `Bubble`, `Gauge`, `Meter`, `Radar`, `Boxplot`, `Bullet`, `Histogram` and `Scatter`.

## 5.1.3-next.9

### Patch Changes

- Updated dependencies [22a0a5396]
  - react-magma-dom@4.10.0-next.3
  - @react-magma/charts@12.0.0-next.2
  - @react-magma/dropzone@12.0.0-next.2
  - @react-magma/schema-renderer@12.0.0-next.2
  - @cengage-patterns/header@13.0.0-next.2

## 5.1.3-next.8

### Patch Changes

- 5d7dfe9d1: chore: fix react-magma-dom next version

## 5.1.3-next.7

### Patch Changes

- 9a71a7566: Bring 4.9.1 changes to dev

## 5.1.3-next.6

### Patch Changes

- 20e835b3b: chore: Add page for `useDeviceDetect` hook.
- 76a3f90d5: chore: Add warning for `Tooltip` that the child element must be able to accept a ref.

## 5.1.3-next.5

### Patch Changes

- Updated dependencies [ed8a4eea7]
  - react-magma-dom@4.10.0-next.1
  - @react-magma/charts@12.0.0-next.1
  - @react-magma/dropzone@12.0.0-next.1
  - @react-magma/schema-renderer@12.0.0-next.1
  - @cengage-patterns/header@13.0.0-next.1

## 5.1.3-next.4

### Patch Changes

- 42f4dde60: chore: add deploy-v2-docs.yml to deploy v2 docs

## 5.1.3-next.3

### Patch Changes

- Updated dependencies [31a4e0318]
- Updated dependencies [77a8687f4]
  - react-magma-dom@4.9.1-next.0
  - @react-magma/charts@11.0.1-next.0
  - @react-magma/dropzone@11.0.1-next.0
  - @react-magma/schema-renderer@11.0.1-next.0
  - @cengage-patterns/header@12.0.2-next.0

## 5.1.3-next.2

### Patch Changes

- dd32dbc44: chore: Add Playwright initial configuration and some example tests.

## 5.1.3-next.1

### Patch Changes

- e0d82ef57: chore: Update README and CODEOWNERS

## 5.1.3-next.0

### Patch Changes

- bc7de44e1: chore: Manually sync main -> dev (4.9.0)

## 5.1.2

### Patch Changes

- 46260e57c: build(deps): pin @changeset/cli version to 2.16.0
- 46260e57c: chore: Remove all old documentation links.
- 46260e57c: chore: added disabled workflow publish-old
  chore: sync main with dev after PR "build: Release landing page updates #1749"
- 46260e57c: chore: update preview workflow (removes edited and reopened)
- 46260e57c: chore: prittier script typo
- 46260e57c: chore: update eslint and prittier configs
- 46260e57c: fix(docs): Fix auto-scrolling to the selected component in the documentation on the first render/on a new tab.
- 46260e57c: fix(docs): Fix pre-release issues
- 46260e57c: chore: fix lintstaged config
- 46260e57c: chore: fix lintstaged config
- 46260e57c: chore: Manually sync main -> dev (4.8.0)
- 46260e57c: build(deps): bump @babel/helpers from 7.24.5 to 7.26.10
- 46260e57c: build(deps): bump elliptic from 6.5.7 to 6.6.1
- 46260e57c: docs: Update supported React version
- 46260e57c: build(deps-dev): bump axios from 1.7.8 to 1.8.2
- 46260e57c: chore: Manually sync main -> dev after landing page update
- 46260e57c: build(deps): bump @babel/runtime from 7.24.5 to 7.26.10
- Updated dependencies [46260e57c]
- Updated dependencies [46260e57c]
- Updated dependencies [46260e57c]
- Updated dependencies [46260e57c]
- Updated dependencies [46260e57c]
- Updated dependencies [46260e57c]
- Updated dependencies [46260e57c]
- Updated dependencies [46260e57c]
- Updated dependencies [46260e57c]
- Updated dependencies [46260e57c]
- Updated dependencies [46260e57c]
- Updated dependencies [46260e57c]
- Updated dependencies [46260e57c]
- Updated dependencies [46260e57c]
- Updated dependencies [46260e57c]
- Updated dependencies [46260e57c]
- Updated dependencies [46260e57c]
- Updated dependencies [46260e57c]
- Updated dependencies [46260e57c]
- Updated dependencies [46260e57c]
- Updated dependencies [46260e57c]
- Updated dependencies [46260e57c]
- Updated dependencies [46260e57c]
- Updated dependencies [46260e57c]
- Updated dependencies [46260e57c]
  - @react-magma/dropzone@11.0.0
  - react-magma-dom@4.9.0
  - @react-magma/charts@11.0.0
  - @react-magma/schema-renderer@11.0.0
  - @cengage-patterns/header@12.0.1

## 5.1.2-next.18

### Patch Changes

- 3f3a96ab3: fix(docs): Fix pre-release issues
- Updated dependencies [cf9c84b5a]
  - react-magma-dom@4.9.0-next.29

## 5.1.2-next.17

### Patch Changes

- e171e4dfc: build(deps): pin @changeset/cli version to 2.16.0
- cda4e0296: chore: Remove all old documentation links.
- Updated dependencies [21d554d02]
  - react-magma-dom@4.9.0-next.28

## 5.1.2-next.16

### Patch Changes

- d294a1e: chore: added disabled workflow publish-old
  chore: sync main with dev after PR "build: Release landing page updates #1749"

## 5.1.2-next.15

### Patch Changes

- 68a5d9d: fix(docs): Fix auto-scrolling to the selected component in the documentation on the first render/on a new tab.

## 5.1.2-next.14

### Patch Changes

- f8949bd: chore: update preview workflow (removes edited and reopened)

## 5.1.2-next.13

### Patch Changes

- 0e1bd2b: chore: fix lintstaged config
- 0e1bd2b: chore: fix lintstaged config

## 5.1.2-next.12

### Patch Changes

- 8de591556: chore: Manually sync main -> dev after landing page update

## 5.1.2-next.11

### Patch Changes

- ed6db42d3: build(deps): bump @babel/runtime from 7.24.5 to 7.26.10
- Updated dependencies [221a7c946]
  - react-magma-dom@4.9.0-next.9

## 5.1.2-next.10

### Patch Changes

- 40aac2df9: build(deps): bump @babel/helpers from 7.24.5 to 7.26.10

## 5.1.2-next.9

### Patch Changes

- 8753f4a3f: build(deps-dev): bump axios from 1.7.8 to 1.8.2

## 5.1.2-next.8

### Patch Changes

- Updated dependencies [8b24132b5]
  - @react-magma/dropzone@11.0.0-next.2

## 5.1.2-next.7

### Patch Changes

- f35c40983: chore: prittier script typo

## 5.1.2-next.6

### Patch Changes

- 2c9c805e9: chore: update eslint and prittier configs

## 5.1.2-next.5

### Patch Changes

- Updated dependencies [edbc5c0a2]
  - react-magma-dom@4.9.0-next.3
  - @react-magma/charts@11.0.0-next.2
  - @react-magma/dropzone@11.0.0-next.1
  - @react-magma/schema-renderer@11.0.0-next.1
  - @cengage-patterns/header@13.0.0-next.1

## 5.1.2-next.4

### Patch Changes

- 0f00b9357: docs: Update supported React version

## 5.1.2-next.3

### Patch Changes

- Updated dependencies [b65154ad5]
  - react-magma-dom@4.8.1-next.0
  - @react-magma/charts@10.0.1-next.1
  - @react-magma/dropzone@10.0.1-next.0
  - @react-magma/schema-renderer@10.0.1-next.0
  - @cengage-patterns/header@12.0.1-next.0

## 5.1.2-next.2

### Patch Changes

- Updated dependencies [1f5f822d1]
  - @react-magma/charts@10.0.1-next.0

## 5.1.2-next.1

### Patch Changes

- 86176dc23: build(deps): bump elliptic from 6.5.7 to 6.6.1

## 5.1.2-next.0

### Patch Changes

- 350fec916: chore: Manually sync main -> dev (4.8.0)

## 5.1.1

### Patch Changes

- 999e97a66: fix(Input): Clarification that developers should use `ref` with `Input`. Add a new example for Storybook.
- 999e97a66: build(deps): bump dom-iterator from 1.0.0 to 1.0.2 in /website/react-magma-docs
- 999e97a66: chore: Improve TypeScript, Linting, and Styling Support in Doc MDX Files
- 999e97a66: chore: Fix codeowners and update PR template
- 999e97a66: build(deps): bump nanoid from 3.3.7 to 3.3.8 in /website/react-magma-docs
- 999e97a66: feat(Charts): Change the name from 'Get Started' to 'Getting Started'.
- 999e97a66: feat(Charts): Add the `Data Visualization` tab with pages `Getting Started`, `Chart Types` and `Chart Demos`.
- 999e97a66: fix(Docs): Fix pre release issues.
- 999e97a66: fix(Typography): Fix wrong size on images in the documentation.
- 999e97a66: fix: Repointed a few broken links and fixed some styling bugs throughout the examples.
- 999e97a66: build(deps): bump undici from 6.19.7 to 6.21.1 in /website/react-magma-docs
- 999e97a66: chore: REVERT Upgrade uuid to 9.0.1 and @types/uuid to 9.0.8
- 999e97a66: build(deps): bump path-to-regexp and express in /website/react-magma-docs
- 999e97a66: build(deps): bump store2 from 2.14.2 to 2.14.4
- Updated dependencies [999e97a66]
- Updated dependencies [999e97a66]
- Updated dependencies [999e97a66]
- Updated dependencies [999e97a66]
- Updated dependencies [999e97a66]
- Updated dependencies [999e97a66]
- Updated dependencies [999e97a66]
- Updated dependencies [999e97a66]
- Updated dependencies [999e97a66]
- Updated dependencies [999e97a66]
- Updated dependencies [999e97a66]
- Updated dependencies [999e97a66]
- Updated dependencies [999e97a66]
- Updated dependencies [999e97a66]
- Updated dependencies [999e97a66]
- Updated dependencies [999e97a66]
  - react-magma-dom@4.8.0
  - @react-magma/charts@10.0.0
  - @react-magma/dropzone@10.0.0
  - @react-magma/schema-renderer@10.0.0
  - @cengage-patterns/header@12.0.0

## 5.0.11-next.14

### Patch Changes

- 9ddc5e484: fix(Docs): Fix pre release issues.
- Updated dependencies [11a3361d4]
  - react-magma-dom@4.8.0-next.16

## 5.0.11-next.13

### Patch Changes

- 43c388021: chore: REVERT Upgrade uuid to 9.0.1 and @types/uuid to 9.0.8

## 5.0.11-next.12

### Patch Changes

- 45734993c: chore: Fix codeowners and update PR template
- a81fd575f: fix(Typography): Fix wrong size on images in the documentation.

## 5.0.11-next.11

### Patch Changes

- c41fd904d: fix: Repointed a few broken links and fixed some styling bugs throughout the examples.

## 5.0.11-next.10

### Patch Changes

- 06813d972: build(deps): bump store2 from 2.14.2 to 2.14.4

## 5.0.11-next.9

### Patch Changes

- 32be7d5a6: feat(Charts): Change the name from 'Get Started' to 'Getting Started'.

## 5.0.11-next.8

### Patch Changes

- e724cb027: fix(Input): Clarification that developers should use `ref` with `Input`. Add a new example for Storybook.
- Updated dependencies [50117512e]
  - react-magma-dom@4.8.0-next.8

## 5.0.11-next.7

### Patch Changes

- 11ffb3abe: build(deps): bump dom-iterator from 1.0.0 to 1.0.2 in /website/react-magma-docs

## 5.0.11-next.6

### Patch Changes

- 27044996c: build(deps): bump undici from 6.19.7 to 6.21.1 in /website/react-magma-docs

## 5.0.11-next.5

### Patch Changes

- 49db608fe: build(deps): bump nanoid from 3.3.7 to 3.3.8 in /website/react-magma-docs

## 5.0.11-next.4

### Patch Changes

- 7c881aefb: build(deps): bump path-to-regexp and express in /website/react-magma-docs

## 5.0.11-next.3

### Patch Changes

- be7697292: feat(Charts): Add the `Data Visualization` tab with pages `Getting Started`, `Chart Types` and `Chart Demos`.
- Updated dependencies [be7697292]
  - @react-magma/charts@11.0.0-next.1

## 5.0.11-next.2

### Patch Changes

- 285a2592d: chore: Improve TypeScript, Linting, and Styling Support in Doc MDX Files
- Updated dependencies [285a2592d]
  - react-magma-dom@4.8.0-next.5

## 5.0.11-next.1

### Patch Changes

- fabbece34: ## Chore: Improve TypeScript, Linting, and Styling Support in Doc MDX Files

## 5.0.11-next.0

### Patch Changes

- Updated dependencies [79435c964]
  - react-magma-dom@4.8.0-next.0
  - @react-magma/charts@11.0.0-next.0
  - @react-magma/dropzone@11.0.0-next.0
  - @react-magma/schema-renderer@11.0.0-next.0
  - @cengage-patterns/header@13.0.0-next.0

## 5.0.10

### Patch Changes

- 91966ce38: Manually sync main -> dev (v4.7.0)
- 91966ce38: Fix changelog for dom v4.7.0

## 5.0.9

### Patch Changes

- 02db8e632: fix(Modal): Fix nested modal example focus lock.
- 02db8e632: fix(Drawer): Corrected examples for a `drawer` component to ensure focus returns to the opening button after the `drawer` closes.
- 02db8e632: fix(Docs): add "GATSBY_EMPTY_ALT" as alt text for empty alts.
- 02db8e632: fix(TimePicker): improve TimePicker internationalization example.
- 02db8e632: build(Lerna): update and add local caching for build and test commands`.
- 02db8e632: docs: Fix contribution guidelines page
- 02db8e632: docs(emotion): Update changelog to explain possible issue with emotion/css.
- 02db8e632: fix(Docs): Within the Docs site, these components have had fixes for missing references and general clean-up for CodeSandbox examples: Grid, Container, Stepper, Combobox, Hyperlink, IconButton, Toast, DatePicker, Dropdown, Form, FormGroup, useFocusLock
- 02db8e632: fix(TreeView): Fix TreeView references in Selectable example.
- 02db8e632: feat(react-magma-docs): Implement scrollspy.
- 02db8e632: chore: Manually sync main -> dev (4.6.0)
- 02db8e632: docs(TreeView): Update examples
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
- Updated dependencies [02db8e632]
  - react-magma-dom@4.7.0
  - @react-magma/charts@10.0.0
  - @cengage-patterns/header@12.0.0
  - @react-magma/schema-renderer@10.0.0
  - @react-magma/dropzone@10.0.0

## 5.0.9-next.15

### Patch Changes

- 356730976: chore: Clean up changesets ahead of release

## 5.0.9-next.14

### Patch Changes

- 78aad0925: fix(Docs): Within the Docs site, these components have had fixes for missing references and general clean-up for CodeSandbox examples: Grid, Container, Stepper, Combobox, Hyperlink, IconButton, Toast, DatePicker, Dropdown, Form, FormGroup, useFocusLock

## 5.0.9-next.13

### Patch Changes

- 8027499be: docs: Fix contribution guidelines page

## 5.0.9-next.12

### Patch Changes

- a328f30bb: fix(TreeView): Fix TreeView references in Selectable example.

## 5.0.9-next.11

### Patch Changes

- 4971408b6: docs(emotion): Update changelog to explain possible issue with emotion/css.

## 5.0.9-next.10

### Patch Changes

- Updated dependencies [7da83c307]
- Updated dependencies [7da83c307]
  - @cengage-patterns/header@12.0.0-next.2
  - @react-magma/schema-renderer@10.0.0-next.2

## 5.0.9-next.9

### Patch Changes

- d3eaf4ab6: feat(react-magma-docs): Implement scrollspy.

## 5.0.9-next.8

### Patch Changes

- 04f09e89d: fix(TimePicker): improve TimePicker internationalization example.

## 5.0.9-next.7

### Patch Changes

- b49c69e63: fix(drawer): Corrected examples for a `drawer` component to ensure focus returns to the opening button after the `drawer` closes.

  .

## 5.0.9-next.6

### Patch Changes

- 8983e14e9: build(Lerna): update and add local caching for build and test commands`.

## 5.0.9-next.5

### Patch Changes

- df1e5c8ba: fix(Docs): add "GATSBY_EMPTY_ALT" as alt text for empty alts.

## 5.0.9-next.4

### Patch Changes

- 0846b586f: fix(Modal): Fix nested modal example focus lock.

## 5.0.9-next.3

### Patch Changes

- 5b8791d89: docs(TreeView): Update examples

## 5.0.9-next.2

### Patch Changes

- Updated dependencies [c815b89ac]
  - react-magma-dom@4.7.0-next.1
  - @react-magma/charts@10.0.0-next.1
  - @react-magma/dropzone@10.0.0-next.1
  - @react-magma/schema-renderer@10.0.0-next.1
  - @cengage-patterns/header@12.0.0-next.1

## 5.0.9-next.1

### Patch Changes

- Updated dependencies [f45bdde78]
  - react-magma-dom@4.6.1-next.0
  - @react-magma/charts@9.0.1-next.0
  - @react-magma/dropzone@9.0.1-next.0
  - @react-magma/schema-renderer@9.0.1-next.0
  - @cengage-patterns/header@11.0.1-next.0

## 5.0.9-next.0

### Patch Changes

- ce0dc00ca: chore: Manually sync main -> dev (4.6.0)

## 5.0.8-next.14

### Patch Changes

- facc56d54: fix(TreeView): Fixed the Preselected for displaying checked items

## 5.0.8-next.13

### Patch Changes

- cbc680295: Update changelog text to alert adopters about the emotion update.

## 5.0.8-next.12

### Patch Changes

- 1243113e9: fix(Accordion): Fix focus issue with `Collapse All` and `Expand All` buttons

## 5.0.8-next.11

### Patch Changes

- 9cff682a8: build: Fix package lock
- Updated dependencies [11bedeff9]
  - react-magma-dom@4.6.0-next.11

## 5.0.8-next.10

### Patch Changes

- 5d58c31af: Revert "chore: Update @emotion dependency (#1419)"

## 5.0.8-next.9

### Patch Changes

- 5764ba3c3: docs(TreeView): Update TreeView example

## 5.0.8-next.8

### Patch Changes

- 6a03750d4: build(deps): bump elliptic from 6.5.5 to 6.5.7

## 5.0.8-next.7

### Patch Changes

- 31ee96f73: docs(Modal): Modal Heading icon example fix

## 5.0.8-next.6

### Patch Changes

- 63e206ef5: docs(Modal): Modal Heading example fixes

## 5.0.8-next.5

### Patch Changes

- 78db20cc1: fix(ToggleButton): Improved accessibility for Toggle Button icon only examples.

## 5.0.8-next.4

### Patch Changes

- b57973339: docs(Drawer): Fix Drawer examples

## 5.0.8-next.3

### Patch Changes

- f4be5a89d: fix(Drawer): Fix Drawer Navigation example

## 5.0.8-next.2

### Patch Changes

- Updated dependencies [fdf2dc929]
  - react-magma-dom@4.6.0-next.0
  - @react-magma/charts@9.0.0-next.0
  - @react-magma/dropzone@9.0.0-next.0
  - @react-magma/schema-renderer@9.0.0-next.0
  - @cengage-patterns/header@11.0.0-next.0

## 5.0.8-next.1

### Patch Changes

- 26db2ae5c: fix(Drawer): Fixed drawer appearing open at lower screen resolutions for the doc site navigation.

## 5.0.8-next.0

### Patch Changes

- e554ef776: chore: Manually sync main -> dev (4.5.0)

## 5.0.7

### Patch Changes

- 5f16d2018: Update Charts examples
- 5f16d2018: chore: Resync dev branch
- 5f16d2018: fix(Drawer): Update site navigation storybook example
- 5f16d2018: storybook(TimePicker): Update clear time example
- 5f16d2018: Add Toast warning
- Updated dependencies [5f16d2018]
- Updated dependencies [5f16d2018]
- Updated dependencies [5f16d2018]
- Updated dependencies [5f16d2018]
- Updated dependencies [5f16d2018]
- Updated dependencies [5f16d2018]
- Updated dependencies [5f16d2018]
- Updated dependencies [5f16d2018]
- Updated dependencies [5f16d2018]
- Updated dependencies [5f16d2018]
- Updated dependencies [5f16d2018]
- Updated dependencies [5f16d2018]
- Updated dependencies [5f16d2018]
- Updated dependencies [5f16d2018]
- Updated dependencies [5f16d2018]
- Updated dependencies [5f16d2018]
- Updated dependencies [5f16d2018]
- Updated dependencies [5f16d2018]
- Updated dependencies [5f16d2018]
  - @react-magma/charts@8.0.0
  - react-magma-dom@4.5.0
  - @react-magma/dropzone@8.0.0
  - @cengage-patterns/header@10.0.0
  - @react-magma/schema-renderer@8.0.0

## 5.0.6

### Patch Changes

- 308563ced: build(deps): bump ip from 2.0.0 to 2.0.1
- 308563ced: chore: Fix storybook
- Updated dependencies [308563ced]
- Updated dependencies [308563ced]
- Updated dependencies [308563ced]
- Updated dependencies [308563ced]
- Updated dependencies [308563ced]
- Updated dependencies [308563ced]
- Updated dependencies [308563ced]
- Updated dependencies [308563ced]
- Updated dependencies [308563ced]
- Updated dependencies [308563ced]
- Updated dependencies [308563ced]
- Updated dependencies [308563ced]
- Updated dependencies [308563ced]
- Updated dependencies [308563ced]
  - @react-magma/charts@7.0.0
  - react-magma-dom@4.4.0
  - @react-magma/dropzone@7.0.0
  - @react-magma/schema-renderer@7.0.0
  - @cengage-patterns/header@9.0.0

## 5.0.5-next.9

### Patch Changes

- Updated dependencies [3fc9e50ca]
  - react-magma-dom@4.3.0-next.7

## 5.0.5-next.8

### Patch Changes

- Updated dependencies [421b9091a]
  - react-magma-dom@4.3.0-next.6

## 5.0.5-next.7

### Patch Changes

- Updated dependencies [8fa4252f4]
  - react-magma-dom@4.3.0-next.5

## 5.0.5-next.6

### Patch Changes

- 7f1d9b96c: fix(Select/NativeSelect): Update AdditionalContent CodeSandbox examples

## 5.0.5-next.5

### Patch Changes

- Updated dependencies [1fb88b6fc]
  - react-magma-dom@4.3.0-next.4

## 5.0.5-next.4

### Patch Changes

- Updated dependencies [5e438ab0a]
  - react-magma-dom@4.3.0-next.3

## 5.0.5-next.3

### Patch Changes

- Updated dependencies [c47fc18b4]
  - react-magma-dom@4.3.0-next.2
  - @react-magma/charts@6.0.0-next.1
  - @react-magma/dropzone@6.0.0-next.1
  - @react-magma/schema-renderer@6.0.0-next.1
  - @cengage-patterns/header@8.0.0-next.1

## 5.0.5-next.2

### Patch Changes

- Updated dependencies [e6ca26b27]
  - react-magma-dom@4.2.1-next.1

## 5.0.5-next.1

### Patch Changes

- Updated dependencies [fc3098851]
  - react-magma-dom@4.2.1-next.0
  - @react-magma/charts@5.0.1-next.0
  - @react-magma/dropzone@5.0.1-next.0
  - @react-magma/schema-renderer@5.0.1-next.0
  - @cengage-patterns/header@7.0.1-next.0

## 5.0.5-next.0

### Patch Changes

- 408f3d5d0: build: Resolve merge conflicts when pulling main -> dev

## 5.0.4

### Patch Changes

- de22be548: fix(Dropdown): Removing Dropdown password examples from docs and Storybook in lieu of future fix to UI bug pertaining to the show / hide button.
- de22be548: fix(SubPageTabs): Fixed automatic browser scrolling from bottom of page, and fixed window.history manipulation
- Updated dependencies [de22be548]
- Updated dependencies [de22be548]
- Updated dependencies [de22be548]
- Updated dependencies [de22be548]
- Updated dependencies [de22be548]
- Updated dependencies [de22be548]
- Updated dependencies [de22be548]
- Updated dependencies [de22be548]
- Updated dependencies [de22be548]
- Updated dependencies [de22be548]
- Updated dependencies [de22be548]
  - react-magma-dom@4.2.0
  - @react-magma/charts@5.0.0
  - @react-magma/dropzone@5.0.0
  - @react-magma/schema-renderer@5.0.0
  - @cengage-patterns/header@7.0.0

## 5.0.4-next.15

### Patch Changes

- Updated dependencies [89e7a8f13]
  - react-magma-dom@4.2.0-next.14

## 5.0.4-next.14

### Patch Changes

- f14ff0818: fix(Dropdown): Removing Dropdown password examples from docs and Storybook in lieu of future fix to UI bug pertaining to the show / hide button.

## 5.0.4-next.13

### Patch Changes

- Updated dependencies [68276abaa]
  - react-magma-dom@4.2.0-next.13

## 5.0.4-next.12

### Patch Changes

- Updated dependencies [fa88fa7c5]
  - react-magma-dom@4.2.0-next.12

## 5.0.4-next.11

### Patch Changes

- Updated dependencies [77823fb11]
  - react-magma-dom@4.2.0-next.11

## 5.0.4-next.10

### Patch Changes

- Updated dependencies [1c446c209]
  - react-magma-dom@4.2.0-next.10

## 5.0.4-next.9

### Patch Changes

- Updated dependencies [1cf3809cc]
  - react-magma-dom@4.2.0-next.9

## 5.0.4-next.8

### Patch Changes

- Updated dependencies [bc4104600]
  - react-magma-dom@4.2.0-next.8

## 5.0.4-next.7

### Patch Changes

- Updated dependencies [caa2c7b6a]
  - react-magma-dom@4.2.0-next.7

## 5.0.4-next.6

### Patch Changes

- Updated dependencies [3001a5e35]
  - react-magma-dom@4.2.0-next.6

## 5.0.4-next.5

### Patch Changes

- Updated dependencies [ab9229c81]
  - react-magma-dom@4.2.0-next.5

## 5.0.4-next.4

### Patch Changes

- Updated dependencies [101f514b1]
  - react-magma-dom@4.2.0-next.4

## 5.0.4-next.3

### Patch Changes

- Updated dependencies [8f1bcbe31]
  - react-magma-dom@4.2.0-next.3

## 5.0.4-next.2

### Patch Changes

- Updated dependencies [9f2aa435d]
  - react-magma-dom@4.2.0-next.2

## 5.0.4-next.1

### Patch Changes

- Updated dependencies [b5f6189fa]
  - react-magma-dom@4.2.0-next.1

## 5.0.4-next.0

### Patch Changes

- Updated dependencies [9a09b8b55]
  - react-magma-dom@4.2.0-next.0
  - @react-magma/charts@5.0.0-next.0
  - @react-magma/dropzone@5.0.0-next.0
  - @react-magma/schema-renderer@5.0.0-next.0
  - @cengage-patterns/header@7.0.0-next.0

## 5.0.3

### Patch Changes

- 0d718be80: Update typos
- Updated dependencies [0d718be80]
- Updated dependencies [0d718be80]
- Updated dependencies [0d718be80]
  - react-magma-dom@4.1.1
  - @react-magma/charts@4.0.2
  - @react-magma/dropzone@4.0.1
  - @react-magma/schema-renderer@4.0.1
  - @cengage-patterns/header@6.0.1

## 5.0.3-next.3

### Patch Changes

- c7f957b3f: Update typos

## 5.0.3-next.2

### Patch Changes

- Updated dependencies [f21d2ac2e]
  - react-magma-dom@4.1.1-next.2

## 5.0.3-next.1

### Patch Changes

- Updated dependencies [df2934692]
  - react-magma-dom@4.1.1-next.1

## 5.0.3-next.0

### Patch Changes

- Updated dependencies [871820e8d]
  - react-magma-dom@4.1.1-next.0
  - @react-magma/charts@4.0.2-next.0
  - @react-magma/dropzone@4.0.1-next.0
  - @react-magma/schema-renderer@4.0.1-next.0
  - @cengage-patterns/header@6.0.1-next.0

## 5.0.2

### Patch Changes

- 1238e8d: Update CHANGELOG
- 1238e8d: Fix routing in implementation and design component tabs
- Updated dependencies [1238e8d]
  - @react-magma/charts@4.0.1

## 5.0.2-next.1

### Patch Changes

- a81b0728b: Fix routing in implementation and design component tabs
- Updated dependencies [a81b0728b]
  - @react-magma/charts@4.0.1-next.0

## 5.0.2-next.0

### Patch Changes

- d2dc9c154: Update CHANGELOG

## 5.0.1

### Patch Changes

- 4a10f8905: Reorganize Select docs
- 0894b08eb: Update ToggleButton and ToggleButtonGroup docs.
- 108637df1: Update page layout. Move secondary navigation to the page.
- 54e6ea1d8: fix(docs - datagrid): This resolves the missing example under "Selectable and Sortable" within the Datagrid API documentation.
- 33548e7e5: docs: updated docs
- 504763bd6: Update Grid docs. Add explanation for `as` prop.
- fbc4b655f: Update the Theme page to include more details about theming, and remove theme section in the Custom Styles page.
- 0ddda514c: Update Toast docs to include that messages should be 1-2 lines long.
- 0b581a8cb: Update Tooltip docs to remove reference to old `trigger` prop.
- Updated dependencies [c0a658b5a]
- Updated dependencies [155f2de2c]
- Updated dependencies [caee2a755]
- Updated dependencies [35a33a7ae]
- Updated dependencies [cca876b3a]
- Updated dependencies [3d00dcc7e]
- Updated dependencies [630bb5ab3]
- Updated dependencies [8ffdf899b]
- Updated dependencies [d0c69155a]
- Updated dependencies [6f53d1891]
- Updated dependencies [395aea21c]
- Updated dependencies [6b6e0de20]
- Updated dependencies [7066b5c84]
- Updated dependencies [f487b936f]
- Updated dependencies [92569a238]
- Updated dependencies [4a10f8905]
  - react-magma-dom@4.1.0
  - @react-magma/charts@4.0.0
  - @react-magma/dropzone@4.0.0
  - @react-magma/schema-renderer@4.0.0
  - @cengage-patterns/header@6.0.0

## 5.0.1-next.23

### Patch Changes

- Updated dependencies [92569a238]
  - react-magma-dom@4.1.0-next.15

## 5.0.1-next.22

### Patch Changes

- Updated dependencies [c0a658b5a]
  - react-magma-dom@4.1.0-next.14

## 5.0.1-next.21

### Patch Changes

- Updated dependencies [155f2de2c]
  - react-magma-dom@4.1.0-next.13

## 5.0.1-next.20

### Patch Changes

- Updated dependencies [8ffdf899b]
  - react-magma-dom@4.1.0-next.12

## 5.0.1-next.19

### Patch Changes

- Updated dependencies [7066b5c84]
  - react-magma-dom@4.1.0-next.11

## 5.0.1-next.18

### Patch Changes

- 54e6ea1d8: fix(docs - datagrid): This resolves the missing example under "Selectable and Sortable" within the Datagrid API documentation.

## 5.0.1-next.17

### Patch Changes

- Updated dependencies [630bb5ab3]
  - react-magma-dom@4.1.0-next.10

## 5.0.1-next.16

### Patch Changes

- 33548e7e5: docs: updated docs

## 5.0.1-next.15

### Patch Changes

- Updated dependencies [35a33a7ae]
  - react-magma-dom@4.1.0-next.9

## 5.0.1-next.14

### Patch Changes

- fbc4b655f: Update the Theme page to include more details about theming, and remove theme section in the Custom Styles page.

## 5.0.1-next.13

### Patch Changes

- Updated dependencies [caee2a755]
  - react-magma-dom@4.1.0-next.8

## 5.0.1-next.12

### Patch Changes

- Updated dependencies [395aea21c]
  - react-magma-dom@4.1.0-next.7

## 5.0.1-next.11

### Patch Changes

- Updated dependencies [6b6e0de20]
  - react-magma-dom@4.1.0-next.6

## 5.0.1-next.10

### Patch Changes

- Updated dependencies [cca876b3a]
  - react-magma-dom@4.1.0-next.5

## 5.0.1-next.9

### Patch Changes

- Updated dependencies [6f53d1891]
  - react-magma-dom@4.1.0-next.4

## 5.0.1-next.8

### Patch Changes

- 504763bd6: Update Grid docs. Add explanation for `as` prop.

## 5.0.1-next.7

### Patch Changes

- 0894b08eb: Update ToggleButton and ToggleButtonGroup docs.

## 5.0.1-next.6

### Patch Changes

- 4a10f8905: Reorganize Select docs
- Updated dependencies [4a10f8905]
  - react-magma-dom@4.1.0-next.3

## 5.0.1-next.5

### Patch Changes

- 0b581a8cb: Update Tooltip docs to remove reference to old `trigger` prop.

## 5.0.1-next.4

### Patch Changes

- Updated dependencies [3d00dcc7e]
  - react-magma-dom@4.1.0-next.2
  - @react-magma/charts@4.0.0-next.1
  - @react-magma/dropzone@4.0.0-next.1
  - @react-magma/schema-renderer@4.0.0-next.1
  - @cengage-patterns/header@6.0.0-next.1

## 5.0.1-next.3

### Patch Changes

- Updated dependencies [d0c69155a]
  - react-magma-dom@4.0.1-next.1

## 5.0.1-next.2

### Patch Changes

- 0ddda514c: Update Toast docs to include that messages should be 1-2 lines long.

## 5.0.1-next.1

### Patch Changes

- 108637df1: Update page layout. Move secondary navigation to the page.

## 5.0.1-next.0

### Patch Changes

- Updated dependencies [f487b936f]
  - react-magma-dom@4.0.1-next.0
  - @react-magma/charts@3.0.1-next.0
  - @react-magma/dropzone@3.0.1-next.0
  - @react-magma/schema-renderer@3.0.1-next.0
  - @cengage-patterns/header@5.0.1-next.0

## 5.0.0

### Major Changes

- c01c53838: chore: Update to React v17.0.2. Update Gatsby to 3.15.0.

### Patch Changes

- Updated dependencies [b276664cd]
- Updated dependencies [f708b20dc]
- Updated dependencies [39ef67ade]
- Updated dependencies [f311f81e9]
- Updated dependencies [adba671f3]
- Updated dependencies [e91c72c88]
- Updated dependencies [9cb534ce8]
- Updated dependencies [4301b98c1]
- Updated dependencies [d2956b5f1]
- Updated dependencies [ccacca490]
- Updated dependencies [0a4f2f8ce]
- Updated dependencies [354a62232]
- Updated dependencies [c01c53838]
- Updated dependencies [c01c53838]
- Updated dependencies [c01c53838]
- Updated dependencies [c01c53838]
- Updated dependencies [c01c53838]
  - react-magma-dom@4.0.0
  - @react-magma/charts@3.0.0
  - @react-magma/dropzone@3.0.0
  - @cengage-patterns/header@5.0.0
  - @react-magma/schema-renderer@3.0.0

## 5.0.0-next.11

### Patch Changes

- Updated dependencies [e91c72c88]
  - react-magma-dom@4.0.0-next.11

## 5.0.0-next.10

### Patch Changes

- Updated dependencies [d2956b5f1]
  - react-magma-dom@4.0.0-next.10

## 5.0.0-next.9

### Patch Changes

- Updated dependencies [354a62232]
  - react-magma-dom@4.0.0-next.9

## 5.0.0-next.8

### Patch Changes

- Updated dependencies [39ef67ade]
  - react-magma-dom@4.0.0-next.8

## 5.0.0-next.7

### Patch Changes

- Updated dependencies [f311f81e9]
  - react-magma-dom@4.0.0-next.7

## 5.0.0-next.6

### Patch Changes

- Updated dependencies [f708b20dc]
  - react-magma-dom@4.0.0-next.6

## 5.0.0-next.5

### Patch Changes

- Updated dependencies [0a4f2f8ce]
  - react-magma-dom@4.0.0-next.5

## 5.0.0-next.4

### Patch Changes

- Updated dependencies [4301b98c1]
  - react-magma-dom@4.0.0-next.4

## 5.0.0-next.3

### Patch Changes

- Updated dependencies [b276664cd]
  - react-magma-dom@4.0.0-next.3

## 5.0.0-next.2

### Patch Changes

- Updated dependencies [9cb534ce8]
  - react-magma-dom@4.0.0-next.2

## 5.0.0-next.1

### Patch Changes

- Updated dependencies [ccacca490]
  - react-magma-dom@4.0.0-next.1

## 5.0.0-next.0

### Major Changes

- c01c53838: chore: Update to React v17.0.2. Update Gatsby to 3.15.0.

### Patch Changes

- Updated dependencies [adba671f3]
- Updated dependencies [c01c53838]
- Updated dependencies [c01c53838]
- Updated dependencies [c01c53838]
- Updated dependencies [c01c53838]
- Updated dependencies [c01c53838]
  - react-magma-dom@4.0.0-next.0
  - @react-magma/charts@3.0.0-next.0
  - @react-magma/dropzone@3.0.0-next.0
  - @cengage-patterns/header@5.0.0-next.0
  - @react-magma/schema-renderer@3.0.0-next.0

## 4.0.6

### Patch Changes

- b7f8f39fb: Added initial focus to "Introduction" link for keyboard navigation.
- 7b4549726: Update react-magma-icons version to 2.3.6
- 2e2994e5f: docs(changelog): broken link to the 2.3.0 release
- 74b65c60c: docs: update design docs
- Updated dependencies [0bf79d5de]
- Updated dependencies [7b4549726]
- Updated dependencies [7b4549726]
- Updated dependencies [7b4549726]
- Updated dependencies [7b4549726]
- Updated dependencies [7b4549726]
- Updated dependencies [0d3e008bf]
- Updated dependencies [962253d56]
- Updated dependencies [6a01a5325]
- Updated dependencies [fafe31580]
- Updated dependencies [f5189569b]
  - react-magma-dom@3.2.1
  - @react-magma/charts@2.0.1
  - @react-magma/dropzone@2.0.1
  - @cengage-patterns/header@4.0.1
  - @react-magma/schema-renderer@2.0.1

## 4.0.6-next.8

### Patch Changes

- Updated dependencies [0d3e008bf]
  - react-magma-dom@3.2.1-next.6

## 4.0.6-next.7

### Patch Changes

- 7b4549726: Update react-magma-icons version to 2.3.6
- Updated dependencies [7b4549726]
- Updated dependencies [7b4549726]
- Updated dependencies [7b4549726]
- Updated dependencies [7b4549726]
- Updated dependencies [7b4549726]
  - @react-magma/charts@2.0.1-next.1
  - react-magma-dom@3.2.1-next.5
  - @react-magma/dropzone@2.0.1-next.1
  - @cengage-patterns/header@4.0.1-next.1
  - @react-magma/schema-renderer@2.0.1-next.1

## 4.0.6-next.6

### Patch Changes

- 74b65c60c: docs: update design docs

## 4.0.6-next.5

### Patch Changes

- b7f8f39fb: Added initial focus to "Introduction" link for keyboard navigation.
- Updated dependencies [962253d56]
  - react-magma-dom@3.2.1-next.4

## 4.0.6-next.4

### Patch Changes

- Updated dependencies [fafe31580]
  - react-magma-dom@3.2.1-next.3

## 4.0.6-next.3

### Patch Changes

- Updated dependencies [6a01a5325]
  - react-magma-dom@3.2.1-next.2

## 4.0.6-next.2

### Patch Changes

- Updated dependencies [0bf79d5de]
  - react-magma-dom@3.2.1-next.1

## 4.0.6-next.1

### Patch Changes

- Updated dependencies [f5189569b]
  - react-magma-dom@3.2.1-next.0
  - @react-magma/charts@2.0.1-next.0
  - @react-magma/dropzone@2.0.1-next.0
  - @react-magma/schema-renderer@2.0.1-next.0
  - @cengage-patterns/header@4.0.1-next.0

## 4.0.6-next.0

### Patch Changes

- 2e2994e5f: docs(changelog): broken link to the 2.3.0 release

## 4.0.5

### Patch Changes

- 411db844: docs(select component documentation nav link): fix broken link in select documentation
- Updated dependencies [34c2957a]
- Updated dependencies [47015f38]
- Updated dependencies [15bdd2d0]
- Updated dependencies [9daf9331]
- Updated dependencies [eb9ed1f3]
- Updated dependencies [85853eae]
- Updated dependencies [1893be73]
- Updated dependencies [1110043a]
- Updated dependencies [2fe13d60]
- Updated dependencies [95fc5ae7]
- Updated dependencies [95fc5ae7]
- Updated dependencies [95fc5ae7]
- Updated dependencies [95fc5ae7]
  - react-magma-dom@3.2.0
  - @react-magma/charts@2.0.0
  - @react-magma/dropzone@2.0.0
  - @react-magma/schema-renderer@2.0.0
  - @cengage-patterns/header@4.0.0

## 4.0.5-next.10

### Patch Changes

- Updated dependencies [34c2957ad]
  - react-magma-dom@3.2.0-next.9

## 4.0.5-next.9

### Patch Changes

- Updated dependencies [eb9ed1f3c]
  - react-magma-dom@3.2.0-next.8

## 4.0.5-next.8

### Patch Changes

- Updated dependencies [9daf9331d]
  - react-magma-dom@3.2.0-next.7

## 4.0.5-next.7

### Patch Changes

- Updated dependencies [15bdd2d08]
  - react-magma-dom@3.2.0-next.6

## 4.0.5-next.6

### Patch Changes

- 411db8440: docs(select component documentation nav link): fix broken link in select documentation

## 4.0.5-next.5

### Patch Changes

- Updated dependencies [95fc5ae72]
- Updated dependencies [95fc5ae72]
- Updated dependencies [95fc5ae72]
- Updated dependencies [95fc5ae72]
  - @react-magma/charts@2.0.0-next.1
  - @react-magma/dropzone@2.0.0-next.1
  - @react-magma/schema-renderer@2.0.0-next.1
  - react-magma-dom@3.2.0-next.5

## 4.0.5-next.4

### Patch Changes

- Updated dependencies [85853eae2]
  - react-magma-dom@3.2.0-next.4

## 4.0.5-next.3

### Patch Changes

- Updated dependencies [1893be731]
  - react-magma-dom@3.2.0-next.3

## 4.0.5-next.2

### Patch Changes

- Updated dependencies [1110043aa]
  - react-magma-dom@3.2.0-next.2

## 4.0.5-next.1

### Patch Changes

- Updated dependencies [2fe13d60f]
  - react-magma-dom@3.2.0-next.1

## 4.0.5-next.0

### Patch Changes

- Updated dependencies [47015f38]
  - react-magma-dom@3.2.0-next.0
  - @react-magma/charts@2.0.0-next.0
  - @react-magma/dropzone@2.0.0-next.0
  - @react-magma/schema-renderer@2.0.0-next.0
  - @cengage-patterns/header@4.0.0-next.0

## 4.0.4

### Patch Changes

- 677a0ada: docs: Various a11y fixes including duplicate IDs, missing alt attributes, missing aria-labels.
- c6696925: docs(appbar): Fix components overlapping in AppBar Tabs example.
- e4c07d07: Update error page.
- 66c7daf7: docs: Updating Sidebar to use our Accordion component.
- 2b099eb5: build: Resolve merge conflicts when pulling main -> dev
- f35c3c5d: docs(IndexPageContent): Update Home page styling for medium devices and add GitHub icon to Contribute button.
- 0de78513: build(deps): Bump react-magma-icons to 2.3.4
- ab2d3e18: fix(PageTemplates): Updates to Page Templates examples, removed work in progress label
- ffa94511: Update API pages that scroll horizontally on small screens.
- 9830302e: docs(versions): Add React Magma Versions page
- Updated dependencies [754c389b]
- Updated dependencies [ffa94511]
- Updated dependencies [9502d28a]
- Updated dependencies [0de78513]
- Updated dependencies [0de78513]
- Updated dependencies [0de78513]
- Updated dependencies [0de78513]
- Updated dependencies [0de78513]
- Updated dependencies [17ee57af]
  - react-magma-dom@3.1.2
  - @react-magma/charts@1.0.2
  - @react-magma/dropzone@1.0.3
  - @cengage-patterns/header@3.0.3
  - @react-magma/schema-renderer@1.0.3

## 4.0.4-next.12

### Patch Changes

- 0de78513c: build(deps): Bump react-magma-icons to 2.3.4
- Updated dependencies [0de78513c]
- Updated dependencies [0de78513c]
- Updated dependencies [0de78513c]
- Updated dependencies [0de78513c]
- Updated dependencies [0de78513c]
  - @react-magma/charts@1.0.2-next.1
  - react-magma-dom@3.1.2-next.4
  - @react-magma/dropzone@1.0.3-next.1
  - @cengage-patterns/header@3.0.3-next.1
  - @react-magma/schema-renderer@1.0.3-next.1

## 4.0.4-next.11

### Patch Changes

- 9830302e7: docs(versions): Add React Magma Versions page

## 4.0.4-next.10

### Patch Changes

- 677a0adae: docs: Various a11y fixes including duplicate IDs, missing alt attributes, missing aria-labels.

## 4.0.4-next.9

### Patch Changes

- c66969253: docs(appbar): Fix components overlapping in AppBar Tabs example.

## 4.0.4-next.8

### Patch Changes

- e4c07d07c: Update error page.

## 4.0.4-next.7

### Patch Changes

- Updated dependencies [9502d28a6]
  - react-magma-dom@3.1.2-next.3

## 4.0.4-next.6

### Patch Changes

- ab2d3e189: fix(PageTemplates): Updates to Page Templates examples, removed work in progress label

## 4.0.4-next.5

### Patch Changes

- ffa945119: Update API pages that scroll horizontally on small screens.
- Updated dependencies [ffa945119]
  - react-magma-dom@3.1.2-next.2

## 4.0.4-next.4

### Patch Changes

- Updated dependencies [754c389ba]
  - react-magma-dom@3.1.2-next.1

## 4.0.4-next.3

### Patch Changes

- 66c7daf7e: docs: Updating Sidebar to use our Accordion component.

## 4.0.4-next.2

### Patch Changes

- f35c3c5de: docs(IndexPageContent): Update Home page styling for medium devices and add GitHub icon to Contribute button.

## 4.0.4-next.1

### Patch Changes

- Updated dependencies [17ee57afe]
  - react-magma-dom@3.1.2-next.0
  - @react-magma/charts@1.0.2-next.0
  - @react-magma/dropzone@1.0.3-next.0
  - @react-magma/schema-renderer@1.0.3-next.0
  - @cengage-patterns/header@3.0.3-next.0

## 4.0.4-next.0

### Patch Changes

- 2b099eb59: build: Resolve merge conflicts when pulling main -> dev

## 4.0.3

### Patch Changes

- 663a334d: build(deps): bump gatsby-plugin-mdx from 1.10.1 to 2.14.1
- 663a334d: docs: Updating layout of props tables
- Updated dependencies [663a334d]
- Updated dependencies [663a334d]
- Updated dependencies [663a334d]
- Updated dependencies [663a334d]
- Updated dependencies [663a334d]
- Updated dependencies [663a334d]
- Updated dependencies [663a334d]
- Updated dependencies [663a334d]
- Updated dependencies [663a334d]
- Updated dependencies [663a334d]
- Updated dependencies [663a334d]
- Updated dependencies [663a334d]
- Updated dependencies [663a334d]
- Updated dependencies [663a334d]
- Updated dependencies [663a334d]
- Updated dependencies [663a334d]
  - react-magma-dom@3.1.1
  - @react-magma/charts@1.0.1
  - @react-magma/dropzone@1.0.2
  - @react-magma/schema-renderer@1.0.2
  - @cengage-patterns/header@3.0.2

## 4.0.3-next.17

### Patch Changes

- Updated dependencies [4a229b55c]
  - react-magma-dom@3.1.1-next.15

## 4.0.3-next.16

### Patch Changes

- Updated dependencies [6e0582249]
  - react-magma-dom@3.1.1-next.14

## 4.0.3-next.15

### Patch Changes

- de90d13fe: docs: Updating layout of props tables

## 4.0.3-next.14

### Patch Changes

- Updated dependencies [101269ae7]
  - react-magma-dom@3.1.1-next.13

## 4.0.3-next.13

### Patch Changes

- Updated dependencies [dac39a9a5]
  - react-magma-dom@3.1.1-next.12

## 4.0.3-next.12

### Patch Changes

- Updated dependencies [ad190dd9d]
  - react-magma-dom@3.1.1-next.11

## 4.0.3-next.11

### Patch Changes

- Updated dependencies [3fbb41fa2]
  - react-magma-dom@3.1.1-next.10

## 4.0.3-next.10

### Patch Changes

- Updated dependencies [3016a8e3f]
  - react-magma-dom@3.1.1-next.9

## 4.0.3-next.9

### Patch Changes

- Updated dependencies [e9e508d99]
  - react-magma-dom@3.1.1-next.8

## 4.0.3-next.8

### Patch Changes

- Updated dependencies [4fb880c9f]
  - react-magma-dom@3.1.1-next.7

## 4.0.3-next.7

### Patch Changes

- Updated dependencies [56f9cab83]
  - react-magma-dom@3.1.1-next.6

## 4.0.3-next.6

### Patch Changes

- Updated dependencies [79dd48126]
  - react-magma-dom@3.1.1-next.5

## 4.0.3-next.5

### Patch Changes

- Updated dependencies [c1a8c2664]
  - react-magma-dom@3.1.1-next.4

## 4.0.3-next.4

### Patch Changes

- Updated dependencies [e24d4229d]
  - react-magma-dom@3.1.1-next.3

## 4.0.3-next.3

### Patch Changes

- Updated dependencies [14de7d4bb]
  - react-magma-dom@3.1.1-next.2

## 4.0.3-next.2

### Patch Changes

- 4b181548: build(deps): bump gatsby-plugin-mdx from 1.10.1 to 2.14.1

## 4.0.3-next.1

### Patch Changes

- Updated dependencies [105cf25b]
  - react-magma-dom@3.1.1-next.1

## 4.0.3-next.0

### Patch Changes

- Updated dependencies [fc8a20bf]
  - react-magma-dom@3.1.1-next.0
  - @react-magma/charts@1.0.1-next.0
  - @react-magma/dropzone@1.0.2-next.0
  - @react-magma/schema-renderer@1.0.2-next.0
  - @cengage-patterns/header@3.0.2-next.0

## 4.0.2

### Patch Changes

- Updated dependencies [04e0a5a8]
  - react-magma-dom@3.1.0

## 4.0.1

### Patch Changes

- Updated dependencies [9cdfce87]
- Updated dependencies [9cdfce87]
- Updated dependencies [9cdfce87]
  - @react-magma/dropzone@1.0.1
  - @cengage-patterns/header@3.0.1
  - @react-magma/schema-renderer@1.0.1

## 4.0.0

### Major Changes

- b64e7bbdb: docs: update accordion inverse example
- 2979534ed: docs: updated alerts design guidelines
- b28163af4: docs: update buttons design guidelines
- 787017f90: ButtonGroup: New ButtonGroup component docs
- 732f5c908: fix(button): Update Buttons in docs to use ButtonGroup.
- c43ab1632: fixes for codesandbox examples in docs
- 187ebf455: docs: update badges in colors tiles
- 632302b7: docs: Update Datagrid `Row Colors` example
- 47f7778df: docs: update breakpoints container examples
- acd63007: docs: Clean up docs for all components. Ensure `isInverse` is documented.
- a46f65ee: - spinner: update `isInverse` example (#772)
  - tabs: update `isInverse` example (#765)
  - pagination: fix `Handle Page Change` example (#773)
  - table: fix `minWidth` example (#771)
  - tag: remove `internationalization` example (#764)
- e226b8597: docs: missing props tables fixes
- c33ca59e: docs: updated pdf file
- ad7310916: docs: update GitHub icon focus
- 8dd5e09c: docs: created design guidelines for button group
- 18848150: docs(modal): add `isInverse` example
- 41c9d8b17: docs: update react magma logo
- c187bed9e: docs: update docs header
- 81ab701bf: docs: updating dg images
- 9ca1827b2: feat: Update colors throughout various doc pages
- ccaaf77a2: feat: Updating docs sidebar to V3 styling.
- a4acd9ac6: docs: update typography and theming docs
- 50d3b20ee: homepage: updating home page with new design and rebrand colors
- 604e938d2: docs: updated several pages
- 0d9b45043: button/form: add spacing around form examples
  table: fix table inverse background color
- 03a2e365: various minor updates:

  - document DrawerPosition default
  - remove FormFieldContainer from docs as it's just an internal component
  - update color for List items
  - update table inverse example
  - fix typos
  - rename tags design page to tag

- cc23aacf6: toast: add toast `isInverse` example to docs
- 179b94086: docs: update theming example to version 3 theming

### Patch Changes

- Updated dependencies [9d8ae22c]
- Updated dependencies [e9e7a600]
- Updated dependencies [d70e4cf17]
- Updated dependencies [eeec9950]
- Updated dependencies [3a27353aa]
- Updated dependencies [3a27353aa]
- Updated dependencies [787017f90]
- Updated dependencies [732f5c908]
- Updated dependencies [8c17d7e8]
- Updated dependencies [23fc1b1a]
- Updated dependencies [ce262ae30]
- Updated dependencies [97ea53aca]
- Updated dependencies [e93d09159]
- Updated dependencies [733aa23b]
- Updated dependencies [058ddea9]
- Updated dependencies [c765e88d]
- Updated dependencies [b5c4415d]
- Updated dependencies [ab69379b]
- Updated dependencies [8690bbf3f]
- Updated dependencies [9ca1827b2]
- Updated dependencies [27e91f1e9]
- Updated dependencies [484578a87]
- Updated dependencies [c7adf03a4]
- Updated dependencies [a4acd9ac6]
- Updated dependencies [81b1b76d]
- Updated dependencies [7ab1d3c3]
- Updated dependencies [7cec9a9ab]
- Updated dependencies [ce9088243]
- Updated dependencies [133d2cf32]
- Updated dependencies [0d9b45043]
- Updated dependencies [a46f65ee]
- Updated dependencies [31dfdba9]
- Updated dependencies [41215ce1e]
- Updated dependencies [403e601a]
- Updated dependencies [7d66f867]
- Updated dependencies [cc23aacf6]
- Updated dependencies [ca2c61de6]
- Updated dependencies [465fd0fce]
  - react-magma-dom@3.0.0
  - @react-magma/dropzone@1.0.0

## 3.0.0-next.72

### Major Changes

- 632302b74: docs: Update Datagrid `Row Colors` example

## 3.0.0-next.71

### Patch Changes

- Updated dependencies [058ddea9b]
  - react-magma-dom@3.0.0-next.48

## 3.0.0-next.70

### Patch Changes

- Updated dependencies [ab69379bb]
  - react-magma-dom@3.0.0-next.47

## 3.0.0-next.69

### Patch Changes

- Updated dependencies [b5c4415da]
  - react-magma-dom@3.0.0-next.46

## 3.0.0-next.68

### Patch Changes

- Updated dependencies [7ab1d3c30]
  - react-magma-dom@3.0.0-next.45

## 3.0.0-next.67

### Patch Changes

- Updated dependencies [23fc1b1a1]
  - react-magma-dom@3.0.0-next.44

## 3.0.0-next.66

### Major Changes

- c33ca59e2: docs: updated pdf file

## 3.0.0-next.65

### Major Changes

- 8dd5e09ce: docs: created design guidelines for button group

## 3.0.0-next.64

### Patch Changes

- Updated dependencies [81b1b76d7]
  - react-magma-dom@3.0.0-next.43

## 3.0.0-next.63

### Major Changes

- 03a2e3657: various minor updates:

  - document DrawerPosition default
  - remove FormFieldContainer from docs as it's just an internal component
  - update color for List items
  - update table inverse example
  - fix typos
  - rename tags design page to tag

## 3.0.0-next.62

### Patch Changes

- Updated dependencies [f38b9dd97]
  - react-magma-dom@3.0.0-next.42

## 3.0.0-next.61

### Major Changes

- acd630071: docs: Clean up docs for all components. Ensure `isInverse` is documented.

## 3.0.0-next.60

### Patch Changes

- Updated dependencies [e9e7a6008]
  - react-magma-dom@3.0.0-next.41

## 3.0.0-next.59

### Patch Changes

- Updated dependencies [733aa23b7]
  - react-magma-dom@3.0.0-next.40

## 3.0.0-next.58

### Major Changes

- 188481504: docs(modal): add `isInverse` example

## 3.0.0-next.57

### Patch Changes

- Updated dependencies [7d66f867b]
  - react-magma-dom@3.0.0-next.39

## 3.0.0-next.56

### Patch Changes

- Updated dependencies [9d8ae22c6]
- Updated dependencies [403e601ae]
  - react-magma-dom@3.0.0-next.38

## 3.0.0-next.55

### Patch Changes

- Updated dependencies [31dfdba9e]
  - react-magma-dom@3.0.0-next.37

## 3.0.0-next.54

### Patch Changes

- Updated dependencies [eeec99508]
- Updated dependencies [8c17d7e86]
  - react-magma-dom@3.0.0-next.36

## 3.0.0-next.53

### Patch Changes

- Updated dependencies [c765e88d1]
  - react-magma-dom@3.0.0-next.35

## 3.0.0-next.52

### Major Changes

- a46f65eef: - spinner: update `isInverse` example (#772)
  - tabs: update `isInverse` example (#765)
  - pagination: fix `Handle Page Change` example (#773)
  - table: fix `minWidth` example (#771)
  - tag: remove `internationalization` example (#764)

### Patch Changes

- Updated dependencies [a46f65eef]
  - react-magma-dom@3.0.0-next.34

## 3.0.0-next.51

### Patch Changes

- Updated dependencies [d70e4cf17]
  - react-magma-dom@3.0.0-next.33

## 3.0.0-next.50

### Patch Changes

- Updated dependencies [2251bf681]
  - react-magma-dom@3.0.0-next.32

## 3.0.0-next.49

### Patch Changes

- Updated dependencies [e93d09159]
  - react-magma-dom@3.0.0-next.31

## 3.0.0-next.48

### Patch Changes

- Updated dependencies [41215ce1e]
  - react-magma-dom@3.0.0-next.30

## 3.0.0-next.47

### Major Changes

- e226b8597: docs: missing props tables fixes

## 3.0.0-next.46

### Major Changes

- 732f5c908: fix(button): Update Buttons in docs to use ButtonGroup.

### Patch Changes

- Updated dependencies [732f5c908]
  - react-magma-dom@3.0.0-next.29

## 3.0.0-next.45

### Patch Changes

- Updated dependencies [7cec9a9ab]
  - react-magma-dom@3.0.0-next.28

## 3.0.0-next.44

### Major Changes

- 187ebf455: docs: update badges in colors tiles

## 3.0.0-next.43

### Major Changes

- cc23aacf6: toast: add toast `isInverse` example to docs

### Patch Changes

- Updated dependencies [cc23aacf6]
  - react-magma-dom@3.0.0-next.27

## 3.0.0-next.42

### Patch Changes

- Updated dependencies [133d2cf32]
  - react-magma-dom@3.0.0-next.26

## 3.0.0-next.41

### Patch Changes

- Updated dependencies [ca2c61de6]
  - react-magma-dom@3.0.0-next.25

## 3.0.0-next.40

### Major Changes

- 787017f90: ButtonGroup: New ButtonGroup component docs

### Patch Changes

- Updated dependencies [787017f90]
  - react-magma-dom@3.0.0-next.24

## 3.0.0-next.39

### Major Changes

- 2979534ed: docs: updated alerts design guidelines

## 3.0.0-next.38

### Patch Changes

- Updated dependencies [3a27353aa]
- Updated dependencies [3a27353aa]
  - react-magma-dom@3.0.0-next.23

## 3.0.0-next.37

### Major Changes

- ad7310916: docs: update GitHub icon focus

## 3.0.0-next.36

### Patch Changes

- Updated dependencies [465fd0fce]
  - react-magma-dom@3.0.0-next.22

## 3.0.0-next.35

### Major Changes

- c43ab1632: fixes for codesandbox examples in docs

## 3.0.0-next.34

### Major Changes

- ccaaf77a2: feat: Updating docs sidebar to V3 styling.

## 3.0.0-next.33

### Patch Changes

- Updated dependencies [27e91f1e9]
  - react-magma-dom@3.0.0-next.21

## 3.0.0-next.32

### Major Changes

- c187bed9e: docs: update docs header

## 3.0.0-next.31

### Major Changes

- 179b94086: docs: update theming example to version 3 theming

## 3.0.0-next.30

### Major Changes

- 0d9b45043: button/form: add spacing around form examples
  table: fix table inverse background color

### Patch Changes

- Updated dependencies [0d9b45043]
  - react-magma-dom@3.0.0-next.20

## 3.0.0-next.29

### Major Changes

- b64e7bbdb: docs: update accordion inverse example

## 3.0.0-next.28

### Patch Changes

- Updated dependencies [97ea53aca]
  - react-magma-dom@3.0.0-next.19

## 3.0.0-next.27

### Major Changes

- 47f7778df: docs: update breakpoints container examples

## 3.0.0-next.26

### Patch Changes

- Updated dependencies [ce262ae30]
  - react-magma-dom@3.0.0-next.18

## 3.0.0-next.25

### Major Changes

- 41c9d8b17: docs: update react magma logo

## 3.0.0-next.24

### Patch Changes

- Updated dependencies [ce9088243]
  - react-magma-dom@3.0.0-next.17

## 3.0.0-next.23

### Major Changes

- 50d3b20ee: homepage: updating home page with new design and rebrand colors

## 3.0.0-next.22

### Major Changes

- 9ca1827b2: feat: Update colors throughout various doc pages

### Patch Changes

- Updated dependencies [9ca1827b2]
  - react-magma-dom@3.0.0-next.16

## 3.0.0-next.21

### Major Changes

- a4acd9ac6: docs: update typography and theming docs

### Patch Changes

- Updated dependencies [484578a87]
- Updated dependencies [a4acd9ac6]
  - react-magma-dom@3.0.0-next.15

## 3.0.0-next.20

### Major Changes

- 604e938d2: docs: updated several pages

## 3.0.0-next.19

### Major Changes

- b28163af4: docs: update buttons design guidelines

## 3.0.0-next.18

### Major Changes

- 81ab701bf: docs: updating dg images

## 3.0.0-next.17

### Patch Changes

- Updated dependencies [8690bbf3f]
  - react-magma-dom@3.0.0-next.14

## 3.0.0-next.16

### Major Changes

- 316d871bf: docs: updated guidelines images

## 3.0.0-next.15

### Patch Changes

- Updated dependencies [e1fba9d10]
  - react-magma-dom@3.0.0-next.13

## 3.0.0-next.14

### Patch Changes

- Updated dependencies [2c98589c]
  - react-magma-dom@3.0.0-next.12

## 3.0.0-next.13

### Patch Changes

- Updated dependencies [2aa4ebc0]
  - @cengage-patterns/header@3.0.0-next.1

## 3.0.0-next.12

### Patch Changes

- Updated dependencies [4eba5dc4]
  - react-magma-dom@3.0.0-next.11

## 3.0.0-next.11

### Patch Changes

- Updated dependencies [d2400a77]
  - react-magma-dom@3.0.0-next.10

## 3.0.0-next.10

### Patch Changes

- Updated dependencies [059d58fa]
  - react-magma-dom@3.0.0-next.9

## 3.0.0-next.9

### Patch Changes

- Updated dependencies [d74ec404]
  - react-magma-dom@3.0.0-next.8

## 3.0.0-next.8

### Patch Changes

- Updated dependencies [b0f75257]
- Updated dependencies [18afc4fc]
- Updated dependencies [8d0ecf2a]
- Updated dependencies [7659a0ba]
  - react-magma-dom@3.0.0-next.7

## 3.0.0-next.7

### Patch Changes

- Updated dependencies [b737f6cd]
  - react-magma-dom@3.0.0-next.6

## 3.0.0-next.6

### Patch Changes

- Updated dependencies [f545eb26]
  - react-magma-dom@3.0.0-next.5

## 3.0.0-next.5

### Major Changes

- 6839a984: docs: update design guideline images

## 2.2.14-next.4

### Patch Changes

- Updated dependencies [476c5023]
  - react-magma-dom@3.0.0-next.4

## 2.2.14-next.3

### Patch Changes

- Updated dependencies [6beb7283]
  - react-magma-dom@3.0.0-next.3

## 2.2.14-next.2

### Patch Changes

- Updated dependencies [26d70350]
  - react-magma-dom@3.0.0-next.2

## 2.2.14-next.1

### Patch Changes

- Updated dependencies [38fe6b4c]
  - react-magma-dom@3.0.0-next.1

## 2.2.14-next.0

### Patch Changes

- Updated dependencies [366b25af]
  - react-magma-dom@3.0.0-next.0
  - @react-magma/charts@1.0.0-next.0
  - @react-magma/dropzone@1.0.0-next.0
  - @react-magma/schema-renderer@1.0.0-next.0
  - @cengage-patterns/header@3.0.0-next.0

## 2.2.13

### Patch Changes

- 533a5ae3: docs: addressing a variety of documentation issues
- Updated dependencies [72db207d]
- Updated dependencies [533a5ae3]
- Updated dependencies [7ed798b5]
- Updated dependencies [a7e57b54]
  - react-magma-dom@2.5.11
  - @cengage-patterns/header@2.0.12
  - @react-magma/charts@0.0.4
  - @react-magma/dropzone@0.1.5
  - @react-magma/schema-renderer@0.0.12

## 2.2.12

### Patch Changes

- fdc6b27f: docs: addressing a variety of documentation issues
- Updated dependencies [fdc6b27f]
- Updated dependencies [fdc6b27f]
- Updated dependencies [fdc6b27f]
- Updated dependencies [fdc6b27f]
  - react-magma-dom@2.5.10
  - @cengage-patterns/header@2.0.11
  - @react-magma/charts@0.0.3
  - @react-magma/dropzone@0.1.4
  - @react-magma/schema-renderer@0.0.11

## 2.2.12-next.4

### Patch Changes

- Updated dependencies [72db207d]
  - react-magma-dom@2.5.10-next.3

## 2.2.12-next.3

### Patch Changes

- 533a5ae3: docs: addressing a variety of documentation issues
- Updated dependencies [533a5ae3]
  - @cengage-patterns/header@2.0.11-next.1

## 2.2.12-next.2

### Patch Changes

- Updated dependencies [7ed798b5]
  - react-magma-dom@2.5.10-next.2

## 2.2.12-next.1

### Patch Changes

- Updated dependencies [a7e57b54]
  - react-magma-dom@2.5.10-next.1

## 2.2.11

### Patch Changes

- Updated dependencies [e4c69ca5]
- Updated dependencies [39b2fc49]
- Updated dependencies [cbadaccb]
- Updated dependencies [27cad886]
- Updated dependencies [92e31554]
- Updated dependencies [6e481733]
- Updated dependencies [41522e87]
- Updated dependencies [5e9f8de5]
- Updated dependencies [ecd43306]
- Updated dependencies [a998c444]
- Updated dependencies [f14b3413]
- Updated dependencies [290efc90]
- Updated dependencies [8202898b]
- Updated dependencies [3ed0d7de]
- Updated dependencies [452e52d5]
- Updated dependencies [0fc84127]
- Updated dependencies [14b24dd7]
- Updated dependencies [ae7a1fc2]
- Updated dependencies [4f483f8f]
- Updated dependencies [3208cf6f]
  - react-magma-dom@2.5.10
  - @cengage-patterns/header@2.0.10
  - @react-magma/dropzone@0.1.3

## 2.2.10

### Patch Changes

- Updated dependencies [1fc0bbc0]
- Updated dependencies [1fc0bbc0]
- Updated dependencies [1fc0bbc0]
- Updated dependencies [1fc0bbc0]
- Updated dependencies [1fc0bbc0]
- Updated dependencies [1fc0bbc0]
- Updated dependencies [1fc0bbc0]
- Updated dependencies [1fc0bbc0]
- Updated dependencies [1fc0bbc0]
- Updated dependencies [1fc0bbc0]
- Updated dependencies [1fc0bbc0]
- Updated dependencies [1fc0bbc0]
- Updated dependencies [1fc0bbc0]
- Updated dependencies [1fc0bbc0]
- Updated dependencies [1fc0bbc0]
- Updated dependencies [1fc0bbc0]
- Updated dependencies [1fc0bbc0]
- Updated dependencies [1fc0bbc0]
- Updated dependencies [1fc0bbc0]
- Updated dependencies [1fc0bbc0]
  - react-magma-dom@2.5.9
  - @cengage-patterns/header@2.0.9
  - @react-magma/dropzone@0.1.2
  - @react-magma/charts@0.0.2
  - @react-magma/schema-renderer@0.0.10

## 2.2.10-next.11

### Patch Changes

- Updated dependencies [3208cf6f]
  - react-magma-dom@2.5.9-next.10

## 2.2.10-next.10

### Patch Changes

- Updated dependencies [5e9f8de5]
  - react-magma-dom@2.5.9-next.9

## 2.2.10-next.9

### Patch Changes

- Updated dependencies [ecd43306]
- Updated dependencies [8202898b]
  - react-magma-dom@2.5.9-next.8

## 2.2.10-next.8

### Patch Changes

- Updated dependencies [290efc90]
  - react-magma-dom@2.5.9-next.7

## 2.2.10-next.7

### Patch Changes

- Updated dependencies [3ed0d7de]
  - react-magma-dom@2.5.9-next.6

## 2.2.10-next.6

### Patch Changes

- Updated dependencies [4f483f8f]
  - react-magma-dom@2.5.9-next.5

## 2.2.10-next.5

### Patch Changes

- Updated dependencies [14b24dd7]
  - react-magma-dom@2.5.9-next.4

## 2.2.10-next.4

### Patch Changes

- Updated dependencies [ae7a1fc2]
  - react-magma-dom@2.5.9-next.3

## 2.2.10-next.3

### Patch Changes

- Updated dependencies [0fc84127]
  - react-magma-dom@2.5.9-next.2

## 2.2.10-next.2

### Patch Changes

- Updated dependencies [e4c69ca5]
- Updated dependencies [27cad886]
  - react-magma-dom@2.5.9-next.1

## 2.2.10-next.1

### Patch Changes

- Updated dependencies [a998c444]
  - @cengage-patterns/header@2.0.9-next.1

## 2.2.10-next.0

### Patch Changes

- Updated dependencies [cbadaccb]
  - react-magma-dom@2.5.9-next.0
  - @react-magma/charts@0.0.2-next.0
  - @react-magma/dropzone@0.1.2-next.0
  - @react-magma/schema-renderer@0.0.10-next.0
  - @cengage-patterns/header@2.0.9-next.0

## 2.2.9

### Patch Changes

- 1895ec11: docs: reverting back to v2 header
- Updated dependencies [444cd2bb]
- Updated dependencies [7b0c5714]
  - react-magma-dom@2.5.8
  - @react-magma/charts@0.0.1
  - @react-magma/dropzone@0.1.1
  - @react-magma/schema-renderer@0.0.9
  - @cengage-patterns/header@2.0.8

## 2.2.9-next.2

### Patch Changes

- Updated dependencies [444cd2bb]
  - react-magma-dom@2.5.8-next.1

## 2.2.9-next.1

### Patch Changes

- 1895ec11: docs: reverting back to v2 header

## 2.2.9-next.0

### Patch Changes

- Updated dependencies [7b0c5714]
  - react-magma-dom@2.5.8-next.0
  - @react-magma/charts@0.0.1-next.0
  - @react-magma/dropzone@0.1.1-next.0
  - @react-magma/schema-renderer@0.0.9-next.0
  - @cengage-patterns/header@2.0.8-next.0

## 2.2.8

### Patch Changes

- b4cc2a84: - Feature RM New Header
- Updated dependencies [465dc468]
- Updated dependencies [4da10cb8]
- Updated dependencies [1bbd5017]
- Updated dependencies [a23e8307]
- Updated dependencies [c9907a67]
- Updated dependencies [fb4741bd]
- Updated dependencies [6cbb9cf2]
- Updated dependencies [edbdda88]
- Updated dependencies [d3d61224]
- Updated dependencies [2e4f06d6]
- Updated dependencies [22749327]
- Updated dependencies [253fd1c1]
- Updated dependencies [dd443552]
- Updated dependencies [156c5c1e]
  - react-magma-dom@2.5.7
  - @react-magma/dropzone@0.1.0
  - @react-magma/charts@0.0.0
  - @react-magma/schema-renderer@0.0.8
  - @cengage-patterns/header@2.0.7

## 2.2.8-next.12

### Patch Changes

- Updated dependencies [edbdda88]
  - react-magma-dom@2.5.7-next.11

## 2.2.8-next.11

### Patch Changes

- Updated dependencies [22749327]
  - react-magma-dom@2.5.7-next.10

## 2.2.8-next.10

### Patch Changes

- Updated dependencies [c9907a67]
  - react-magma-dom@2.5.7-next.9

## 2.2.8-next.9

### Patch Changes

- Updated dependencies [fb4741bd]
  - react-magma-dom@2.5.7-next.8

## 2.2.8-next.8

### Patch Changes

- Updated dependencies [a23e8307]
- Updated dependencies [dd443552]
  - react-magma-dom@2.5.7-next.7

## 2.2.8-next.7

### Patch Changes

- Updated dependencies [1bbd5017]
  - react-magma-dom@2.5.7-next.6

## 2.2.8-next.6

### Patch Changes

- Updated dependencies [253fd1c1]
  - react-magma-dom@2.5.7-next.5

## 2.2.8-next.5

### Patch Changes

- Updated dependencies [156c5c1e]
  - react-magma-dom@2.5.7-next.4

## 2.2.8-next.4

### Patch Changes

- Updated dependencies [6cbb9cf2]
  - react-magma-dom@2.5.7-next.3

## 2.2.8-next.3

### Patch Changes

- Updated dependencies [2e4f06d6]
  - react-magma-dom@2.5.7-next.2

## 2.2.8-next.2

### Patch Changes

- Updated dependencies [4da10cb8]
  - react-magma-dom@2.5.7-next.1

## 2.2.8-next.1

### Patch Changes

- Updated dependencies [465dc468]
  - react-magma-dom@2.5.7-next.0
  - @react-magma/dropzone@0.1.0-next.2
  - @react-magma/schema-renderer@0.0.8-next.0
  - @cengage-patterns/header@2.0.7-next.0

## 2.2.8-next.0

### Patch Changes

- b4cc2a84: - Feature RM New Header
- Updated dependencies [d3d61224]
  - @react-magma/dropzone@0.1.0-next.1

## 2.2.7

### Patch Changes

- Updated dependencies [19ac34d7]
- Updated dependencies [2cdc9c2a]
- Updated dependencies [3435eede]
- Updated dependencies [5ac10dfb]
- Updated dependencies [cec68d47]
  - react-magma-dom@2.5.6
  - @react-magma/schema-renderer@0.0.7
  - @cengage-patterns/header@2.0.6

## 2.2.7-next.4

### Patch Changes

- Updated dependencies [5ac10dfb]
  - react-magma-dom@2.5.6-next.4

## 2.2.7-next.3

### Patch Changes

- Updated dependencies [3435eede]
  - react-magma-dom@2.5.6-next.3

## 2.2.7-next.2

### Patch Changes

- Updated dependencies [19ac34d7]
  - react-magma-dom@2.5.6-next.2

## 2.2.7-next.1

### Patch Changes

- Updated dependencies [cec68d47]
  - react-magma-dom@2.5.6-next.1

## 2.2.7-next.0

### Patch Changes

- Updated dependencies [2cdc9c2a]
  - react-magma-dom@2.5.6-next.0
  - @react-magma/schema-renderer@0.0.7-next.0
  - @cengage-patterns/header@2.0.6-next.0

## 2.2.6

### Patch Changes

- Updated dependencies [84507cc4]
- Updated dependencies [8771bbfe]
- Updated dependencies [ab506800]
  - react-magma-dom@2.5.5
  - @react-magma/schema-renderer@0.0.6
  - @cengage-patterns/header@2.0.5

## 2.2.6-next.2

### Patch Changes

- Updated dependencies [84507cc]
  - react-magma-dom@2.5.5-next.2

## 2.2.6-next.1

### Patch Changes

- Updated dependencies [ab506800]
  - react-magma-dom@2.5.5-next.1

## 2.2.6-next.0

### Patch Changes

- Updated dependencies [8771bbfe]
  - react-magma-dom@2.5.5-next.0
  - @react-magma/schema-renderer@0.0.6-next.0
  - @cengage-patterns/header@2.0.5-next.0

## 2.2.5

### Patch Changes

- Updated dependencies [ae57efe9]
- Updated dependencies [5ccb1dc2]
  - react-magma-dom@2.5.4
  - @react-magma/schema-renderer@0.0.5
  - @cengage-patterns/header@2.0.4

## 2.2.5-next.1

### Patch Changes

- Updated dependencies [5ccb1dc2]
  - react-magma-dom@2.5.4-next.1

## 2.2.5-next.0

### Patch Changes

- Updated dependencies [ae57efe9]
  - react-magma-dom@2.5.4-next.0
  - @react-magma/schema-renderer@0.0.5-next.0
  - @cengage-patterns/header@2.0.4-next.0

## 2.2.4

### Patch Changes

- Updated dependencies [52062bae]
  - react-magma-dom@2.5.3
  - @react-magma/schema-renderer@0.0.4
  - @cengage-patterns/header@2.0.3

## 2.2.4-next.0

### Patch Changes

- Updated dependencies [52062bae]
  - react-magma-dom@2.5.3-next.0
  - @react-magma/schema-renderer@0.0.4-next.0
  - @cengage-patterns/header@2.0.3-next.0

## 2.2.3

### Patch Changes

- Updated dependencies [4980c87a]
- Updated dependencies [ebdacccc]
- Updated dependencies [8ee194d4]
- Updated dependencies [aea1e089]
- Updated dependencies [21c2ac2e]
- Updated dependencies [12380623]
  - react-magma-dom@2.5.2
  - @react-magma/schema-renderer@0.0.3
  - @cengage-patterns/header@2.0.2

## 2.2.3-next.2

### Patch Changes

- Updated dependencies [ebdacccc]
- Updated dependencies [8ee194d4]
- Updated dependencies [aea1e089]
  - react-magma-dom@2.5.2-next.2

## 2.2.3-next.1

### Patch Changes

- Updated dependencies [4980c87a]
  - react-magma-dom@2.5.2-next.1

## 2.2.3-next.0

### Patch Changes

- Updated dependencies [21c2ac2e]
- Updated dependencies [12380623]
  - react-magma-dom@2.5.2-next.0
  - @react-magma/schema-renderer@0.0.3-next.0
  - @cengage-patterns/header@2.0.2-next.0

## 2.2.2

### Patch Changes

- Updated dependencies [95f30ed9]
- Updated dependencies [1fbd86f3]
- Updated dependencies [92579adb]
- Updated dependencies [c3b90d1d]
- Updated dependencies [3260fafb]
- Updated dependencies [e12e00cf]
- Updated dependencies [12d6d789]
- Updated dependencies [93ecc6c8]
- Updated dependencies [c5cec3f6]
  - react-magma-dom@2.5.1
  - @react-magma/schema-renderer@0.0.2
  - @cengage-patterns/header@2.0.1

## 2.2.2-next.6

### Patch Changes

- Updated dependencies [95f30ed]
- Updated dependencies [92579ad]
- Updated dependencies [12d6d78]
  - react-magma-dom@2.5.1-next.6

## 2.2.2-next.5

### Patch Changes

- Updated dependencies [c5cec3f6]
  - react-magma-dom@2.5.1-next.5

## 2.2.2-next.4

### Patch Changes

- Updated dependencies [e12e00c]
  - react-magma-dom@2.5.1-next.4

## 2.2.2-next.3

### Patch Changes

- Updated dependencies [93ecc6c8]
  - react-magma-dom@2.5.1-next.3

## 2.2.2-next.2

### Patch Changes

- Updated dependencies [c3b90d1d]
  - react-magma-dom@2.5.1-next.2

## 2.2.2-next.1

### Patch Changes

- Updated dependencies [1fbd86f3]
  - react-magma-dom@2.5.1-next.1

## 2.2.2-next.0

### Patch Changes

- Updated dependencies [3260fafb]
  - react-magma-dom@2.5.1-next.0
  - @react-magma/schema-renderer@0.0.2-next.0
  - @cengage-patterns/header@2.0.1-next.0

## 2.2.1

### Patch Changes

- Updated dependencies [8e3559c3]
- Updated dependencies [68b265d0]
- Updated dependencies [acc9219d]
- Updated dependencies [e5d29a5b]
- Updated dependencies [9a89c7af]
  - react-magma-dom@2.5.0
  - @react-magma/schema-renderer@0.0.1
  - @cengage-patterns/header@2.0.0

## 2.2.1-next.2

### Patch Changes

- Updated dependencies [68b265d0]
  - react-magma-dom@2.5.0-next.3

## 2.2.1-next.1

### Patch Changes

- Updated dependencies [acc9219d]
  - react-magma-dom@2.5.0-next.2

## 2.2.1-next.1

### Patch Changes

- Updated dependencies [8e3559c3]
  - react-magma-dom@2.5.0-next.1
  - @cengage-patterns/header@2.0.0-next.1

## 2.2.1-next.0

### Patch Changes

- Updated dependencies [9a89c7af]
  - react-magma-dom@2.4.1-next.0
  - @cengage-patterns/header@1.0.1-next.0

## 2.2.0

### Minor Changes

- f0a1882f: fix/controlled-toggle

  Update `Toggle` to have controlled and uncontrolled variants akin to `Checkbox`

### Patch Changes

- 6d2a2be6: chore: update icons
- Updated dependencies [f0a1882f]
- Updated dependencies [aaa4d559]
- Updated dependencies [88e2daee]
- Updated dependencies [b7f7e431]
- Updated dependencies [c49cda0e]
- Updated dependencies [1ceb9951]
- Updated dependencies [efb6f297]
- Updated dependencies [6d2a2be6]
- Updated dependencies [57e28ac7]
  - react-magma-dom@2.4.0
  - @cengage-patterns/header@1.0.0

## 2.2.0-next.6

### Patch Changes

- Updated dependencies [1ceb9951]
  - react-magma-dom@2.4.0-next.6
  - @cengage-patterns/header@1.0.0-next.6

## 2.2.0-next.5

### Minor Changes

- f0a1882f: fix/controlled-toggle

  Update `Toggle` to have controlled and uncontrolled variants akin to `Checkbox`

### Patch Changes

- 6d2a2be6: chore: update icons
- Updated dependencies [f0a1882f]
- Updated dependencies [6d2a2be6]
  - react-magma-dom@2.4.0-next.5
  - @cengage-patterns/header@1.0.0-next.5

## 2.1.12-alpha.4

### Patch Changes

- Updated dependencies [88e2daee]
  - react-magma-dom@2.4.0-alpha.4
  - @cengage-patterns/header@1.0.0-alpha.4

## 2.1.12-alpha.3

### Patch Changes

- Updated dependencies [aaa4d559]
  - react-magma-dom@2.4.0-alpha.3
  - @cengage-patterns/header@1.0.0-alpha.3

## 2.1.12-alpha.2

### Patch Changes

- Updated dependencies [b7f7e431]
- Updated dependencies [c49cda0e]
  - react-magma-dom@2.4.0-alpha.2
  - @cengage-patterns/header@1.0.0-alpha.2

## 2.1.12-alpha.1

### Patch Changes

- Updated dependencies [efb6f297]
  - react-magma-dom@2.3.13-alpha.1
  - @cengage-patterns/header@0.1.3-alpha.1

## 2.1.12-alpha.0

### Patch Changes

- Updated dependencies [57e28ac7]
  - react-magma-dom@2.3.13-alpha.0
  - @cengage-patterns/header@0.1.3-alpha.0

## 2.1.11

### Patch Changes

- Updated dependencies [d0a7687d]
  - react-magma-dom@2.3.12
  - @cengage-patterns/header@0.1.2

## 2.1.11-alpha.0

### Patch Changes

- Updated dependencies [d0a7687d]
  - react-magma-dom@2.3.12-alpha.0
  - @cengage-patterns/header@0.1.2-alpha.0

## 2.1.10

### Patch Changes

- Updated dependencies [d306c99e]
  - react-magma-dom@2.3.11
  - @cengage-patterns/header@0.1.1
  - react-magma-icons@2.0.4

All notable changes to this project will be documented in this file.
See [Conventional Commits](https://conventionalcommits.org) for commit guidelines.

### 2.1.10-alpha.1 (2021-04-20)

**Note:** Version bump only for package react-magma-docs

### 2.1.10-alpha.0 (2021-04-15)

**Note:** Version bump only for package react-magma-docs

### 2.1.9 (2021-04-14)

**Note:** Version bump only for package react-magma-docs

### 2.1.9-alpha.15 (2021-04-14)

**Note:** Version bump only for package react-magma-docs

### 2.1.9-alpha.14 (2021-04-13)

**Note:** Version bump only for package react-magma-docs

### 2.1.9-alpha.13 (2021-04-07)

**Note:** Version bump only for package react-magma-docs

### 2.1.9-alpha.12 (2021-04-07)

**Note:** Version bump only for package react-magma-docs

### 2.1.9-alpha.11 (2021-04-06)

**Note:** Version bump only for package react-magma-docs

### 2.1.9-alpha.10 (2021-04-06)

**Note:** Version bump only for package react-magma-docs

### 2.1.9-alpha.9 (2021-04-05)

**Note:** Version bump only for package react-magma-docs

### 2.1.9-alpha.8 (2021-04-02)

**Note:** Version bump only for package react-magma-docs

### 2.1.9-alpha.7 (2021-04-02)

**Note:** Version bump only for package react-magma-docs

### 2.1.9-alpha.6 (2021-04-01)

**Note:** Version bump only for package react-magma-docs

### 2.1.9-alpha.5 (2021-03-31)

**Note:** Version bump only for package react-magma-docs

### 2.1.9-alpha.4 (2021-03-31)

**Note:** Version bump only for package react-magma-docs

### 2.1.9-alpha.3 (2021-03-30)

**Note:** Version bump only for package react-magma-docs

### 2.1.9-alpha.2 (2021-03-30)

**Note:** Version bump only for package react-magma-docs

### 2.1.9-alpha.1 (2021-03-29)

**Note:** Version bump only for package react-magma-docs

### 2.1.9-alpha.0 (2021-03-25)

**Note:** Version bump only for package react-magma-docs

### 2.1.8 (2021-03-24)

**Note:** Version bump only for package react-magma-docs

### 2.1.8-alpha.13 (2021-03-23)

**Note:** Version bump only for package react-magma-docs

### 2.1.8-alpha.12 (2021-03-23)

**Note:** Version bump only for package react-magma-docs

### 2.1.8-alpha.11 (2021-03-18)

**Note:** Version bump only for package react-magma-docs

### 2.1.8-alpha.10 (2021-03-17)

**Note:** Version bump only for package react-magma-docs

### 2.1.8-alpha.9 (2021-03-15)

**Note:** Version bump only for package react-magma-docs

### 2.1.8-alpha.8 (2021-03-15)

**Note:** Version bump only for package react-magma-docs

### 2.1.8-alpha.7 (2021-03-15)

**Note:** Version bump only for package react-magma-docs

### 2.1.8-alpha.6 (2021-03-12)

**Note:** Version bump only for package react-magma-docs

### 2.1.8-alpha.5 (2021-03-12)

**Note:** Version bump only for package react-magma-docs

### 2.1.8-alpha.4 (2021-03-11)

**Note:** Version bump only for package react-magma-docs

### 2.1.8-alpha.3 (2021-03-11)

**Note:** Version bump only for package react-magma-docs

### 2.1.8-alpha.2 (2021-03-09)

**Note:** Version bump only for package react-magma-docs

### 2.1.8-alpha.1 (2021-03-09)

**Note:** Version bump only for package react-magma-docs

### 2.1.8-alpha.0 (2021-03-05)

**Note:** Version bump only for package react-magma-docs

### 2.1.7 (2021-03-01)

**Note:** Version bump only for package react-magma-docs

### 2.1.7-alpha.4 (2021-02-26)

**Note:** Version bump only for package react-magma-docs

### 2.1.7-alpha.3 (2021-02-26)

**Note:** Version bump only for package react-magma-docs

### 2.1.7-alpha.2 (2021-02-26)

**Note:** Version bump only for package react-magma-docs

### 2.1.7-alpha.1 (2021-02-24)

**Note:** Version bump only for package react-magma-docs

### 2.1.7-alpha.0 (2021-02-22)

**Note:** Version bump only for package react-magma-docs

### 2.1.6 (2021-02-22)

**Note:** Version bump only for package react-magma-docs

### 2.1.6-alpha.3 (2021-02-19)

**Note:** Version bump only for package react-magma-docs

### 2.1.6-alpha.2 (2021-02-19)

**Note:** Version bump only for package react-magma-docs

### 2.1.6-alpha.1 (2021-02-19)

**Note:** Version bump only for package react-magma-docs

### 2.1.6-alpha.0 (2021-02-19)

**Note:** Version bump only for package react-magma-docs

### 2.1.5 (2021-02-18)

**Note:** Version bump only for package react-magma-docs

### 2.1.4-alpha.5 (2021-02-12)

**Note:** Version bump only for package react-magma-docs

### 2.1.5-alpha.0 (2021-02-18)

**Note:** Version bump only for package react-magma-docs

### 2.1.4 (2021-02-18)

**Note:** Version bump only for package react-magma-docs

### 2.1.4-alpha.13 (2021-02-18)

**Note:** Version bump only for package react-magma-docs

### 2.1.4-alpha.12 (2021-02-17)

**Note:** Version bump only for package react-magma-docs

### 2.1.4-alpha.11 (2021-02-17)

**Note:** Version bump only for package react-magma-docs

### 2.1.4-alpha.10 (2021-02-17)

### Bug Fixes

- **table:** duplicate exports ([1583413](https://github.com/cengage/react-magma/commit/15834130d3aa24ecbe5f479632b74081fa0ab5c9))

### 2.1.4-alpha.9 (2021-02-17)

**Note:** Version bump only for package react-magma-docs

### 2.1.4-alpha.8 (2021-02-17)

**Note:** Version bump only for package react-magma-docs

### 2.1.4-alpha.7 (2021-02-17)

**Note:** Version bump only for package react-magma-docs

### 2.1.4-alpha.6 (2021-02-12)

**Note:** Version bump only for package react-magma-docs

### 2.1.4-alpha.5 (2021-02-12)

**Note:** Version bump only for package react-magma-docs

> > > > > > > dev

### 2.1.4-alpha.4 (2021-02-12)

**Note:** Version bump only for package react-magma-docs

### 2.1.4-alpha.3 (2021-02-05)

**Note:** Version bump only for package react-magma-docs

### 2.1.4-alpha.2 (2021-01-29)

**Note:** Version bump only for package react-magma-docs

### 2.1.4-alpha.1 (2021-01-26)

**Note:** Version bump only for package react-magma-docs

### 2.1.4-alpha.0 (2021-01-26)

**Note:** Version bump only for package react-magma-docs

### 2.1.3 (2021-01-25)

**Note:** Version bump only for package react-magma-docs

### 2.1.3-alpha.5 (2021-01-25)

**Note:** Version bump only for package react-magma-docs

### 2.1.3-alpha.4 (2021-01-25)

**Note:** Version bump only for package react-magma-docs

### 2.1.3-alpha.3 (2021-01-22)

**Note:** Version bump only for package react-magma-docs

### 2.1.3-alpha.2 (2021-01-22)

**Note:** Version bump only for package react-magma-docs

### 2.1.3-alpha.1 (2021-01-21)

**Note:** Version bump only for package react-magma-docs

### 2.1.3-alpha.0 (2021-01-20)

**Note:** Version bump only for package react-magma-docs

### 2.1.2 (2021-01-20)

**Note:** Version bump only for package react-magma-docs

### 2.1.2-alpha.10 (2021-01-19)

**Note:** Version bump only for package react-magma-docs

### 2.1.2-alpha.9 (2021-01-19)

**Note:** Version bump only for package react-magma-docs

### 2.1.2-alpha.8 (2021-01-19)

**Note:** Version bump only for package react-magma-docs

### 2.1.2-alpha.7 (2021-01-15)

**Note:** Version bump only for package react-magma-docs

### 2.1.2-alpha.6 (2021-01-14)

**Note:** Version bump only for package react-magma-docs

### 2.1.2-alpha.5 (2021-01-14)

**Note:** Version bump only for package react-magma-docs

### 2.1.2-alpha.4 (2021-01-14)

**Note:** Version bump only for package react-magma-docs

### 2.1.2-alpha.3 (2021-01-11)

**Note:** Version bump only for package react-magma-docs

### 2.1.2-alpha.2 (2021-01-08)

**Note:** Version bump only for package react-magma-docs

### 2.1.2-alpha.1 (2021-01-06)

**Note:** Version bump only for package react-magma-docs

### 2.1.2-alpha.0 (2021-01-05)

**Note:** Version bump only for package react-magma-docs

### 2.1.1 (2020-12-30)

**Note:** Version bump only for package react-magma-docs

### 2.1.1-alpha.10 (2020-12-30)

**Note:** Version bump only for package react-magma-docs

### 2.1.1-alpha.9 (2020-12-30)

**Note:** Version bump only for package react-magma-docs

### 2.1.1-alpha.8 (2020-12-30)

**Note:** Version bump only for package react-magma-docs

### 2.1.1-alpha.7 (2020-12-29)

**Note:** Version bump only for package react-magma-docs

### 2.1.1-alpha.6 (2020-12-29)

**Note:** Version bump only for package react-magma-docs

### 2.1.1-alpha.5 (2020-12-22)

**Note:** Version bump only for package react-magma-docs

### 2.1.1-alpha.4 (2020-12-17)

**Note:** Version bump only for package react-magma-docs

### 2.1.1-alpha.3 (2020-12-17)

**Note:** Version bump only for package react-magma-docs

### 2.1.1-alpha.2 (2020-12-17)

**Note:** Version bump only for package react-magma-docs

### 2.1.1-alpha.1 (2020-12-17)

**Note:** Version bump only for package react-magma-docs

### [2.1.1-alpha.0](https://github.com/cengage/react-magma/compare/react-magma-docs@2.1.0...react-magma-docs@2.1.1-alpha.0) (2020-12-11)

### Bug Fixes

- **dropdown:** add interfaces with default props, testids ([65d15d7](https://github.com/cengage/react-magma/commit/65d15d70131cf45d40622f41e45bd96284729c10))
- **npm:** remove nexus from package-locks ([1f1d8a9](https://github.com/cengage/react-magma/commit/1f1d8a95ba7ba30e2230b2ae4420fa5d7483f9ee))

## [2.1.0](https://github.com/cengage/react-magma/compare/react-magma-docs@2.1.0...react-magma-docs@2.1.0) (2020-12-08)

### Features

- **loadingindicator, progressbar, spinner:** use new spacing ([513fa48](https://github.com/cengage/react-magma/commit/513fa487348b06386648f7a93571c058883d37cc))
- **progress bar:** update spacing and animation, docs fixes ([221c944](https://github.com/cengage/react-magma/commit/221c9445b8e7f6ab47ad22c1bd950958da3bc535))
- **spinner, progressbar:** allow string or number for size ([e6030d5](https://github.com/cengage/react-magma/commit/e6030d56d3e386fe906ef426c5655bd53bdf1620))

### Bug Fixes

- **dropdown:** remove auto focus of button on close ([2d9a27c](https://github.com/cengage/react-magma/commit/2d9a27c6c62165f6b8614ede80a6f5899c12c4af))
- **tabs:** allow for custom onClick on individual tab ([b3f598a](https://github.com/cengage/react-magma/commit/b3f598af11ca9a7d4a2a82accaa84d2dc865075a))

## 2.0.0-beta.137 (2020-11-20)

## 2.0.0 (2020-11-19)

## 2.0.0-beta.136 (2020-11-19)

## 2.0.0-beta.135 (2020-11-19)

## 2.0.0-beta.134 (2020-11-19)

### Features

- **select:** add placeholder prop to override i18n default ([818809c](https://github.com/cengage/react-magma/commit/818809c0e4e50cbbe2dee09f5bb218eb36a1784a))

## 2.0.0-beta.133 (2020-11-18)

## 2.0.0-beta.132 (2020-11-18)

### Features

- **dropdown:** update dropdown spacing ([2204d0f](https://github.com/cengage/react-magma/commit/2204d0fe45560cb058ff891a4d842bb20e984b23))

## 2.0.0-beta.131 (2020-11-17)

## 2.0.0-beta.130 (2020-11-17)

### Features

- **date-picker:** lowercase placeholder text ([2202013](https://github.com/cengage/react-magma/commit/2202013e663ccde2e330f1df50ccc7774d56882f))

## 2.0.0-beta.129 (2020-11-17)

## 2.0.0-beta.128 (2020-11-17)

## 2.0.0-beta.127 (2020-11-17)

## 2.0.0-beta.126 (2020-11-17)

## 2.0.0-beta.125 (2020-11-13)

## 2.0.0-beta.124 (2020-11-12)

## 2.0.0-beta.123 (2020-11-12)

## 2.0.0-beta.122 (2020-11-12)

### Features

- **docs:** sort prop tables ([1a19fd7](https://github.com/cengage/react-magma/commit/1a19fd749ba1c548d07d76f5230ea64b110c1f3e))

## 2.0.0-beta.121 (2020-11-12)

## 2.0.0-beta.120 (2020-11-11)

### ⚠ BREAKING CHANGES

- **hyperlink:** removing prop from typescript interface

### Features

- **docs:** improve props table generation ([4d52c61](https://github.com/cengage/react-magma/commit/4d52c61aff0e90f68d69340e2250a56c2ebb2311))
- **input:** apply new spacing scale to inputs ([b6f75e4](https://github.com/cengage/react-magma/commit/b6f75e4b075dc2c4efff986547b68785e0361c7d))
- **spacing scale:** addition spacing scale value ([b62c677](https://github.com/cengage/react-magma/commit/b62c677ccaf18534ba72578d60c1569205d07a4b))

### Bug Fixes

- **hyperlink:** remove href prop ([ae221db](https://github.com/cengage/react-magma/commit/ae221dba3d4e1be4ab30f5e736051de3b519ff17))

## 2.0.0-beta.119 (2020-11-09)

## 2.0.0-beta.118 (2020-11-09)

## 2.0.0-beta.117 (2020-11-09)

### Features

- **date-picker:** add onChange prop for generic state changes ([2ad33e6](https://github.com/cengage/react-magma/commit/2ad33e6b4926026287240eb4fecefc050a08d5ac))

### Bug Fixes

- **docs:** fix linking of icons/legacy-selects ([e07b388](https://github.com/cengage/react-magma/commit/e07b38849e9e89a260e087879b6bd6050f30563e))

## 2.0.0-beta.116 (2020-11-03)

### Features

- **select:** allow for custom dropdown indicator ([45f2d0d](https://github.com/cengage/react-magma/commit/45f2d0d3e27ed53185bbc2511180657e57ffa8e4))

## 2.0.0-beta.115 (2020-11-02)

## 2.0.0-beta.114 (2020-10-30)

### ⚠ BREAKING CHANGES

- **linkbutton:** removed LinkButton component

### Features

- **card:** give inverse cards default bgcolor, add context for inverse ([4549420](https://github.com/cengage/react-magma/commit/4549420d06df33d9905f8d35975ed3705b531bb0))
- **docs:** generate prop tables from ts definitions ([7f34e1e](https://github.com/cengage/react-magma/commit/7f34e1e142553fbeb8052abfb628a29c9ea954b9))
- **linkbutton:** remove link button component ([99fe51f](https://github.com/cengage/react-magma/commit/99fe51f7fe34f75a62d5b7d5ff89e02b933ac677))

## 2.0.0-beta.113 (2020-10-29)

### ⚠ BREAKING CHANGES

- **multiple:** removed unused props from some components

### Code Refactoring

- **multiple:** clean up prop interfaces, props tables in docs ([04b1ce3](https://github.com/cengage/react-magma/commit/04b1ce38fc255018dd33ada8285eddcd447b7b39))

## 2.0.0-beta.112 (2020-10-23)

## 2.0.0-beta.111 (2020-10-22)

## 2.0.0-beta.110 (2020-10-21)

## 2.0.0-beta.109 (2020-10-21)

### ⚠ BREAKING CHANGES

- **magma theme:** name change in magma theme -- pop01 to pop

### Features

- **magma theme:** change pop01 to pop in color names ([c125d05](https://github.com/cengage/react-magma/commit/c125d05a0d3f2f58f9cd6722bba33ca0cee70e53))

### Bug Fixes

- **forward-refs:** fix types in components with forwardRef ([b8cbcd4](https://github.com/cengage/react-magma/commit/b8cbcd4be5c794dbeb47334fc649137387e708d3))

## 2.0.0-beta.108 (2020-10-20)

### Features

- **typography:** reorgainze heading and paragraph styles ([d77d045](https://github.com/cengage/react-magma/commit/d77d045b5ee1ca2c92f0020ced5403938383a0f0))

## 2.0.0-beta.107 (2020-10-19)

## 2.0.0-beta.106 (2020-10-19)

### ⚠ BREAKING CHANGES

- **magma theme:** Color name changes in Magma theme

### Features

- **magma theme:** change color names to remove 01 from names ([a8aeb6c](https://github.com/cengage/react-magma/commit/a8aeb6c5813b002ef316ff2fd1a37482cced1570))
- **paragrph, heading:** change prop names ([4f4591c](https://github.com/cengage/react-magma/commit/4f4591c1168355cc68d7eef93bdcd88fe4698c48))

### Bug Fixes

- **docs:** add missing colon ([839464e](https://github.com/cengage/react-magma/commit/839464e74c14d9206c68179ecd8310690e61b7a0))

## 2.0.0-beta.105 (2020-10-16)

### ⚠ BREAKING CHANGES

- **alert-base:** removed undocumented props used only internally from Alert

### Features

- **alert-base:** create AlertBase component to share internally ([e2e2dfc](https://github.com/cengage/react-magma/commit/e2e2dfcc9ace426aea82cc6102affe30e5500796))

## 2.0.0-beta.104 (2020-10-16)

## 2.0.0-beta.103 (2020-10-16)

### ⚠ BREAKING CHANGES

- **hyperlink:** component name change for Hyperlink

### Features

- **hyperlink:** Change name from HyperLink to Hyperlink ([5aba7dc](https://github.com/cengage/react-magma/commit/5aba7dcef9c4af060bd373f46e45c94ad45eb6c9))

## 2.0.0-beta.102 (2020-10-16)

### Bug Fixes

- **visuallyhidden:** add testid, also add testid to missing prop tables ([917bf1c](https://github.com/cengage/react-magma/commit/917bf1c8feedc93c7c445016363054a45c213c5e))

## 2.0.0-beta.101 (2020-10-16)

## 2.0.0-beta.100 (2020-10-16)

### ⚠ BREAKING CHANGES

- **radio-group:** isRequired prop changed to required in RadioGroup
- **multi:** prop name change

### Features

- **multi:** change isDisabled prop to disabled ([9d5c57b](https://github.com/cengage/react-magma/commit/9d5c57bd802f9dcf7cac58deda60dd8843087457))
- **radio-group:** isRequired prop renamed to required ([aae29e3](https://github.com/cengage/react-magma/commit/aae29e3ffb6fb6c5235473d0d10d75b0f7157fac))

## 2.0.0-beta.99 (2020-10-16)

### Features

- **typography:** remove span component ([adc32e2](https://github.com/cengage/react-magma/commit/adc32e2f4c5271256d0acd2ecfdd33b77a71ec20))

### Bug Fixes

- **docs:** change docs main-nav to buttons ([544c9d3](https://github.com/cengage/react-magma/commit/544c9d37575fc800887ea42c16a3c18d64b33af3))
- **docs:** fix skiplinks in doc to not prevent any clicks ([af2bd7b](https://github.com/cengage/react-magma/commit/af2bd7b4d92c8c21f89bf6e95edce73e03849fbb))
- **docs:** maintain sidebar location ([665362d](https://github.com/cengage/react-magma/commit/665362da26d2226202e7bf960d3e6692c4d54c26))
- **docs:** move skiplink back up to first ([cd68797](https://github.com/cengage/react-magma/commit/cd687970be84d82244669fdb8591d60bf33fb65b))
- **docs:** set focus and scroll to active section when clicking nav bar ([60d5f9a](https://github.com/cengage/react-magma/commit/60d5f9a04ec1ab0046bd7efa84406ced8956c264))
- **docs:** switch to event handler for focus and movement ([4d15af8](https://github.com/cengage/react-magma/commit/4d15af85a43f613b39719e7b3e6cb7539fc21d1c))

## 2.0.0-beta.98 (2020-10-14)

### Features

- **tabs:** add keyboard instructions to aria-label ([35b8621](https://github.com/cengage/react-magma/commit/35b86211edd02292b68ff62f7d72394ec5f6f10a))

### Bug Fixes

- **docs:** fix subnavs for doc sections ([f685a9e](https://github.com/cengage/react-magma/commit/f685a9eb853e5f06451898991c7385f41bb65c76))

## 2.0.0-beta.97 (2020-10-13)

### Features

- **tabs:** remove index prop ([a0828fe](https://github.com/cengage/react-magma/commit/a0828feb9dfdb6fcf9309eb6c1072a3d97691f99))

## 2.0.0-beta.96 (2020-10-13)

### Features

- **tabs:** create hook for shared tabs functionality ([31a4e96](https://github.com/cengage/react-magma/commit/31a4e96685dcad3afa11712f5beaba8ba426c202))

## 2.0.0-beta.95 (2020-10-08)

### ⚠ BREAKING CHANGES

- **tabs:** prop change

### Features

- **nav tabs:** styles for nav tabs ([17a031d](https://github.com/cengage/react-magma/commit/17a031df84522399a4d43f37c1a08fa966170d0c))
- **nav tabs:** very start of nav tabs ([3d9f02d](https://github.com/cengage/react-magma/commit/3d9f02d09671814087999d3db8e880498a73a784))
- **tabs:** disabled prop changed to isDisabled for Tab ([21e13a4](https://github.com/cengage/react-magma/commit/21e13a45fe65c05cf403ddc11de2d8399f4aa99c))

## 2.0.0-beta.94 (2020-10-01)

## 2.0.0-beta.93 (2020-10-01)

## 2.0.0-beta.92 (2020-10-01)

## 2.0.0-beta.91 (2020-10-01)

## 2.0.0-beta.90 (2020-10-01)

## 2.0.0-beta.89 (2020-09-30)

### Bug Fixes

- **tabs:** a11y enhancements for tablist and tab ([ad910eb](https://github.com/cengage/react-magma/commit/ad910eb1a9030ce2df44faeba3fba06639830ade))
- **tabs:** fix string type in tabs api table ([79ed8d6](https://github.com/cengage/react-magma/commit/79ed8d62b91886c46c9feb8c16f7640aa2710075))

## 2.0.0-beta.88 (2020-09-30)

## 2.0.0-beta.87 (2020-09-30)

## 2.0.0-beta.86 (2020-09-29)

### Bug Fixes

- **checkbox, toggle:** fix aria-describedby casing, add error examples ([697053f](https://github.com/cengage/react-magma/commit/697053fa148a959ecf444f407c8d0db40f50dac3))
- **radio, checkbox, toggle:** fix styles, update docs, small refactor ([103786e](https://github.com/cengage/react-magma/commit/103786e207730fb43707d05f5b7f362d724fb08f))

## 2.0.0-beta.85 (2020-09-29)

## 2.0.0-beta.84 (2020-09-29)

### Features

- **checkbox, toggle:** add error message ([c292f78](https://github.com/cengage/react-magma/commit/c292f7829840cbd875df9ce8d0d2b082432a30f7))
- **dropdown:** dropdown header in menu group can be node ([2f3379e](https://github.com/cengage/react-magma/commit/2f3379e00cd65f8922301ba19c461e32b5688348))
- **radio buttons:** more error state ([fc5a849](https://github.com/cengage/react-magma/commit/fc5a849f7bff25e680de46b30fecefe872d47d5c))

## 2.0.0-beta.83 (2020-09-24)

### Features

- **dropdown:** add a DropdownMenuGroup component for role="group" ([501590b](https://github.com/cengage/react-magma/commit/501590bac057346a5d12b62d1821766178d81ca8))

## 2.0.0-beta.82 (2020-09-23)

### Features

- **radio buttons:** add error styles for radio buttons ([10f7e51](https://github.com/cengage/react-magma/commit/10f7e51cdd7613ab45fa8c00dad89773a4c6ae10))

## 2.0.0-beta.81 (2020-09-23)

## 2.0.0-beta.80 (2020-09-23)

## 2.0.0-beta.79 (2020-09-23)

### Features

- **indeterminate-checkbox:** add announce text for all statuses ([56b52b0](https://github.com/cengage/react-magma/commit/56b52b042c4f65b547093650d6a18cb490a7b6d7))
- **radio:** adding error message prop to radio group ([0d779b4](https://github.com/cengage/react-magma/commit/0d779b4868293283093c08a7204c1f528b3a5ff4))
- **timepicker:** add minuteStep prop ([09770ed](https://github.com/cengage/react-magma/commit/09770ed1b7b9b7286a5c4767afde39c693a3a19b))
- **timepicker:** default step to 1 min ([2ac7ce4](https://github.com/cengage/react-magma/commit/2ac7ce4e87c46e0c97996d65fbfdd215f290755d))

### Bug Fixes

- **docs:** fix icon dependency ([387e639](https://github.com/cengage/react-magma/commit/387e6399783f4f5f0d6dcdd0179c4cbf06945d71))
- fix merge error ([3d884bc](https://github.com/cengage/react-magma/commit/3d884bc9758418a4f100c9e072978d8f8488ab8c))
- **docs:** use correct icons version ([df11363](https://github.com/cengage/react-magma/commit/df11363671ad43a382de5de677d3cb06f90899e4))

## 2.0.0-beta.78 (2020-09-18)

## 2.0.0-beta.77 (2020-09-17)

## 2.0.0-beta.76 (2020-09-15)

## 2.0.0-beta.75 (2020-09-15)

## 2.0.0-beta.74 (2020-09-15)

### Features

- **selects:** fixed generic type for custom items ([009055a](https://github.com/cengage/react-magma/commit/009055ae2f6b3ca4a15fecb389ba2e2ffdcafea6))

## 2.0.0-beta.73 (2020-09-15)

### Bug Fixes

- **docs:** fix build ([785b49a](https://github.com/cengage/react-magma/commit/785b49a98c949506a05484a06cdb9251591d0e3f))
- **docs:** fix icon dump ([916ae5a](https://github.com/cengage/react-magma/commit/916ae5a2d0e83bd0972a530cf6f54d61c0c4a6f9))
- **docs:** fix issues from hoisting ([0034350](https://github.com/cengage/react-magma/commit/0034350e7c0c095f435d73e0650a141f85aa5b12))
- **docs:** ignore package-lock ([5cd3499](https://github.com/cengage/react-magma/commit/5cd349936fb7fb6f1c59c1cf538d8193bd224b71))
- **docs:** rollback dependency upgrades ([a4faf3d](https://github.com/cengage/react-magma/commit/a4faf3d65edf1eb06d783a6304cfb73768935ea8))
- **platform:** platform/docs-level a11y fixes ([c4f8a5d](https://github.com/cengage/react-magma/commit/c4f8a5d8e30abc88f5508ec7fc61d97463bff802))
- fix build commands ([610b105](https://github.com/cengage/react-magma/commit/610b105334fc06c9e7a9dc101406c37b7db0fb5b))

## 2.0.0-beta.72 (2020-09-11)

### Bug Fixes

- **dropdown:** some dropdown a11y fixes ([27670bc](https://github.com/cengage/react-magma/commit/27670bc56c60f85a4158908dcd2d2c16ac4dc7aa))
- **landing page nav:** fix bug with nav due to merge error ([6293256](https://github.com/cengage/react-magma/commit/6293256abd2278ce21fefdd50c1abec098ec84cc))

## 2.0.0-beta.71 (2020-09-10)

### Features

- **headings:** move heading font-weights to theme ([0377732](https://github.com/cengage/react-magma/commit/03777327f411b01e57da22e7eb87309fab285316))
- **icons:** alias icon variations that only have a single variation ([7e31832](https://github.com/cengage/react-magma/commit/7e31832f89abf4def1cbaf4bb6b50bf4138b5b82))
- **internationalization:** template strings for select i18n ([6706972](https://github.com/cengage/react-magma/commit/6706972de4f902d22af9d15dc14d24989149daf6))
- **selects:** removal of reference to downshift and i18n ([e34d824](https://github.com/cengage/react-magma/commit/e34d824e0ea5d7d9b36e6fc4a31af381496c7a7b))
- **span:** add bold, italic props ([01c5922](https://github.com/cengage/react-magma/commit/01c592214d05fc0cf47142840265e50ea74dfb49))
- **span:** span component ([16c0667](https://github.com/cengage/react-magma/commit/16c0667b1a7b23e66029504aa89be4d1828da7e5))
- **typography:** add paragraph component, remove typography ([c4694a2](https://github.com/cengage/react-magma/commit/c4694a28adf1fd5a26e0b5403833dd4acbd0807b))
- **typography:** rename props ([65fae6a](https://github.com/cengage/react-magma/commit/65fae6a17f251bcfd54fff95c4c45084288f8d5c))

### Bug Fixes

- **codesnippits:** fix alignment of code snippets on usage page ([0d6bc9e](https://github.com/cengage/react-magma/commit/0d6bc9e192288bfb4c236a928c36339ceab422fc))
- **input message:** add aria-live around error messages ([bfe5919](https://github.com/cengage/react-magma/commit/bfe5919d8977c2e2111c900a7c563c27ccd6939e))
- **main nav:** fix highlighting selected items ([f744932](https://github.com/cengage/react-magma/commit/f74493291b2b895affba492845b4522a32783cc8))
- **timepicker:** some style fixes to timepicker, add style props ([3963654](https://github.com/cengage/react-magma/commit/39636545ec09ff76d10cd23f9953915538d8a1c6))
- **uuid:** fix ssr with uuid and toasts rendering with ids ([4914a35](https://github.com/cengage/react-magma/commit/4914a35ccc75f25f573aa2fbc719828c9131a00a))
- merge ([52e5c6e](https://github.com/cengage/react-magma/commit/52e5c6e79f496a1a6c4c62708b7cb2201396bc66))

## 2.0.0-beta.70 (2020-09-03)

## 2.0.0-beta.69 (2020-09-02)

## 2.0.0-beta.68 (2020-09-02)

### Bug Fixes

- **dropdown:** allow disable of auto focus on close ([82ef3f0](https://github.com/cengage/react-magma/commit/82ef3f0719c4f45c2851e0cd5748e4f182244cf5))
- **dropdown:** change preventMagmaFocus to a function on event ([c628a93](https://github.com/cengage/react-magma/commit/c628a93b3f8db76e5815cb9afbf2a7b78b94bcd7))

## 2.0.0-beta.67 (2020-08-31)

### ⚠ BREAKING CHANGES

- **legacy-selects:** legacy selects must be imported

### Code Refactoring

- **legacy-selects:** move legacy selects to their own package ([c348dd7](https://github.com/cengage/react-magma/commit/c348dd7c7edb582559740ccf91de408567f73f7e))

## 2.0.0-beta.66 (2020-08-31)

## 2.0.0-beta.65 (2020-08-31)

### Features

- **colors:** add teal, update orange and red ([f4b81d2](https://github.com/cengage/react-magma/commit/f4b81d2796749c5141c7beb3b8cd190f697ba92c))
- **downshift:** fix multi combo select using arrow keys and docs ([f18f1a7](https://github.com/cengage/react-magma/commit/f18f1a73ef0653ba064dcdc6e1016e65fb4c1fa3))
- **icons:** move icons to their own package ([cd34967](https://github.com/cengage/react-magma/commit/cd34967a7c53e69ffc5b0a54ad3cb491292e7ec5))
- **typography:** add noto serif as narrative font ([6a70e4f](https://github.com/cengage/react-magma/commit/6a70e4f357a6ffa6537e816ed9096e932a7a2606))
- **typography:** use magma theme for fontsize lineheight ([8406306](https://github.com/cengage/react-magma/commit/8406306185494662586a409c0a9efb330dac61a1))

## 2.0.0-beta.64 (2020-08-26)

### Features

- **data table:** changes based on PR feedback ([c046eeb](https://github.com/cengage/react-magma/commit/c046eeb08b66b1766bc027dd4953a405dae30cf7))
- **downshift:** add created item to display items in combobox ([a686a9d](https://github.com/cengage/react-magma/commit/a686a9d3d3a6362919d941b412b5c63afdeaa962))
- **downshift:** exporting state change types ([ae1dda3](https://github.com/cengage/react-magma/commit/ae1dda37512a40f8dbea4a4cecb53624e5b67378))
- **heading:** use typography components and styles in heading component ([9cff630](https://github.com/cengage/react-magma/commit/9cff630882d38a098e4da5eab2d2ca8c04c7319f))
- **typography:** update global styles, docs styles ([56a7522](https://github.com/cengage/react-magma/commit/56a75224543fa5e983839253063668a65ff3a46c))
- **typography:** use typeStyle prop for expressive variants ([014ee8f](https://github.com/cengage/react-magma/commit/014ee8f88bd6db75388008f501912d4c12ea751e))
- **typography:** very start of themable styles ([bbc17f9](https://github.com/cengage/react-magma/commit/bbc17f9eddd88bc7033dab97b1d7265a3b874f42))

## 2.0.0-beta.63 (2020-08-24)

## 2.0.0-beta.62 (2020-08-24)

### ⚠ BREAKING CHANGES

- **select:** Select, AsyncSelect, CreatableSelect, and AsyncCreatableSelect components all
  renamed with Legacy preface

### Features

- **downshift:** custom styles, placeholder, islabelvisuallyhidden ([316926e](https://github.com/cengage/react-magma/commit/316926ec04e4a9a951e316155ff4062b819acf58))
- **downshift:** do not allow bad selectedItem(s) in select ([c2687b2](https://github.com/cengage/react-magma/commit/c2687b2381078876955d30d01957d5436500482f))
- **downshift:** make sure selectedItems are in items list combobox ([a0acf1e](https://github.com/cengage/react-magma/commit/a0acf1eb76980d9726f7985fef7ed3c58c906d04))
- **downshift:** return focus after clearing, multicombo styles ([de4761d](https://github.com/cengage/react-magma/commit/de4761d2f5f0601d25570d33039a2ec8b4b39880))
- **downshift:** use default object for combobox docs ([3439acd](https://github.com/cengage/react-magma/commit/3439acd8fc2596f7d82d59944e4a0c6f216d266e))
- **downshift:** use default object for items in select docs ([3f62792](https://github.com/cengage/react-magma/commit/3f627929ee04dfd36f2892f537dc4db54ff0fbc3))
- **downshift:** various style adjustments, some docs updates ([9596c98](https://github.com/cengage/react-magma/commit/9596c98de13d85751e94de86c70caaeee7b770b6))
- **typography:** margin, inverse, color props for typography ([5537267](https://github.com/cengage/react-magma/commit/5537267e2930b51aa493d21a609d57a63c691aaa))
- **typography:** start of new typography component ([32f6c08](https://github.com/cengage/react-magma/commit/32f6c081a12c85789f704356e1c9527cb4fa421e))
- **typography:** styles for variants, screen sizes, colors ([1116acf](https://github.com/cengage/react-magma/commit/1116acfc3be57eeeb7b731b283001aeabbbb815f))

### Code Refactoring

- **select:** rename Select components LegacySelect ([40047f2](https://github.com/cengage/react-magma/commit/40047f2f5e2ac1f22f4ff4206b4793714578be62))

## 2.0.0-beta.61 (2020-08-11)

### Features

- **data table:** updated hover styles, cell padding, some docs updates ([0fc239d](https://github.com/cengage/react-magma/commit/0fc239da5eebb9c69dfe783c7f24a082feada568))

## 2.0.0-beta.60 (2020-08-07)

### Features

- **data tables:** more styles, incl row hover styles ([f3a1120](https://github.com/cengage/react-magma/commit/f3a11206158369737b77e647c14179721c8579c8))
- **downshift:** disabled combobox and console warning for controlled items ([5fa097c](https://github.com/cengage/react-magma/commit/5fa097c06995997c2ca8a2cbc0d22ebcbe057898))
- **downshift:** inverse styles ([792d3e6](https://github.com/cengage/react-magma/commit/792d3e6fba7e1150c341f2df17975761254233e0))
- **downshift:** make combobox separate component ([c4e205c](https://github.com/cengage/react-magma/commit/c4e205c30622885cf29a8bae3a9eb2feacf19d8b))
- **downshift:** styles for multi, multicombo ([af18581](https://github.com/cengage/react-magma/commit/af185816da87c6be239062bbaebaab2551bf4586))
- **downshift select:** focus whole combobox, not just input ([438f42c](https://github.com/cengage/react-magma/commit/438f42c78368dafe033bb066abe94c2a929b0124))
- **table:** cell widths, header cell scope ([d3cf365](https://github.com/cengage/react-magma/commit/d3cf365090890183b0379dfe747c9eb2ec495a40))

## 2.0.0-beta.59 (2020-07-30)

### Features

- **downshift:** error message styles ([138d65d](https://github.com/cengage/react-magma/commit/138d65dbe2b6d10bbfc9be529f52a13e8d65719e))

## 2.0.0-beta.58 (2020-07-30)

### Features

- **data-table:** inverse styles ([f7f1bd8](https://github.com/cengage/react-magma/commit/f7f1bd8d4821ce10161c8bc0fd8b3a513a18e85a))
- **data-table:** min-width and horiztonal scrolling ([decc74d](https://github.com/cengage/react-magma/commit/decc74d76f283db8d579deb17ea1d66bf95f0766))
- **downshift:** cleanup ([eac0afc](https://github.com/cengage/react-magma/commit/eac0afc75f466583f8bc732f8dc9f7bcfb1b2f6e))
- **downshift:** multi select and combobox ([e425d8f](https://github.com/cengage/react-magma/commit/e425d8ff530f693b7c2a781772bbf0d97d0b56ef))

### Bug Fixes

- **modal:** fix close button for modal in modal ([d07490e](https://github.com/cengage/react-magma/commit/d07490e47f34e1baf41e201cc6c062c4bc14f9ab))

## 2.0.0-beta.57 (2020-07-27)

## 2.0.0-beta.56 (2020-07-22)

### Features

- **alert:** only show progress ring on toast ([c5cad21](https://github.com/cengage/react-magma/commit/c5cad21c342f4a6056689b6e66bb5addb9b74d6f))
- **data table:** context for density, zebrastripes, vertical border ([f5c1557](https://github.com/cengage/react-magma/commit/f5c155741004b311933f45612755ef371f9fc992))
- **data table:** inverse styles ([2371f3e](https://github.com/cengage/react-magma/commit/2371f3ec010061ac3e05f370064aaa65f8e8436f))
- **data table:** more sort props ([76029dc](https://github.com/cengage/react-magma/commit/76029dc91eca9c9235715114c66ba911a4616ba9))
- **data table:** styles for sortable th ([654c993](https://github.com/cengage/react-magma/commit/654c9931541008786754f7acca5da990b4262119))
- **double arrow icon:** add double arrow icon for table sort ([856c2ca](https://github.com/cengage/react-magma/commit/856c2cab6b5fc87e036bbc8062889855a2ea7e8a))
- **downshift:** creatable combobox ([35b1636](https://github.com/cengage/react-magma/commit/35b163608f6ca8603c32739e40ec336fb0cf9b31))
- **table:** align prop for cells ([ad078dd](https://github.com/cengage/react-magma/commit/ad078dd727817bacb72684fe7b670bb76a874e9e))
- **table:** start of sortable tables ([4c0e946](https://github.com/cengage/react-magma/commit/4c0e946a98800db5813582354a7370214697873a))
- **table:** very basic data table ([647dbba](https://github.com/cengage/react-magma/commit/647dbbaceeedecc46ce51bcc6b28babe21a43da7))

## 2.0.0-beta.55 (2020-07-15)

### Features

- **downshift:** itemToString and async example ([4f12609](https://github.com/cengage/react-magma/commit/4f12609a66d54e8514868190cdadb07a7f4472fc))
- **progress ring:** change default value and prop name for radius ([7a953e6](https://github.com/cengage/react-magma/commit/7a953e647552910cdb3a1b3055a122028a255ac2))
- **toast:** pause dismiss timer on focus not just hover ([d486ba2](https://github.com/cengage/react-magma/commit/d486ba257c97969bfc884b87f44b682c5f4597dc))
- **toast:** pause toast on hover with countdown ([2afaecc](https://github.com/cengage/react-magma/commit/2afaecc345444ea66877381db7d1b66e41d450f6))

## 2.0.0-beta.54 (2020-07-14)

### Features

- **datepicker:** add styles props ([252d1eb](https://github.com/cengage/react-magma/commit/252d1eb8cedb9e6253b86690ad933a9513765f42))
- **downshift-select:** using downshift to implement new select ([180fcf3](https://github.com/cengage/react-magma/commit/180fcf31fa730398ecf72c4d27d2c7e9bc8806ab))
- **progress ring:** animate progress ring ([2b975e8](https://github.com/cengage/react-magma/commit/2b975e80f71cf8661d2d8a877fe68a234668c931))
- **select:** add more styles to downshift select ([caa9e2a](https://github.com/cengage/react-magma/commit/caa9e2ad8c31162e969b2112b0f50f757be13a31))
- **toast:** add progress ring to toast ([7cc0bc8](https://github.com/cengage/react-magma/commit/7cc0bc873f3610e8d87b21cf61ddc9a1bbff3da5))
- **toast:** make timer based on actual toast duration ([2a4736f](https://github.com/cengage/react-magma/commit/2a4736f18affeae63bfc0011514cff9102e9608d))

### Bug Fixes

- **datepicker:** do not focus a typed date if out of range ([6e03fe5](https://github.com/cengage/react-magma/commit/6e03fe543e70697523a22a0c1cf5c9039db7faaf))

## 2.0.0-beta.53 (2020-07-01)

### Features

- **progress ring:** start of timer animation ([9c32790](https://github.com/cengage/react-magma/commit/9c32790523ae55baac4628ddb15ff7547be2be9b))

## 2.0.0-beta.52 (2020-06-25)

### Features

- **toasts:** style tweaks for small screen toasts, bottom offset ([0513855](https://github.com/cengage/react-magma/commit/0513855897f1e525678b0d30b010aaa2f58946a4))

### Bug Fixes

- **toast:** fix extra bottom offset, remove min width for small screen ([0dd4355](https://github.com/cengage/react-magma/commit/0dd435523c5c7a799099a3dd2aeb851e861e61f2))

## 2.0.0-beta.51 (2020-06-24)

### Features

- **toasts:** multiple toasts stacked vertically ([28a6cd0](https://github.com/cengage/react-magma/commit/28a6cd0e5cf6ece3622a4dbc383f194ddc55901f))
- **toasts:** stack toasts vertically using ref for toastarray ([784bea2](https://github.com/cengage/react-magma/commit/784bea270e1a0fb1169045e713ec212a2f57ebe9))

### Bug Fixes

- **dropdownbutton:** allow iconPosition to be specified on custom btn ([5b203d8](https://github.com/cengage/react-magma/commit/5b203d84b26528740f8226b52b6373331306ef09))

## 2.0.0-beta.50 (2020-06-01)

## 2.0.0-beta.49 (2020-05-27)

## 2.0.0-beta.48 (2020-05-27)

## 2.0.0-beta.47 (2020-05-27)

### Features

- **dropdown:** allow for wrapped menu items ([4d995c6](https://github.com/cengage/react-magma/commit/4d995c6456e00dcbe958c65ce6ed4b446a0bc6a7))

## 2.0.0-beta.46 (2020-05-26)

## 2.0.0-beta.45 (2020-05-26)

### Features

- **checkbox:** control checkbox based on checked prop ([de4a422](https://github.com/cengage/react-magma/commit/de4a422fa434ab24d02f17b0c838019362c1400a))
- **ssr:** return null while loading selects ([6fe700f](https://github.com/cengage/react-magma/commit/6fe700f141fdccbde91f39ff257433a846569a66))

## 2.0.0-beta.44 (2020-05-19)

### Features

- **i18n:** add more to docs for date picker ([904de39](https://github.com/cengage/react-magma/commit/904de39279d062d6d04213e65b0f5e5fd355d3ea))
- **i18n:** setup i18n context and implement overrides ([185a601](https://github.com/cengage/react-magma/commit/185a60185aeffd9a1f0ec7b2381f9f4f33fc69d7))

## 2.0.0-beta.43 (2020-05-12)

## 2.0.0-beta.42 (2020-05-12)

## 2.0.0-beta.41 (2020-05-11)

### Features

- **dropdown:** allow left and right for dropdirection ([ec46ea7](https://github.com/cengage/react-magma/commit/ec46ea77d844237dfd60590cd70cdf8584737c1c))
- **dropdown:** change alignment enum to accept start and end ([54b25f3](https://github.com/cengage/react-magma/commit/54b25f30ad348c3c8a2ee95c85b58712340a1bbd))
- **i18n:** adding in i18n context for overrides ([e29c238](https://github.com/cengage/react-magma/commit/e29c238eed22b72b080565a95238081a6f904099))
- **toast:** queue of multiple toasts ([63e3600](https://github.com/cengage/react-magma/commit/63e36006ad98557b630fd8042b26e9c495dc11dc))
- **usemediaquery, bpcontainer:** tests ([a4e1ea7](https://github.com/cengage/react-magma/commit/a4e1ea7554a33a3371b69238d2bea054cc4df81f))

### Bug Fixes

- **generateid:** fix issue with id generating twice ([8ac508d](https://github.com/cengage/react-magma/commit/8ac508dd5a9d977f007552554a4396911e88439a))

## 2.0.0-beta.40 (2020-04-24)

### Features

- **breakpoints:** remove js implementation, move hook ([fb71533](https://github.com/cengage/react-magma/commit/fb715331cad5ba531c8011a221a58f6a96fe7b76))
- **dropdown:** option for dropleft and dropright ([7b7cd47](https://github.com/cengage/react-magma/commit/7b7cd471f4c9a585a4dffbe7890744a0e7183a3a))

## 2.0.0-beta.39 (2020-04-23)

### Features

- **tabs:** allow custom wrapped tab components ([db5c288](https://github.com/cengage/react-magma/commit/db5c288f12f7dfaaafb3f6d585b5bbf499d3d4bf))
- **toast container:** create toast container to hold multiple toasts ([a772963](https://github.com/cengage/react-magma/commit/a772963b0ecc15f1d32485cd38ed83807f2a2734))

## 2.0.0-beta.38 (2020-04-21)

### Features

- **tabs:** remove path prop and passthrough props to component ([cecaa23](https://github.com/cengage/react-magma/commit/cecaa23a6da19dae21ed5a2b23d0fa3c3c7e3f4d))

## 2.0.0-beta.37 (2020-04-15)

## 2.0.0-beta.36 (2020-04-14)

## 2.0.0-beta.35 (2020-04-14)

### Features

- **banner alerrt:** action buttons ([e685812](https://github.com/cengage/react-magma/commit/e6858128a5ad88f3e7264b520b82b4a4e351fa53))
- **banner alert:** close button and icons ([fd2b980](https://github.com/cengage/react-magma/commit/fd2b9806728d59466d1e9882a757c8b43263d2ac))
- **tabs:** next and prev tab button styles ([e37b2bf](https://github.com/cengage/react-magma/commit/e37b2bfedde6560388ce56eace8d3d5669d03b07))

### Bug Fixes

- **tabs:** scroll button size, header z-index ([58ec54c](https://github.com/cengage/react-magma/commit/58ec54c60530d0e5a7c10444864bb6d65f302a24))

## 2.0.0-beta.34 (2020-04-09)

### Features

- **dropdown:** allow maxHeight and width props to be numbers ([f406cf5](https://github.com/cengage/react-magma/commit/f406cf5da3df2c5f25b2111dce8178cb20cddb55))

## 2.0.0-beta.33 (2020-04-08)

### Features

- **banner:** start of banner alert ([d32805e](https://github.com/cengage/react-magma/commit/d32805ee425f4827cf46c3ee1b6e11b4d2521a28))
- **toasts:** update styles based on orion feedback ([79f6660](https://github.com/cengage/react-magma/commit/79f6660a4913873b83aec359b57525ec5631c6df))

### Bug Fixes

- **search:** add and document style and testid props ([ce089c6](https://github.com/cengage/react-magma/commit/ce089c6769c7549c70408ffe0a11114f55fd62d2))

## 2.0.0-beta.32 (2020-04-07)

### Features

- **dropdown:** renamed components ([ca81543](https://github.com/cengage/react-magma/commit/ca81543a7420b1d73eefa8875c25f66332fe8eb3))
- **icons:** new icons -- open envelopes and signout ([4d8c2e7](https://github.com/cengage/react-magma/commit/4d8c2e703bf017559dcaf5e5286a40f400f152e2))
- **toast:** some new toast/alert styles ([ffa180f](https://github.com/cengage/react-magma/commit/ffa180f70fa45a5f25e3b370e833590c26068642))
- **toast:** upadted animation, mobile styles ([96e4519](https://github.com/cengage/react-magma/commit/96e4519c0b75a9c2bd792815c6cd955ef4d4322e))

## 2.0.0-beta.31 (2020-04-03)

### Features

- **focus:** update color ([7bd022c](https://github.com/cengage/react-magma/commit/7bd022cd9e59ce2c2528e2e45555b6ffc84a3ce1))
- **tabs:** support all directions for borderPosition, iconPosition ([d8b01aa](https://github.com/cengage/react-magma/commit/d8b01aab8085383d0f40a70168cb4aae06433256))

## 2.0.0-beta.30 (2020-04-01)

### Features

- **dropdown:** rename component, remove list markup, style fix ([04512aa](https://github.com/cengage/react-magma/commit/04512aaf212549cadae6441fb18e7f4bb747b7d1))
- **tabs:** add isInverse to TabsPanelsContainer ([ad5bf7e](https://github.com/cengage/react-magma/commit/ad5bf7e15014bfdde571c9d0b4e6d247623025c4))
- **tabs:** inverse styles on container, panels ([9ab5438](https://github.com/cengage/react-magma/commit/9ab54380e45e0d50dba5b712f9394c8404e71be0))

## 2.0.0-beta.29 (2020-03-30)

## 2.0.0-beta.28 (2020-03-30)

### Features

- **dropdown:** add examples with checkboxes, add textposition prop ([f843e38](https://github.com/cengage/react-magma/commit/f843e38846cbc2b9c601d50eeaeb5aba323c54f0))
- **dropdown:** auto-assign index to dropdown ([532577b](https://github.com/cengage/react-magma/commit/532577ba8df459e2d8c0b0ca8e6cea5caa8571fa))
- **dropdown:** more form examples ([1dc9d00](https://github.com/cengage/react-magma/commit/1dc9d006276fe5896c805bd782a1132c989fe472))

## 2.0.0-beta.27 (2020-03-25)

### Features

- **dropdown:** add max-height to menu ([ff59fea](https://github.com/cengage/react-magma/commit/ff59fea87eb61c8410b89c9988cfcd4670b8e1c5))

## 2.0.0-beta.26 (2020-03-25)

### Features

- **dropdown:** active item ([529d123](https://github.com/cengage/react-magma/commit/529d123226f13372b5175dcc9d0dff5fc0973645))
- **dropdown:** add value prop for active items ([fc697ec](https://github.com/cengage/react-magma/commit/fc697ec30812da2204c29e3ee126e0ac0aa60359))
- **dropdown:** dividers and headings ([89c371b](https://github.com/cengage/react-magma/commit/89c371bab0f74e13e031c85467144bb14afe3b24))
- **dropdown:** more examples, tests, focus button on esc ([32b077f](https://github.com/cengage/react-magma/commit/32b077f85f337c4e49ff4800ecc4d8d3f9a3ee56))
- **dropdown:** skip focusing disabled item ([79e046a](https://github.com/cengage/react-magma/commit/79e046a6a9a4de8904bf80a311aa4bf6d36a1c64))
- **dropdown:** split button ([247e9ba](https://github.com/cengage/react-magma/commit/247e9ba5f98b785668f7c231c8cb154c5a341677))
- **tab-props:** make component and children mutually exclusive in Tab ([3e2bc01](https://github.com/cengage/react-magma/commit/3e2bc01d902b96571481accaaae1c0c9bc45fbc8))

### Bug Fixes

- **input labels:** allow react node not just string ([a95f9b8](https://github.com/cengage/react-magma/commit/a95f9b8fdbe0600dcb3ff1ec2b8be6f39b385a81))
- **tooltip:** allow custom styling of tooltip container and element ([e7b3083](https://github.com/cengage/react-magma/commit/e7b3083367b9966af53758f635e17f396d499a9a))

## 2.0.0-beta.25 (2020-03-09)

### Features

- **breakpoints:** add useMediaQuery for js implementation ([b2f4da7](https://github.com/cengage/react-magma/commit/b2f4da7a10cfc6ee6e96e707ab033812498ad355))
- **breakpoints:** take breakpoints from theme ([cc59586](https://github.com/cengage/react-magma/commit/cc5958694df2b0d0cb1e67ae5cd985c53ef0bd3e))
- **breakpoints container:** new container to hold multiple breakpoints ([9a94fbf](https://github.com/cengage/react-magma/commit/9a94fbf4dd661a154351ef8d7ee79a7679608da6))
- **breakpoints-container:** support just a few breakpoints ([1931031](https://github.com/cengage/react-magma/commit/193103173ba424b9f29c3a386c907ca7cdeacf9f))
- **dropdown:** disabled item ([4eb23b3](https://github.com/cengage/react-magma/commit/4eb23b356474b10ff70b3af78e72dc09ab3ef009))
- **dropdown:** move menu, toggle to independant components ([3f203a7](https://github.com/cengage/react-magma/commit/3f203a7ac20b35d3ad21e11855fa507625332718))
- **dropdown:** start component and basic styles ([9947056](https://github.com/cengage/react-magma/commit/9947056859dd41987ecd7682cae44514baad0565))
- **dropdown:** very start of dropdown component ([4e15f75](https://github.com/cengage/react-magma/commit/4e15f758c3801bf49699318139d9a58443d16181))
- **icon button:** allow custom icon size ([c62c62e](https://github.com/cengage/react-magma/commit/c62c62eb3989d492d151e62fc9f79a47fda17823))
- **magma palette:** add purple to palette, also change order of docs ([6606932](https://github.com/cengage/react-magma/commit/6606932cbfe028363b3804ecc15383ef70490aed))

### Bug Fixes

- **textarea:** use value not children ([e6326f4](https://github.com/cengage/react-magma/commit/e6326f45112f97ed30310b576db8df98d9e98d9c))
- **timepicker:** allow timepicker to display well in flex div ([136cc93](https://github.com/cengage/react-magma/commit/136cc935ef9f1b74eb1e94d5a0738dc08d83bb90))

## 2.0.0-beta.24 (2020-02-19)

### ⚠ BREAKING CHANGES

- **icon-button:** Button component no longer accepts the icon props. IconButton provides the
  functionality now
- **tooltip:** Removed the trigger prop from tooltip and we are now using the children to provide
- **inputs:** Many props removed from Input component. Password related props have been moved to
  PasswordInput. HelpLink related props removed and replaced with simply passing children. Multiline
  prop removed and replaced with separate Textarea component. Error and help messaging removed from
  search. New BaseInput component created.

### Features

- **date and timepickers:** allow custom message styles ([e9f4d35](https://github.com/cengage/react-magma/commit/e9f4d352fc1b01df96782cbf6278bb7f0556b739))
- **icon-button:** Make IconButton a separate component from Button ([d7b3767](https://github.com/cengage/react-magma/commit/d7b37674b884d31da7905e58cb476424ba16eb48))
- **input message:** allow custom styles on input message ([7cf75a4](https://github.com/cengage/react-magma/commit/7cf75a489cffaaaa533ac891310fd2133f3d86e7))
- **input message:** allow input message to take node ([50961f8](https://github.com/cengage/react-magma/commit/50961f84ebcb0ef00a6bc8750ef73161ebcabfd8))
- **inputs:** New separate components for inputs, inc pword, textarea ([b39b3ec](https://github.com/cengage/react-magma/commit/b39b3eca81372cc1bca4a335bf1070fa6cda1da2))
- **search:** isLoading prop for search, docs for spinner as icon ([f0a051e](https://github.com/cengage/react-magma/commit/f0a051e69b781a3c8af512e1671f50fe2bfdd316))
- **tabs:** Add in typing for component vs children tab ([eb15ce1](https://github.com/cengage/react-magma/commit/eb15ce1a08086946bad316722a0272d9151063b2))
- **tabs:** add padding to tabPanel, minor doc updates ([8650ba0](https://github.com/cengage/react-magma/commit/8650ba0a667505911ce3dbad8c4cdb3d305f9d9d))
- **tabs:** make alignment an enum, remove children from custom tabs ([57f7dee](https://github.com/cengage/react-magma/commit/57f7deea0e6a445ea1224f065bc5850d46e937dc))
- **tooltip:** throw error if children is more than one element ([eb59fe1](https://github.com/cengage/react-magma/commit/eb59fe1c1f229584fec783a60194521eee5b27b1))

### Code Refactoring

- **tooltip:** make trigger children, make content a prop ([b082bc0](https://github.com/cengage/react-magma/commit/b082bc06fe85c74e0be1137bca7a8a6b486fe919))

## 2.0.0-beta.23 (2020-02-07)

### Features

- **password:** create separate password component ([566f11b](https://github.com/cengage/react-magma/commit/566f11b5b71dab28b1000f57adbef4207cc78636))

### Bug Fixes

- **modal:** Stop multiple onClose function calls ([d159b00](https://github.com/cengage/react-magma/commit/d159b00c1f994f1037389ab9e264e5b80de49a2b))

## 2.0.0-beta.22 (2020-02-04)

### ⚠ BREAKING CHANGES

- **select:** react-select props api breaking change

### Features

- **tabs:** allow nav tabs to show icon ([8b12fd6](https://github.com/cengage/react-magma/commit/8b12fd6e1fe3a6e4765fcd3490a5dbc59dc3817a))
- **tabs:** more styles, move props to container, not tabs ([1a467d7](https://github.com/cengage/react-magma/commit/1a467d7d413fa8578ef68b53dfdefed93856d828))

### Documentation

- **select:** upgrade docs to reflect react-select props change ([2de8b50](https://github.com/cengage/react-magma/commit/2de8b50302cdf371472096dadbf0c903454bc1df))

## 2.0.0-beta.21 (2020-01-29)

## 2.0.0-beta.20 (2020-01-29)

### ⚠ BREAKING CHANGES

- Added new stats icons. Added new empty star icon. Updated reply and forward icons.
- Resolved redundant icons. Remove unnecessary icons: ArrowUp3, ArrowDown3,
  ArrowLeft3, ArrowRight3, Exclamation, List3, Menu2, Menu3, Menu4, PieChart, Question2, Question,
  Spinner2, Star, ThList, Timed, Unlock, Wrench3

### Features

- Icons audit ([52444cd](https://github.com/cengage/react-magma/commit/52444cdb3e78d819c8e80444ab968044a3b88b84))
- New and updated icons ([e204ef3](https://github.com/cengage/react-magma/commit/e204ef3fc57d7a1b248138b6aa398a2c0017f757))

## 2.0.0-beta.19 (2020-01-28)

### Features

- **tabs:** allow for flexible widths ([8e29e15](https://github.com/cengage/react-magma/commit/8e29e15342d43e8277d23acbe00bdd64c61ed03d))
- **tabs:** refer to theme instead of magma directly ([6d6d241](https://github.com/cengage/react-magma/commit/6d6d2414c3efc06346d8200108ab60d27c5a3b81))
- **tabs:** rename boolean props ([93cb9fd](https://github.com/cengage/react-magma/commit/93cb9fd17948c6717663fdb20aa02752aea01404))

## 2.0.0-beta.18 (2020-01-21)

### Features

- **time-picker:** allow typed input and passed in value ([90ffbe8](https://github.com/cengage/react-magma/commit/90ffbe8a745be1ce25030f3e737b3f51c0ec1080))
- **timepicker:** docs update, fix bg color, remove unused ref ([af45728](https://github.com/cengage/react-magma/commit/af45728965cab199ba19509009432d690850a5a7))

## 2.0.0-beta.17 (2020-01-15)

### Features

- **hide at breakponit:** new component to hide at specified breakpoinit ([786eeec](https://github.com/cengage/react-magma/commit/786eeec985cf71ab20436d11313592e45e3b088b))
- **hideatbreakpoint:** remove ref, update tests ([7a932a3](https://github.com/cengage/react-magma/commit/7a932a3ffddcff28e0430002cf8fe8b8f4906dd9))

## 2.0.0-beta.16 (2020-01-15)

### Features

- **timepicker:** timepicker! ([5e20d02](https://github.com/cengage/react-magma/commit/5e20d025b98f8e8a6b7990b279131595b867bda4))

## 2.0.0-beta.15 (2020-01-13)

## 2.0.0-beta.14 (2020-01-13)

## 2.0.0-beta.13 (2020-01-13)

## 2.0.0-beta.12 (2020-01-13)

### ⚠ BREAKING CHANGES

- **checkbox:** removed indeterminiate prop from checkbox, put in separate component

MAGMA-196

### Features

- **checkbox:** separate indeterminate checkbox ([fea93c1](https://github.com/cengage/react-magma/commit/fea93c1cb6148064f535ee4b48f109c526331ce1))
- **date-picker:** adding in allowable dates ([6565fe8](https://github.com/cengage/react-magma/commit/6565fe88f0a5612334e7b9b0b7f5ce2ba54a17e1))

### Bug Fixes

- **tabs:** important names in tab docs is capitalized ([8384990](https://github.com/cengage/react-magma/commit/838499042e138ec6e3d4795b4a60bb38e6021faa))

## 2.0.0-beta.11 (2020-01-07)

## 2.0.0-beta.10 (2020-01-07)

## 2.0.0-beta.9 (2020-01-07)

## 2.0.0-beta.8 (2020-01-07)

### ⚠ BREAKING CHANGES

- **modal:** change prop names in modal component - open to isOpen, disableBackdropClick to
  isBackgroundClickDisabled, disableEscKeyDown to isEscKeyDisabled and hideCloseButton to
  isCloseButtonHidden

MAGMA-212

- **progressbar:** prop name changes in progressbar component - animated to isAnimated and
  labelVisible to isLabelVisible

MAGMA-212

### Features

- **input:** add default value prop ([4aa61de](https://github.com/cengage/react-magma/commit/4aa61de89129584302381d999d018a77baa60114))
- **modal:** change boolean prop names ([2723ed7](https://github.com/cengage/react-magma/commit/2723ed7e1a07ddcd44c6baf1c4b73f8c71a58891))
- **progressbar:** change boolean prop names ([0788dd0](https://github.com/cengage/react-magma/commit/0788dd03caabefdce026421fe59e9a2639013c6b))
- **search:** call onchange event if passed as prop ([76ea4eb](https://github.com/cengage/react-magma/commit/76ea4ebb99621949dba5e68e534807872532478c))

## 2.0.0-beta.7 (2020-01-07)

### ⚠ BREAKING CHANGES

- **modal:** update props names for modal - disableBackdropClick, disableEscKeyDown,
  hideCloseButton, open to isBackgroundClickDisabled, isEscKeyDownDisabled, isCloseButtonHidden and
  isOpen

MAGMA-212

### Features

- **modal:** update boolean prop names ([cc27b7e](https://github.com/cengage/react-magma/commit/cc27b7e70e4e6b53b098e91e9d04e74c115d1d60))

## 2.0.0-beta.6 (2020-01-07)

## 2.0.0-beta.5 (2020-01-06)

### ⚠ BREAKING CHANGES

- **input:** prop name change in input component labelVisuallyHidden to isLabelVisuallyHidden

### Features

- **input:** rename labelVisuallyHidden prop to isLabelVisuallyHidden ([3939dd7](https://github.com/cengage/react-magma/commit/3939dd753679937b90ea72ca4fb108c7d393a78e))

## 2.0.0-beta.4 (2020-01-06)

### ⚠ BREAKING CHANGES

- **input:** rename prop in input component hidePasswordMaskButton to isPasswordMaskButtonHidden

MAGMA-212

- **radio, checkbox, toggle, formgroup:** renamed textVisuallyHidden prop to isTextVisuallyHidden in checkbox, formgroup,
  radio, radiogroup and toggle components

MAGMA-212

- **button:** prop name in button changed from fullWidth, to isFullWidth. It was previously named
  block

MAGMA-212

- Across many components, the inverse prop has been renamed to isInverse. Affects
  Alert, Breadcrumb, Button, Card, Checkbox, Datepicker, Heading, HyperLink, Input, ProgressBar,
  Radio, Search, Select, SkipLinik, Toast, Toggle, Tooltip

MAGMA-212

- **alert, toast:** prop name changed in alert, toast components. Was dismissible, now is
  isDismissible

### Features

- **alert, toast:** change dismissible prop name to isDismissible ([99d6786](https://github.com/cengage/react-magma/commit/99d6786976e6edd989af433dfbb08d35b104bd9e))
- **all:** pass through base html attributes as props ([4715e2c](https://github.com/cengage/react-magma/commit/4715e2c1e727000b125c66f21ce36db3015549fb))
- **button:** change fullWidth prop to isFullWidth ([3b4477b](https://github.com/cengage/react-magma/commit/3b4477b26301cc672f0028d863bbd4cfa6fbf5e5))
- **datepicker:** add value prop ([430f5c8](https://github.com/cengage/react-magma/commit/430f5c82af9a67b02b558fb965766038ba97b0a2))
- **input:** rename hidePasswordMaskButton to isPasswordMaskButtonHidden ([4968f74](https://github.com/cengage/react-magma/commit/4968f7407012858a3909058dd091c6d2cece374d))
- **radio, checkbox, toggle, formgroup:** textVisuallyHidden prop ([4bd2115](https://github.com/cengage/react-magma/commit/4bd2115efaedbcb639c6380d1b1487c3874a6737))
- rename inverse prop to isInverse ([6a95471](https://github.com/cengage/react-magma/commit/6a9547183654d7425384622714fe1816ebebd2a6))

### Bug Fixes

- **tabs:** fix styles and themes ([41810c9](https://github.com/cengage/react-magma/commit/41810c9ce9e22e1f640c3f6328d0b8eb702710e5))

## 2.0.0-beta.3 (2019-12-20)

### ⚠ BREAKING CHANGES

- **breadcrumb, spinner:** prop name changed in breadcrumb and spinner components -- ariaLabel changed to
  aria-label

MAGMA-193

- **tooltip:** removed the content prop from Tooltip component, uses children instead

MAGMA-208

### Bug Fixes

- **tabs:** fix styles ([aafed31](https://github.com/cengage/react-magma/commit/aafed31a8610ef2e4e2a403302119c6365e37f16))

### Code Refactoring

- **breadcrumb, spinner:** renamed ariaLabel prop to aria-label ([df23d35](https://github.com/cengage/react-magma/commit/df23d357733633c35768fa454c91cb1ec2b46094))
- **tooltip:** remove content prop, use children instead ([b0316e9](https://github.com/cengage/react-magma/commit/b0316e926d3de0ed59e97667f4fd611a2fee5e7c))

## 2.0.0-beta.2 (2019-12-19)

## 2.0.0-beta.1 (2019-12-19)

### ⚠ BREAKING CHANGES

- **breadcrumb:** removed inverse prop from BreadcrumbItem, now inherits prop from Breadcrumb

MAGMA-195

- **modal, alert:** changed prop name in modal, alert and toast component from closeLabel to
  closeAriaLabel

MAGMA-207

- **progressbar:** change prop name in progressbar component from bgColor to color

MAGMA-204

- **modal:** prop name change in modal from hideEscButton to hideCloseButton

MAGMA-203

- **input:** renamed prop in input from helpLinkText to helpLinkAriaLabel

MAGMA-202

- **button:** change prop name in button component from block to fullWidth

MAGMA-191

- **input, datepicker, search:** changed prop name across three components (input, datepicker, search) from
  placeholderText to placeholder

MAGMA-190

### Features

- **all:** add testId prop to all components ([3732a49](https://github.com/cengage/react-magma/commit/3732a498a9d7c059b22e2122edeb76931d3e0fb6))
- **button:** change block prop name to fullWidth ([ff09002](https://github.com/cengage/react-magma/commit/ff09002667223d512cf8fbbf77a79434577baeb2))
- **input:** rename helpLinkText to helpLinkAriaLabel ([a57726d](https://github.com/cengage/react-magma/commit/a57726dd19cae726906a8a551e85bba751745de6))
- **input, datepicker, search:** change prop name ([22960bb](https://github.com/cengage/react-magma/commit/22960bbd753d0f5ffb0b1b3b9367cd8086dd5dd1))
- **modal:** rename hideEscButton prop to hideCloseButton ([82aa2c7](https://github.com/cengage/react-magma/commit/82aa2c7b78e03cdc6fc03bc7941f068bbbeaf68c))
- **modal, alert:** change closeLabel prop ([9e92c09](https://github.com/cengage/react-magma/commit/9e92c09f7fca728e3d1c59c4fc252487b33cd55a))
- **progressbar:** change prop name from bgColor to color ([2c726d2](https://github.com/cengage/react-magma/commit/2c726d2016d2090855e00be1163a96d9e9285bb2))
- **tabs:** added tabs component ([0dc0439](https://github.com/cengage/react-magma/commit/0dc0439a9083c450c4f91d611e3c6e490a071f42))

### Bug Fixes

- **search:** pass search value to onsearch function ([9f7c9a2](https://github.com/cengage/react-magma/commit/9f7c9a22579b8b3c486c99cf7061f6d9648f6216))
- **tabs:** custom tab component fixes and examples for in in docs ([d9f5ea3](https://github.com/cengage/react-magma/commit/d9f5ea324b7ca8bf54c93cf55cef9c2cd92a10fc))

### Code Refactoring

- **breadcrumb:** add context for inverse ([9917233](https://github.com/cengage/react-magma/commit/9917233e106a8c0c82c807464a24f22846e063b3))

## 2.0.0-beta.0 (2019-12-16)

### Features

- **datepicker:** add required prop ([feaad82](https://github.com/cengage/react-magma/commit/feaad8237c2e59380b7fd845f4064b5dc17b8c0c))

### 1.0.1-beta.1 (2019-12-16)

### ⚠ BREAKING CHANGES

- **dismissible:** spelling of a prop has changed

### Features

- **focus color:** add new focus color that works against grey ([865880b](https://github.com/cengage/react-magma/commit/865880bdd1892164092c0aca9e7641312290f39c))
- **icons:** new font size icon ([efc5012](https://github.com/cengage/react-magma/commit/efc50120902d49e8d09e0038d385ec33cd8b25e2))

### Bug Fixes

- **dismissible:** fixing the spelling of the word dismissible ([d429931](https://github.com/cengage/react-magma/commit/d4299316192baf432cef0e4df67e8453948bfa44))

## 1.0.0 (2019-11-26)

## 0.1.0-beta.78 (2019-11-25)

### Bug Fixes

- **theming:** fix theming for edge ([1f2b459](https://github.com/cengage/react-magma/commit/1f2b45918f754c2d03634b0b73d1f98878e3177c))

## 0.1.0-beta.77 (2019-11-25)

### Bug Fixes

- **radio:** fix docs to not have auto checked radios ([1666684](https://github.com/cengage/react-magma/commit/166668443d4c293939c8403903e093794a462465))

## 0.1.0-beta.76 (2019-11-21)

### Bug Fixes

- **modal:** handle shift-tab from untabbable modal ([b3b3e2b](https://github.com/cengage/react-magma/commit/b3b3e2b0019b4b0ea2f790bbc63beb2b02d7be8b))

## 0.1.0-beta.75 (2019-11-20)

### Features

- **icons:** add new icons, remove old clock icon ([cd9db59](https://github.com/cengage/react-magma/commit/cd9db59b7230a4975a9fba471d45125c1631bc0f))

## 0.1.0-beta.73 (2019-11-13)

### Features

- **hooks:** checkbox hooks and indeterminate behaviour ([8a75293](https://github.com/cengage/react-magma/commit/8a752930e1982adbe6f461f4fc01845141e44751))

## 0.1.0-beta.72 (2019-11-13)

### Bug Fixes

- **modal:** hide modal on esc key press on body ([1976511](https://github.com/cengage/react-magma/commit/1976511e1e5d8cd15ba6c316381f893810c4418f))

## 0.1.0-beta.71 (2019-11-11)

## 0.1.0-beta.70 (2019-11-11)

### Bug Fixes

- **modals:** handle shift-tab on header, add example to docs for radio ([6de0ec9](https://github.com/cengage/react-magma/commit/6de0ec95140264cfe6d8d2123716ff4e058f4d10))

## 0.1.0-beta.69 (2019-11-06)

### Features

- **hooks:** alert changed to using hooks ([fc4546c](https://github.com/cengage/react-magma/commit/fc4546c8a15a049e10f70547e75842af78d0ca32))

## 0.1.0-beta.68 (2019-11-05)

## 0.1.0-beta.67 (2019-11-05)

## 0.1.0-beta.66 (2019-11-04)

### Features

- **loading indicator:** clear timeout when component unmounts ([26feb6b](https://github.com/cengage/react-magma/commit/26feb6bca3950a78779ce6810178b39e649cb442))

## 0.1.0-beta.65 (2019-11-04)

## 0.1.0-beta.64 (2019-11-01)

### Features

- **hooks:** update alert component to hooks ([38a1f23](https://github.com/cengage/react-magma/commit/38a1f23d9d1aaeac254a823e9df05fe0c0a2a0ba))

## 0.1.0-beta.63 (2019-10-31)

### Features

- **icons:** render title of icon conditionally ([7774492](https://github.com/cengage/react-magma/commit/7774492f5d97442ae902bd1b3e1a82f6a33a6a34))
- **loading indicator:** aria-hidden on messages, more tests, more docs ([3698d54](https://github.com/cengage/react-magma/commit/3698d54601fdccae2427f4e5cd7a8c10a0d36273))
- **loading indicator:** basic loading indicator component ([6564b16](https://github.com/cengage/react-magma/commit/6564b164239cead4984221ae6dd5eda8f5e98336))
- **loading indicator:** cutom messages the change after time ([2258023](https://github.com/cengage/react-magma/commit/2258023deb95f530be4cf0ffb257a5dec4eb6a2e))
- **progress bar:** add progress bar style to loading indicator ([a70079a](https://github.com/cengage/react-magma/commit/a70079a9218732599c1e91b1e9db4db039a9c4d0))
- **progressbar:** change bgcolor to enum ([41f5e87](https://github.com/cengage/react-magma/commit/41f5e87018c1028ef173c4481f1de3ab4156c1ba))

### Bug Fixes

- **modal:** fix focusable elements when modal content changes ([33b3ff9](https://github.com/cengage/react-magma/commit/33b3ff9219603175dd36cb2150af70898eb54f41))

## 0.1.0-beta.62 (2019-10-23)

## 0.1.0-beta.61 (2019-10-23)

## 0.1.0-beta.60 (2019-10-22)

### Features

- **progressbar:** new progress bar component ([bf6a344](https://github.com/cengage/react-magma/commit/bf6a3447a8cd11c1458c8de14f7c2e3e2afb645f))
- **progressbar:** update propname, add 1px padding ([5bfbf02](https://github.com/cengage/react-magma/commit/5bfbf0282540e5796f2aeb8f2c394b1150c099bb))
- **search:** helper message ([14d484a](https://github.com/cengage/react-magma/commit/14d484ad3382259405aabecf7a867ac28dc91386))

### Bug Fixes

- **datepicker:** add types to buttons and add inverse prop ([5e98535](https://github.com/cengage/react-magma/commit/5e98535701420e313e751c515ade61ccdae1bd72))
- **modal:** add componentdidmount so it renders if always open ([5c321a6](https://github.com/cengage/react-magma/commit/5c321a625e0bc41b6d5daa623e6c4135840fbb78))

## 0.1.0-beta.58 (2019-10-17)

### Features

- **form group:** form group component for wrapping checkboxes ([af40516](https://github.com/cengage/react-magma/commit/af40516cc1aa80a6bbcc5bce9a47782970af6257))

## 0.1.0-beta.56 (2019-10-14)

### Features

- **badges:** badge component ([ac4d4e3](https://github.com/cengage/react-magma/commit/ac4d4e34daec56541cb16c1446f7b0d5a52499ff))
- **badges:** fixes based on orion feedback ([97bb229](https://github.com/cengage/react-magma/commit/97bb2294076d3a21877f9ba6a29914d435ab431a))
- **breadcrumb:** start of breadcrumb component ([2a9e282](https://github.com/cengage/react-magma/commit/2a9e282a8e4a8d99eacdc32a08ac3d5867ea7e45))
- **breadcrumb:** support aria-label and min-width props ([44630e5](https://github.com/cengage/react-magma/commit/44630e5543fbdabb21aada8bf48be42d4ffd5089))
- **card heading:** make heading level flexible, style fix ([ec45861](https://github.com/cengage/react-magma/commit/ec45861ed4546e13c95ca02b0bf608a2bdc14402))
- **input:** add spinner animation ([03898c5](https://github.com/cengage/react-magma/commit/03898c58f8c93bad37677141d5c07023be2516bf))
- **modal:** handle search on enter keypress ([52667e1](https://github.com/cengage/react-magma/commit/52667e184221df46484199676d2ff33a9e88211a))
- **search:** on search event, button style, more docs ([feed661](https://github.com/cengage/react-magma/commit/feed6616a09d69708bc0015df9acdb08c6767d21))
- **search:** start of search input ([f9672ad](https://github.com/cengage/react-magma/commit/f9672ade9228da7c7659f123d18a3d4a6c6045b6))
- **spinner:** spinner animation for search and other components ([104b5af](https://github.com/cengage/react-magma/commit/104b5af55789592cc905c9fa5ef24ad65d30b4d5))

## 0.1.0-beta.53 (2019-09-30)

## 0.1.0-beta.52 (2019-09-27)

### Features

- **timepicker:** error and helper messages ([3d2f22a](https://github.com/cengage/react-magma/commit/3d2f22a797d3280c3a205e28113d77ebc02841f7))

## 0.1.0-beta.51 (2019-09-25)

### Bug Fixes

- **select:** add helper and error msg to arialabel ([bfaebf0](https://github.com/cengage/react-magma/commit/bfaebf02c06f91bfeca328dba1ce3cf4ddb7d8ad))

## 0.1.0-beta.50 (2019-09-25)

## 0.1.0-beta.49 (2019-09-24)

## 0.1.0-beta.48 (2019-09-24)

## 0.1.0-beta.47 (2019-09-20)

### Features

- **card:** background color and inverse ([7a77801](https://github.com/cengage/react-magma/commit/7a77801a5b5726e389acde1c8b5be3c6af10856e))
- **card:** card component ([4cf501c](https://github.com/cengage/react-magma/commit/4cf501c97f6c83165127953e0585878392fafe0f))
- **timepicker:** docs page and basic style ([f07bf06](https://github.com/cengage/react-magma/commit/f07bf06340b251e656df8854c0bde1c648307efa))

### Bug Fixes

- **docs:** remove unneeded brackets ([3d345d1](https://github.com/cengage/react-magma/commit/3d345d173e348472b9b2ff8377f2499be946a5f9))
- **modal, alert:** add more styles to better work in inverse mode ([595bf1c](https://github.com/cengage/react-magma/commit/595bf1caa205d3d963a097540964a76e18aa00f8))

## 0.1.0-beta.45 (2019-09-16)

## 0.1.0-beta.44 (2019-09-13)

### Features

- **modal:** put focus on first element if nothing else to focus ([68c564a](https://github.com/cengage/react-magma/commit/68c564adb9ff344bae9df03323d04e11b7fc4bf6))

## 0.1.0-beta.43 (2019-09-11)

### Features

- **modal:** put focus on modal heading if there is one ([e72d78e](https://github.com/cengage/react-magma/commit/e72d78ec790a1a1f29594d0a63526f876a764a92))

### Bug Fixes

- **toggle, heading, alert:** fix focus styles ([f69331a](https://github.com/cengage/react-magma/commit/f69331a8b02b3fe9b5636fdf0ba509901008628a))

## 0.1.0-beta.41 (2019-09-10)

## 0.1.0-beta.40 (2019-09-10)

## 0.1.0-beta.39 (2019-09-10)

## 0.1.0-beta.38 (2019-09-09)

### Features

- **date-picker:** add helper and error message to date picker ([4f8f5ac](https://github.com/cengage/react-magma/commit/4f8f5ac02c01bed087c4783384a07605c2059c8d))

## 0.1.0-beta.37 (2019-09-06)

## 0.1.0-beta.36 (2019-09-06)

### Bug Fixes

- **modal:** use heading component in modal to explictly specify font ([6179123](https://github.com/cengage/react-magma/commit/617912307784213a63e26ebce8662aeb245ef7eb))

## 0.1.0-beta.35 (2019-09-06)

### Features

- **date-picker:** allowing text input ([64a3ee6](https://github.com/cengage/react-magma/commit/64a3ee67ee29e267ee33e452bab13ef618ec9c2b))
- **date-picker:** Change to generic onDateChange function ([89e3943](https://github.com/cengage/react-magma/commit/89e3943485445e291242a3339a87a252187e28e4))
- **datepicker:** placeholder ([7efcd41](https://github.com/cengage/react-magma/commit/7efcd41b20ce443e2c2bd312349c9d8c02e61004))
- **docs:** move all docs pages to new layout ([6a68fe2](https://github.com/cengage/react-magma/commit/6a68fe2a795625b7c58bd5ff43619ff6b1e7420c))
- **docs-performance:** get alerts using new layout for performance ([9e80f58](https://github.com/cengage/react-magma/commit/9e80f58fe0a23564b00c26096d7edce1cb0221c3))
- **timepicker:** start of timepicker ([6b40a8d](https://github.com/cengage/react-magma/commit/6b40a8dd922eb0ab787c71c63b26c6190f27c8a0))

## 0.1.0-beta.32 (2019-08-28)

## 0.1.0-beta.31 (2019-08-26)

### Features

- **datepicker:** return focus to input after dp closes, tests ([19f7f14](https://github.com/cengage/react-magma/commit/19f7f1450a1d6a3147e6d0989cd15f7f5d7b8d01))

## 0.1.0-beta.30 (2019-08-23)

### Features

- **datepicker:** make datepicker open on icon click ([e762800](https://github.com/cengage/react-magma/commit/e7628008ada630002f2c99d409fe7d7790c5c9c3))
- **datepicker:** show calendar on icon click ([8f72a9f](https://github.com/cengage/react-magma/commit/8f72a9f3660a9702e112dc7608fb69326232568c))
- **input:** more input size updates ([cdbcbff](https://github.com/cengage/react-magma/commit/cdbcbff276237aeaf2f7761ecb111c12b4833ee6))
- **input:** update input size styles to just medium and xl ([cbb345b](https://github.com/cengage/react-magma/commit/cbb345b21b51916b7a7df1ef986051e84e8be08d))

### Bug Fixes

- **refs:** fix forward refs on class components ([ad63f38](https://github.com/cengage/react-magma/commit/ad63f389f649c1f8a8ecd99ed885400d9494c0a3))

### Performance Improvements

- **fonts:** set font-display to swap to help performance ([c257908](https://github.com/cengage/react-magma/commit/c2579084bb7560cc351edc5123e3896db906a3d0))

## 0.1.0-beta.29 (2019-08-12)

### Features

- **gatsby:** merging in master ([f06f747](https://github.com/cengage/react-magma/commit/f06f747e3501a0b7b8dcd1f23c3092ac8fc0ce18))
- **headings:** Added basic component with styles for heading levels 1-6 ([c1a6217](https://github.com/cengage/react-magma/commit/c1a6217ce7c4138e3528672a2954c2d18d4025b4))
- **headings:** Changing prop size to level ([c0a0a1a](https://github.com/cengage/react-magma/commit/c0a0a1a4fad0271e1690d34ff26cbbf2f6576966))
- **headings:** created single header component with size prop ([a5cb4de](https://github.com/cengage/react-magma/commit/a5cb4de8fb138524ad49e14e993d7db52e2936b9))
- **headings:** getting rid of e2e tests and changing to headings ([2ea04b4](https://github.com/cengage/react-magma/commit/2ea04b44cdfbc27ce3bb92f4c353e01b717170bd))
- **headings:** merge conflicts with master ([81f33ea](https://github.com/cengage/react-magma/commit/81f33ea9299b3ab0cf6c9adca15fe8eae87036d7))
- **icon:** adding in top level heading on icons docs ([afdf814](https://github.com/cengage/react-magma/commit/afdf81409c12c4a9793434cad0282c9276df3451))
- **icon:** merging master ([39e18a9](https://github.com/cengage/react-magma/commit/39e18a9da3da92813afd2c986afe0b093a2263fc))
- **icon:** merging master and getting rid of bad tests ([9a2a8bd](https://github.com/cengage/react-magma/commit/9a2a8bdcd49b08e225e2d294e2d6922fcec62064))
- **icon:** removing click events from icons ([e606104](https://github.com/cengage/react-magma/commit/e606104cc20d9e6d76de2c23d5831e6b49996d77))
- **icons:** Reworking icons and adding in all of the magma icons ([5b9e489](https://github.com/cengage/react-magma/commit/5b9e489d852517b40883de81c171a055c4662950))
- **select:** Adding a new select component ([a1bc0a7](https://github.com/cengage/react-magma/commit/a1bc0a7f9fc2fec5fa6a600555dd7ea10428e9d9))
- **selects:** more select styles ([8895b39](https://github.com/cengage/react-magma/commit/8895b397967f74a90c1f840c5d80a1f31f1d2232))
- **selects:** more styles for selects ([46de324](https://github.com/cengage/react-magma/commit/46de324cdb78fd1b13048f222248579887ca9e95))
- **selects:** select disabled styles, reusable label, doc styles ([3dfdabb](https://github.com/cengage/react-magma/commit/3dfdabb65751d9114ebeaaf5d4d094a5743ae132))
- **selects:** Start of styles for selects ([6e1bd06](https://github.com/cengage/react-magma/commit/6e1bd06ea124dcc80b4a40c6975b63bb41770743))
