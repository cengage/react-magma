# react-magma-dom

## 6.1.1-v6-next.7

### Patch Changes

- f7dabc4: fix(Combobox, MultiCombobox): Disable options in open `Combobox` and `MultiCombobox` lists when the field becomes disabled.

## 6.1.1-v6-next.6

### Patch Changes

- b5c2923: fix(Select): preserve single and multiple selections while disabled, including open-menu selection and clear actions.

## 6.1.1-v6-next.5

### Patch Changes

- 7027e3e: fix(DatePicker): close the calendar when disabled and preserve the selected date

## 6.1.1-v6-next.4

### Patch Changes

- e8d2e9f: fix(DatePicker): keep the calendar open when navigating between adjacent allowed months

## 6.1.1-v6-next.3

### Patch Changes

- 0a7e850: fix(Announce): added missing export `AnnouncePoliteness`

## 6.1.1-v6-next.2

### Patch Changes

- 8a4b6cd: fix(ToggleButton): allow icon-only buttons without children, make the `children` prop optional

## 6.1.1-v6-next.1

### Patch Changes

- 05a3cd7: chore(Tabs): deprecate `ScrollSpy Tabs`

## 6.1.1-v6-next.0

### Patch Changes

- 9049658: fix(Popover): rely on native keyboard scrolling for scrollable content

## 6.1.0

### Minor Changes

- chore(AI): add AI agent guidance for Magma components and theme tokens, with setup instructions
- feat(Pagination): improve classic pagination navigation
- feat(Tagline): add a reusable tagline typography component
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

### Patch Changes

- fix(Dropdown): announce expanded state in Safari VoiceOver
- fix(Select, MultiSelect): Label the trigger by its label only so screen readers don't announce the selected value twice.
- fix(Dropdown, Accordion): add role="menu" for menu groups, roving tabindex, close menu on Shift+Tab, fix menu structure of expandable items and respect the role prop on AccordionPanel
- fix(NavTabs): add role="tab" and remove theme attribute on custom component tabs
- fix(Popover): fix text field trigger ARIA and keyboard scrolling
- docs(react-magma-dom): fix typos in Checkbox, Radio, Toggle and IndeterminateCheckbox prop descriptions
- fix(Select): add aria-controls to the Select trigger
- fix(Select, Combobox): allow selecting items with the same label but different values
- fix(Table): prevent `TableHeaderCell` from collapsing when `width` is not provided.
- fix(TreeView): publish repeated Windows cascade messages from per-branch live regions (`<testId>-announce-<itemId>`), announce virtualized subitems, omit menu actions from item names, and preserve mixed child order with nested virtualization
- fix(useFocusLock): Keep focus inside the lock when the focused element becomes disabled, hidden or removed.
- chore: require `react-magma-icons` `^3.3.1`
- fix: update components to use outlined icons
- fix(Tabs): remove the maximum width and support wrapped vertical labels
- fix(Table): memoize `TableContext` value so memoized rows and cells skip unnecessary re-renders
- fix(Tooltip): keep tooltip open when moving cursor between trigger and content
- fix(Tooltip): skip `aria-describedby` when the tooltip content matches the trigger's `aria-label` to prevent duplicate screen reader announcements
- fix(TreeView): show a pointer cursor on the checkbox label and the expand icon
- fix(TreeView): retain announcement and cursor regression tests when merging dev
- fix(TreeView): preserve virtualized row measurements when expanding, collapsing, and resizing the tree
- chore: update `react-magma-icons` to `^3.3.0`

## 6.1.0-v6-next.20

### Patch Changes

- a5df64813: fix(TreeView): publish repeated Windows cascade messages from per-branch live regions (`<testId>-announce-<itemId>`), announce virtualized subitems, omit menu actions from item names, and preserve mixed child order with nested virtualization

## 6.1.0-v6-next.19

### Minor Changes

- a0936d6f0: feat(Pagination): improve classic pagination navigation

## 6.1.0-v6-next.18

### Patch Changes

- 7a354bf43: fix(Tabs): remove the maximum width and support wrapped vertical labels

## 6.1.0-v6-next.17

### Patch Changes

- 285e08b5b: fix(Select, MultiSelect): Label the trigger by its label only so screen readers don't announce the selected value twice.

## 6.1.0-v6-next.16

### Patch Changes

- 61c8021a1: fix: update components to use outlined icons

## 6.1.0-v6-next.15

### Patch Changes

- 1840459f6: fix(TreeView): preserve virtualized row measurements when expanding, collapsing, and resizing the tree

## 6.1.0-v6-next.14

### Patch Changes

- 30fc45ab6: fix(Table): prevent `TableHeaderCell` from collapsing when `width` is not provided.

## 6.1.0-v6-next.13

### Patch Changes

- df640faee: docs(react-magma-dom): fix typos in Checkbox, Radio, Toggle and IndeterminateCheckbox prop descriptions

## 6.1.0-v6-next.12

### Patch Changes

- 3d2dab396: fix(Dropdown): announce expanded state in Safari VoiceOver
- 969d93f78: fix(Table): memoize `TableContext` value so memoized rows and cells skip unnecessary re-renders
- 9396a9111: fix(Tooltip): keep tooltip open when moving cursor between trigger and content

## 6.1.0-v6-next.11

### Minor Changes

- 6ba2a94f2: feat(Tagline): add a reusable tagline typography component

### Patch Changes

- bdca9196b: fix(Select, Combobox): allow selecting items with the same label but different values

## 6.1.0-v6-next.10

### Patch Changes

- 8e143601c: chore: require `react-magma-icons` `^3.3.1`

## 6.1.0-v6-next.9

### Minor Changes

- bbb1d0413: chore(AI): add AI agent guidance for Magma components and theme tokens, with setup instructions

## 6.1.0-v6-next.8

### Patch Changes

- f53f47ec9: fix(Tooltip): skip `aria-describedby` when the tooltip content matches the trigger's `aria-label` to prevent duplicate screen reader announcements

## 6.1.0-v6-next.7

### Patch Changes

- 8b76cb9e5: fix(useFocusLock): Keep focus inside the lock when the focused element becomes disabled, hidden or removed.

## 6.1.0-v6-next.6

### Patch Changes

- 69bcd2db7: fix(Popover): fix text field trigger ARIA and keyboard scrolling

## 6.1.0-v6-next.5

### Patch Changes

- 30a76817a: fix(Select): add aria-controls to the Select trigger

## 6.1.0-v6-next.4

### Patch Changes

- 687c98b63: fix(Dropdown, Accordion): add role="menu" for menu groups, roving tabindex, close menu on Shift+Tab, fix menu structure of expandable items and respect the role prop on AccordionPanel

## 6.1.0-v6-next.3

### Patch Changes

- e50e6de52: fix(NavTabs): add role="tab" and remove theme attribute on custom component tabs

## 6.1.0-v6-next.2

### Minor Changes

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

### Patch Changes

- 1a6cccd17: fix(TreeView): retain announcement and cursor regression tests when merging dev

## 6.0.1-v6-next.1

### Patch Changes

- 0e54648b8: fix(TreeView): show a pointer cursor on the checkbox label and the expand icon

## 6.0.1-v6-next.0

### Patch Changes

- 478635752: chore: update `react-magma-icons` to `^3.3.0`

## 6.0.0

### Major Changes

- 0c7bc99f1: feat: apply the 2026 Magma rebrand across components and documentation

  - Replace legacy semantic color ramps with the new primitive and brand palette.
  - Update component colors, typography, interaction states, spacing, and styling.
  - Refresh the documentation navigation, homepage, examples, branding, and accessibility guidance.
  - Align Dropzone and Charts with the updated theme tokens.

  See the [2026 theme migration guide](https://react-magma.cengage.com/api-intro/2026-theme-migration/) for guidance on replacing removed color tokens and preserving legacy border radii.

## 4.17.0

### Minor Changes

- 9ecda2276: feat(Tag): Add data visualization color tokens and new color options.

  - Adds `dataViz*` color tokens to the theme and reuses them for `chartColors` and `chartColorsInverse`.
  - Adds `blue`, `teal`, `pink` and `purple` options to `TagColor`.
  - Updates existing Tag styling: `TagColor.primary` and `TagColor.default` backgrounds and text colors, inverse colors, the outline (now a `border` instead of a `box-shadow`), fixed heights, text weight, and the dismiss icon (`CancelIcon` is now `CloseIcon`).

### Patch Changes

- 9ecda2276: fix(Dropdown): return focus to the trigger button when a menu item is selected
- 9ecda2276: fix(Combobox, ToggleButtonGroup, PopoverTrigger, Tag): Fix ARIA id references

  - Combobox now passes its generated id correctly

  - ToggleButtonGroup no longer uses aria describedby with an id that does not exist

  - PopoverTrigger now puts aria label on the actual trigger element instead of a wrapper with no role

  - Tag remove aria-label from non-interactive Tag to fix ARIA prohibited attribute violation on span

## 4.16.0

### Minor Changes

- 96be337e7: feat(Skeleton): Add `Skeleton` component for skeleton loading placeholders

### Patch Changes

- 96be337e7: fix(DatePicker): add role="dialog" and aria-modal="true" to calendar container
- 96be337e7: fix(Accordion): stop overriding Heading styles inside AccordionPanel
- 96be337e7: feat(Dropdown): add `apiRef` prop to open and close the dropdown programmatically
- 96be337e7: fix(Tag): prevent spreading ARIA attributes onto the inner label `span` to resolve `aria-allowed-attr` violation.
- 96be337e7: fix(ToggleButtonGroup): add `role` prop
- 96be337e7: fix(Checkbox): improve render performance
- 96be337e7: fix(DatePicker): return focus to the calendar toggle button, not the clear button
- 96be337e7: feat(Dropdown): add `mainButtonRef` prop to pass a ref to the split button's left action button
- 96be337e7: fix(Pagination): fix styles to prevent an unwanted vertical scroll
- 96be337e7: fix(a11y): Fix accessibility violations:

  - Input: hide decorative icons from screen readers
  - Table: remove invalid `aria-sort` from checkbox header cell
  - Tabs: fix `aria-controls` pointing to correct ScrollSpy panel id
  - ToggleButton: remove incorrect `id` assignment from button element
  - TreeView: Fix `aria-required-children` and `color-contrast` accessibility violations

- 96be337e7: fix(useFocusLock): fix focus trap for modal and date picker, including nested DatePicker focus order
- 96be337e7: fix(PasswordInput): resize toggle button to fit custom text and cap its width at half the input
- 96be337e7: fix(Select, MultiSelect): render disabled preselected items as selected values
- 96be337e7: fix(Tabs): prevent scroll button focus outline from being clipped

## 4.15.0

### Minor Changes

- 3f22c5b3e: TreeView: allow clicking anywhere on a folder row to expand or collapse it when `selectable="off"`.
- 3f22c5b3e: Badge: add icon support and configurable font weight.

### Patch Changes

- 3f22c5b3e: Chart: expose SVG charts with an accessible role and label.
- 3f22c5b3e: Chart: remove ARIA attributes that are prohibited on SVG elements.
- 3f22c5b3e: Accordion: expose expanded panels as labelled regions while preserving existing generated button and panel IDs.
- 3f22c5b3e: CharacterCounter: prevent duplicate character-count announcements in screen readers on Windows with Chrome.
- 3f22c5b3e: Dropdown: stop Escape key events from propagating beyond nested dropdowns.
- 3f22c5b3e: PasswordInput: restore styling for custom visibility buttons.
- 3f22c5b3e: TimePicker: apply `minutesStep` when using ArrowUp or ArrowDown in the minutes field.
- 3f22c5b3e: TimePicker: snap arrow-key minute changes to valid `minutesStep` intervals.
- 3f22c5b3e: TreeView: keep folder expansion behavior and collapse-state icons synchronized when item state changes.
- 3f22c5b3e: TreeView: prevent keyboard focus from becoming trapped after collapsing a folder.
- 3f22c5b3e: DateTimePicker: prevent invalid date input from causing a runtime error.
- 3f22c5b3e: TimePicker: accept browser autofill and numeric keyboard input while preserving numeric spinbutton semantics and controlled values.

## 4.14.0

### Minor Changes

- 1aef43f36: feat(ButtonGroup): Add `isList` prop to render the group as a semantic list (`<ul>`/`<li>`) for assistive technologies.
- 1aef43f36: feat(Fieldset): Add new `Fieldset` component for grouping related form controls under a shared legend.
- 1aef43f36: feat(TreeView): Add `hasGuideLines` prop to render vertical guide lines on expanded items (defaults to `false`).

### Patch Changes

- 1aef43f36: fix(DatePicker): Reliably announce error messages to screen readers when an invalid date is entered.
- 1aef43f36: fix(Drawer): Apply the `drawerStyle` prop to the Drawer panel element.
- 1aef43f36: fix(Tabs, NavTabs): Improve focus management for the first tab during scrolling and keyboard navigation.
- 1aef43f36: fix(Toast): Toast now closes on click or timeout when used under React Strict Mode (resolves an unmount handling issue).
- 1aef43f36: fix(TreeView): Announce the expand/collapse state of `TreeItem` to screen readers.
- 1aef43f36: fix(TreeView, Checkbox): Improve render performance, especially for deeply nested trees.
- 1aef43f36: fix(TreeView): Announce "All subitems are selected" only once when a parent is checked, instead of once per descendant.
- 1aef43f36: chore(deps): Update `uuid` to 11.1.1.

## 4.13.0

### Minor Changes

- 3fa7c5753: feat: Add accessible chart toolbar with "Show as table", fullscreen, and "More options" buttons

  Adds a new `chartToolbar` prop to `CarbonChart` that renders a WCAG 2.2 compliant toolbar replacing Carbon's built-in navigation controls. When provided, Carbon's toolbar is automatically disabled and replaced with accessible Magma components featuring:

  - **Show as table** button with `aria-haspopup="dialog"` and `aria-expanded`, opening a focus-trapped Magma Modal with semantic headings and an accessible data table
  - **Fullscreen** button without `aria-haspopup` (fixing the previous WCAG violation)
  - **More options** dropdown using Magma's Dropdown component with proper menu semantics

  Also exports standalone composable components (`ChartTableButton`, `ChartFullscreenButton`, `ChartMoreOptionsButton`, `ChartTableModal`, `ChartDataTable`, `ChartToolbar`) for adopters who need granular control outside of `CarbonChart`.

- 3fa7c5753: feat(Modal): add `portalContainer` prop to control portal target

  Adds an optional `portalContainer` prop to `Modal` that lets consumers specify the DOM element the modal should be portaled into. Defaults to `document.body` (unchanged behavior).

### Patch Changes

- 3fa7c5753: fix(Badge): Add focus outline offset.
- 3fa7c5753: fix(Datagrid, Table): Fix the issue where the focus is lost when the button becomes disabled
- 3fa7c5753: fix(Date Field Input): Add error message when the user enters an invalid date.
- 3fa7c5753: fix(Date Picker & Time Picker & Native Select): Update aria attributes.
- 3fa7c5753: fix(Modal): Fix bug when `Modal` doesn't close after pressing `Esc`
- 3fa7c5753: chore(deps): move runtime-only dependencies out of peerDependencies and into package dependencies where needed
- 3fa7c5753: fix(useFocusLock): Fix bug with focus outside.
- 3fa7c5753: Chore: update react-magma-icons version

## 4.12.1

### Patch Changes

- 36452c03a: fix(Checkbox, ListItem): Wrap checkbox doc examples in List/ListItem for semantic HTML. Forward rest props on ListItem component.
- 36452c03a: fix(Combobox, Select, Datagrid): Add `aria-selected` to Combobox/Select list items. Simplify TablePagination page announcement. **Breaking:** removes `table.pagination.currentPageLabel` from the i18n interface.
- 36452c03a: fix(Datagrid): Append current sort direction to sortable column header `aria-label` (e.g. "Sort rows by Name, ascending"). Adds new i18n key `table.selectable.sortDirectionNone`.
- 36452c03a: fix(IconButton, Modal, Form, Accordion, NavTabs): Improve accessibility in doc examples. Add `role="tablist"`, `role="tab"`, and `role="presentation"` to NavTabs source.
- 36452c03a: fix(MultiCombobox, MultiSelect): Replace default removal announcements with custom screen reader messages that name the removed items. Adds new i18n keys: `combobox.multi.clearAnnounce`, `combobox.multi.removeItemAnnounce`, `select.multi.clearAnnounce`, `select.multi.removeItemAnnounce`.
- 36452c03a: fix(Popover): Move `aria-haspopup`, `aria-expanded`, and `aria-controls` from the trigger wrapper onto the trigger child element, so custom trigger elements correctly expose popover state to screen readers.
- 36452c03a: fix(Tabs): Generate unique IDs per TabsContainer instance to prevent ID collisions when multiple Tabs appear on the same page. Skip panel content announcement on initial mount.
- 36452c03a: fix(useFocusLock): Re-capture focus when active element escapes focus-locked containers (DatePicker, Modal, etc.).

## 4.11.0

### Minor Changes

- 5810cc13d: feat(Checkbox): Add new `ariaLabel` prop.
- 5810cc13d: feat(DatePicker): Add new keyboard controls.
- 5810cc13d: feat(DateTimePicker): Add `timezone` prop. When used, returns Date object with the timezone.
- 5810cc13d: feat(Popover): Add `isFullWidth` prop to allow the trigger button and content to expand to 100% width.
- 5810cc13d: feat(SplitDropdown): Add new `leadingIcon` prop.
- 5810cc13d: feat(TreeView): Support `selectParents` prop (`true` by default).
- 5810cc13d: feat(Treeview): Add virtualization support.
- 5810cc13d: feat(TreeView): Performance refactor.

  - Introduced a new `treeViewReducer` to manage the state of the TreeView component, handling actions such as item selection, expansion, and item updates.
  - Refactored `useTreeView` and `useTreeItem` hooks to utilize the new reducer, improving state management and reducing re-renders.
  - Enhanced utility functions for better performance, including optimized selection and status processing using Maps for O(1) lookups.
  - Updated context providers to split responsibilities for selection, expansion, and configuration, allowing for more granular updates and improved performance.

### Patch Changes

- 5810cc13d: fix(AIButton): Fix box-shadows.
- 5810cc13d: fix(Accordion): Fix accessibility render issue
- 5810cc13d: fix(Alert): add the `dismissibleButtonRef` prop to the `Alert`.
- 5810cc13d: fix(Alert): Add margin right for alert content.
- 5810cc13d: fix(Banner): Add `role` and `aria-label` attributes for icon.
- 5810cc13d: fix(Banner): add the `dismissibleButtonRef` prop to the `Banner`
- 5810cc13d: fix(Breadcrumb): Update last item to be a span instead of link.
- 5810cc13d: fix(Combobox, MultiCombobox): Improve NVDA Browse Mode navigation across the page.
- 5810cc13d: fix(Combobox): Fix issue when NVDA doesn't read placeholder.
- 5810cc13d: fix(DatePicker): Update aria-label for calendar widget. Add announcing tooltip content for calendar widget button.
- 5810cc13d: fix(DatePicker): Fix focusing input field after clearing date and when `isDateFieldInput=true`.
- 5810cc13d: fix(DatePicker): Update announcing tooltip logic.
- 5810cc13d: fix(DatePicker): Automatically focus today or min date on open state.
- 5810cc13d: fix(DatePicker): Improve updating values in input when `isDateFieldInput=true`
- 5810cc13d: fix(Drawer): Fix content scrolling inside the Drawer when overflowing.
- 5810cc13d: fix(Dropdown): Remove `aria-label` from DropdownMenuItem icon. Add `role=menu` to DropdownContent for DropdownMenuNavItem children.
- 5810cc13d: fix(Dropdown & Accordion): Add aria attributes for Dropdown menu and nested items to improve accessibility.
- 5810cc13d: fix(Dropdown): Add aria-controls attribute for Dropdown trigger button.
- 5810cc13d: fix(Dropdown): Fix bug with `Escape` focus behavior
- 5810cc13d: fix(Modal, Drawer): Fix focus order for header, close button, and content.
- 5810cc13d: fix(NavTabs): Fix obscured content when the elements is focused.
- 5810cc13d: fix(Pagination): Add announcement when selected page updates.
- 5810cc13d: fix(Pagination): Add `aria-hidden=true` for ellipsis.
- 5810cc13d: fix(RadioButton): Fix announcing label text with error or helper message.
- 5810cc13d: fix(Select, Multiselect, Combobox & Multicombobox): Fix navigation throughth the disabled items.
- 5810cc13d: fix(Select): Add announcement to `expanded`/`collapsed` state of `Select`.
- 5810cc13d: fix(Select, Multiselect): Separate focus and hover states and auto-focus first item for NVDA support.
- 5810cc13d: fix(Table): Change logic for `tabIndex`.
- 5810cc13d: fix(Tag): Add a new `aria-label` attribute to the component to improve accessibility.
- 5810cc13d: fix(Textarea): Add an ARIA announcement helper to inform users how many characters are left.
- 5810cc13d: fix(ToggleButton): Fix issue with `textTransform` prop.
- 5810cc13d: fix(LoadingIndicator): Fix announcing `Loading` twice for Loading indicator.
- 5810cc13d: fix(Tooltip): Force visibility tooltip content when user hover it.
- 5810cc13d: fix(Datagrid): Fixed semantic markup for Sort Rows button in selectable and sortable variant.
- 5810cc13d: fix(Modal, Drawer): Fix content scrolling underneath the Drawer and Modal when it’s open.
- 5810cc13d: fix(Select, Multiselect): Add `ariaLabel` prop to provide alternative text for screen readers.
- 5810cc13d: fix(Select): add aria-disabled attribute to disabled select elements.
- 5810cc13d: fix(Select, NativeSelect, Combobox): Add cyclical navigation across options.
- 5810cc13d: fix(Table, Datagrid): Improve screen reader announcements for table navigation and pagination.

  - Removed aria-live from Datagrid table to prevent automatic reading of entire table content when rows per page changes
  - Added aria-live="polite" to TablePagination page count to announce pagination status updates
  - Added proper ARIA attributes (role="region", aria-label/aria-labelledby) to scrollable table wrapper to prevent verbose screen reader announcements

- 5810cc13d: fix(TablePagination): Fixed screen reader announcing "Rows per page" twice by hiding the visible label from screenreaders.
- 5810cc13d: fix(TimePicker): Update styles.

## 4.10.0

### Minor Changes

- 22a0a5396: feat(Button): Update icon size for `Button`, `IconButton`, `DropdownButton`, `ButtonGroup` and `ToggleButton`.
- 3788a341e: feat(DatePicker): Add new `Today` button for navigation and update styles.
- e142c0f77: feat(DatePicker): Provide ability to more quickly change the month and/or year. Update aria-labels and styles.
- 17f3eccd7: feat(Drawer): Add `showBackgroundOverlay` prop.
- 1653b4173: feat(Dropdown & IconButton): Add `leadingIcon` prop.
- bb8306ebd: feat(Popover): Add the `alignment` prop and allow customization of the width.
- 6cb134f09: feat(Popover): Support programmatically opening component with `openPopoverManually`.
- fed299bae: feat(Tabs): New `CustomTab` component.
- 54520e840: feat(Table & Datagrid): New prop `tableTitle` which supports a captioned title above each Table and Datagrid. New props `hasOutsideBorder`, `hasTablePagination` to `Table`.
- bbd88cc26: feat(TimePicker): Add auto fill functionality.
- 8c6b4baa7: feat(Toggle): Remove animation.
- 71c0f9961: feat(TreeView): New `additionalContent` prop. Removed animation from Checkbox and Radio components.
- 660e33738: feat(TreeView): New `expandIconStyles` and `hoverColor` props and more styles customization support.
- 6893e3223: feat(AIButton): New `AIButton` component.
- 005d21caa: feat(DateTimePicker): New `DateTimePicker` component.
- 02cc380d6: feat(Drawer): Add `isAnimated` prop to control slide animation.
- ed8a4eea7: feat(MultiSelect): Make selected items disabled when component is disabled.
- 670664d0f: feat(TreeView): Component now handles dynamic addition of parents and children to parent nodes.
- 233c19c1e: feat(react-magma-icons): Update react-magma-icons version to 3.2.0. New icons: Phishing, QuestionMark, Target, Media, Notebook.

### Patch Changes

- 7e66c38ec: chore(Chart): updated @react-magma/charts package to include all necessary styles directly in the package and corrected named exports for better usability, eliminating the need to import styles from /dist.
- 5cc90df6d: fix(Alert): Add `aria-label` and `role="img"` for icon.
- 4ae2fd1d9: fix(DatePicker): Add an announcement during the change to the next or previous month.
- 0aa9f0ab1: fix(Drawer): Fix missing animation for sliding in.
- d87f3d640: fix(Dropdown): Add `aria-label` to NavItem for Windows + Firefox for NVDA announce.
- 60cb97f7f: fix(Dropzone): Pass `dropzoneOptions` prop to `Dropzone`.
- 526372655: fix(Input): Improve the logic for updating the value in the `handleChange` function.
- e33060d8f: fix(IndeterminateCheckbox): Fix screenreader reading 'unticked' on indeterminate state.
- 9627817d6: fix(Popover & Tooltip): Fix an issue when pressing `Escape` doesn't stop bubbling.
- b49950955: fix(Popover): Fix a bug with several popovers on the same page.
- d6480e22a: fix(RadioButton): Add `aria-hidden` to decorative icons to hide them from assistive technology.
- 74286d980: fix(Table): New props `colSpan` and `rowSpan` for TableHeaderCell
- 0d47a8541: fix(TablePagination): Update `newRowsPerPage` to return a number instead of a string
- 41fde26f5: fix(Tooltip): Fix issue with screenreaders on non interactive elements.
- ca3025673: fix(Button): Fix styles for `round` button.
- 70b8ba0a5: fix(CharacterCounter): Fix screenreader properly conveying the remainder on user input.

## 4.9.1

### Patch Changes

- 7928647d7: fix(Dropdown & Combobox & MultiCombobox & Select & DatePicker & Popover & Tooltip): Update floating-ui logic and fix performance issue.

## 4.9.0

### Minor Changes

- 46260e57c: feat(DefinitionList): New `DefinitionList` and `DefinitionListItem` components.

  @deprecated List `description` prop

- 46260e57c: feat(Input): Add new types: `tel` and `url`.
- 46260e57c: feat(TreeView): Add `expandAll` and `collapseAll`. Removed collapse/expand animations for `TreeView`.
- 46260e57c: feat(TreeView): Retain expanded/collapsed state
- 46260e57c: feat(Popover): New `Popover` component.
- 46260e57c: feat(TreeView): Add 'isTopLevelSelectable' prop

### Patch Changes

- 46260e57c: fix(SkipLink): Fix overlap with the SkipLink component when used with AppBar.
- 46260e57c: fix(Dropdown): Added icon prop for `DropdownExpandableMenuListItem`
- 46260e57c: fix(Dropdown): Display Dropdown content above other elements.
- 46260e57c: fix(Input): Update the label height styling for the `Input` component.
- 46260e57c: fix(Modal): Delete timeout of closing modal
- 46260e57c: fix(Pagination): Changed the ellipsis characters to an HTML entity for accessibility compliance.
- 46260e57c: fix(PasswordInput): Fix webkit styles when using the password manager.
- 46260e57c: fix(Search): Update `clear` and `search` icon styles
- 46260e57c: fix(SkipLink): Deprecate `to` prop.
- 46260e57c: fix(Tabs): Improve scroll spy functionality for smaller screens.
- 46260e57c: fix(Theme): Update types for theme in the components.
- 46260e57c: fix(TreeView): Fix TreeView keyboard navigation not triggering events
- 46260e57c: fix(Typography): Locked @types/react to 17.0.83 to fix Typescript errors
- 46260e57c: fix(Tooltip): Replace Popper with Floating UI. Change default tooltip `arrowSize` and `arrowSizeDoubled` in theme.
- 46260e57c: fix(Input): Screenreader fix for Firefox when errorMessage and helperMessage exist simultaneously.
- 46260e57c: fix(Pagination): Fix support for `page` in `PaginationType.simple`
- 46260e57c: chore: Update to react-magma-icons v3.1.0
- 46260e57c: chore: Update UUID support to include v8.3.0 - v11.1.0

  - For UUID v8.x users: continue using @types/uuid (now an optional peer dependency)
  - For UUID v9+ users: no need for @types/uuid package

## 4.8.0

### Minor Changes

- 79435c964: feat(Select): Support disabling individual items in Select and Multi Select components

### Patch Changes

- 4484ad2b7: fix(NativeSelect): Add `aria-describedby` to helper and error messages to associate them with the `Select`.
- e689dc0cb: fix(TimePicker): Fix input wrong number validation.
- 4c9fa50aa: fix(Dropdown): Fix click outside behavior in Dropdown
- 3c1702509: fix(FormGroup): Fix validation for `InputMessage`.
- b95b94c7b: fix(GlobalStyles): Fix @import rule warning in GlobalStyles
- 16aaefb40: fix(Table): Fix logic for the default `rowsPerPage` value.
- 9697b00b7: fix(Toast): Change property for Toast close button from `aria-label` to `title`.
- ed14a909c: fix(MultiSelect): Fix a bug where the page refreshes when you click on a selected item.
- bbc13e67a: fix(Table): Reconfigured the table CSS to better allow for content within a table to overlay the container, such as dropdowns.
- 11a3361d4: fix(Table): Fix min-width overflow issues.
- 50117512e: fix(Toast): Fix ring time duration.
- 285a2592d: chore: Fix unit test errors
- 2b097cef4: build(deps): Bump path-to-regexp and express.
- 48d786c08: build(deps): Bump nanoid from 3.3.7 to 3.3.8.

## 4.7.0

### Minor Changes

- e926d3ddf: feat(Button): Add `success` button.
- cdb304158: feat(Combobox, Select, Date picker, Dropdown): Support viewport detection and positioning
- d8662d6f6: feat(Input): Update additional children position based on label position
- 360cf8d29: feat(Input): Update colors for error message, icon and border in dark mode
- 5a928ea59: feat(ProgressBar): Update colors from danger200/success200 to danger300/success300 in dark mode
- 68ff224cc: feat(Stepper): Add vertical orientation for `Stepper`
- 40708c7c6: feat(Tabs, NavTabs): Add support for overwriting text transform with `textTransform` prop
- 78fc319ba: feat(TreeView): `onExpandedChange` returns an array of expanded IDs
- c815b89ac: feat(TreeView): Add ability to update selected items from outside the tree
- 1caced455: feat(TreeView): Add support for `isDisabled` trees and items
- 4bec9c320: feat(TreeView): Support "show all"/"hide all" button inside TreeView component

### Patch Changes

- ac6ff21bb: fix(BlockQuote): Fix border color respecting the `Theme` context
- f885d5906: fix(Breadcrumb): Hide SVGs from screen readers by adding `aria-hidden="true"` to the `span` element that wraps the SVGs
- d7423ebe5: fix(Button): Remove animation presses for `Button`
- 2157b4708: fix(CheckBox): Fix unreadable labels in `CheckBox` for screen readers
- a95d26ca7: fix(CheckBox): Hide SVGs from screen readers by adding `aria-hidden="true"` to the `span` element that wraps the SVGs
- b3fcc32b1: fix(Combobox): Fix focus issue after triggering the clear button
- cf959a580: fix(Combobox/Select): Fix focus color for selected items when using `isMulti` + `isInverse`
- f45bdde78: fix(DatePicker): Remove shortcut to open `HelperInformation`
- 8004c9f55: fix(DatePicker): Add `aria-label` to calendar header columns
- eb2b3ab1e: fix(DatePicker): Fix navigation and accessibility issues
- 35d9507ad: fix(Drawer): Fix trapped focus
- 7887c50b9: chore(Dropdown): Deprecate `dropDirection` & `alignment` props. These are no longer necessary with viewport detection support
- d109847d8: fix(Dropdown): Fix the dropdown closing on second button click in `Safari`
- 1d1110dc3: fix(Dropdown): Fix accessibility for active index
- acbec5c8d: fix(Dropdown): Hide SVGs from screen readers by adding `aria-hidden="true"` to the `svg` elements
- a163f4230: fix(Heading): Update margins for `heading2XLarge`
- 3a97fe97f: fix(Heading): Add the `noTopMargin` and `noBottomMargin` props to the `Heading` component
- 3c94afd1a: fix(Input): Update focus style on inputs
- 482268a7e: fix(Input): Remove `flex-shrink` to allow inputs to shrink as needed
- fbae9ce39: fix(Input): Fix help link position on inputs
- e432f97c9: fix(Input): Improve descriptions for `inputWrapperStyle` and `containerStyle` props
- 08deb434d: fix(List): Hide SVGs from assistive tech by adding `aria-hidden="true"` to the `span` element that wraps the SVGs
- ac6ff21bb: fix(ListItem): Fix icon colors respecting the `Theme` context
- fbfd75e8b: fix(Modal): Fix modal losing focus order with dynamic content
- 7d8006fe1: fix(ProgressBar): Remove animation if the user has `prefers-reduced-motion` media query set
- 5c3d7fce3: fix(Search): Fix the disappearing focus on the button when loading
- 1da99002f: fix(Search): Fix overlapping content issue with the clear button
- 5e39ab2b4: fix(Select): Update outline offset on multiselected items
- 270e1f4ff: fix(Select): Fix placeholder color
- a328ebe29: fix(Select): Fix accessibility issue for `clearIndicator` inside `SelectTriggerButton`
- ddf476a38: fix(Tabs): Center preselected `Tab` on the `Scrollable Tabs`
- 6a8ed217b: fix(Tag): Update tag focus state.
- 044da059c: fix(TimePicker): Fix AM/PM width in the `TimePicker`
- e447c8af8: fix(Toast): Fix loading ring alignment when zooming in Safari
- 631d01024: fix(TreeView): Improve screenreader accessibility
- 24680b288: fix(TreeView): Fix initialExpanded items expanding all parents
- c0aecada5: fix(useFocusLock): Fix the `useFocusLock` hook if the first or last element is disabled.
- 7adf69a9f: fix(.stories.): Remove `.stories.` files from the production bundle

## 4.6.0

### Minor Changes

- ca58152cb: feat(TreeView): Add support for `checkChildren`, `checkParents` props
- fdf2dc929: feat(Modal): New `headerRef` prop that returns a reference to the header element

### Patch Changes

- 616cbf9a0: fix(BreadCrumb): Improved accessibility by replacing span with link to fix focus
- aced1dd74: fix(DataGrid): Improved accessibility by adding `aria-live="polite"` and fixing labelText for checkboxes when `isSelectable={true}`
- 9d840d863: fix(Indeterminate Checkbox): Improved accessibility for `Indeterminate` status
- 3fa73c68d: fix(Button): Improved accessibility for `isLoading` state
- 9214724b6: fix(NavTabs): Improved accessibility by adding `aria-current="page"` for active tabs.
- 1d1dd1d06: fix(Pagination): Improved accessibility for classic pagination by adding `aria-current="page"` and `aria-label="pagination"`.
- 48b7a5539: fix(Breadcrumbs): Fixed alignment issue between elements.
- 84a8a17d6: fix(DatePicker): Fix error when using both `onChange` and `onDateChange`
- dc307446a: fix(Accordion): Fix screen scroll behavior during accordion navigation
- d4164cacb: fix(Modal): Fix focus issue when using `isBackgroundClickDisabled`
- 6b413fb77: fix(List): Updated support for nested items
- 11bedeff9: fix(TreeView): Accessibility updates: respect reduced motion preference, navigate tree with left arrow keys

## 4.5.0

### Minor Changes

- ae668a3e5: chore: Updating emotion to v11. **Note: adopters will need to upgrade** their packages to the following versions `"@emotion/react": "^11.13.0", "@emotion/styled": "^11.13.0"`. Notice that `@emotion/core` has been replaced with `@emotion/styled` and that's the only breaking change.
- 9e38e9e7f: feat(Stepper): New Stepper component. Displays step based content for use in multi-step interfaces.

### Patch Changes

- e43932d45: fix(Modal): Background overlay now displays as expected for nested modals
- e24db7ab4: fix(DatePicker): Remove `role="presentation"` from calendar
- 65d417254: fix(ProgressBar): Add support for custom colors
- 636fa3060: fix(NativeSelect): Update arrow placement, arrow color and border color when disabled
- da14eec4f: fix(Modal): Remove unnecessary `aria-describedBy=“modal”`. Add `ariaLabel` prop so that Modals without headers can customize the `aria-label` instead of defaulting to `aria-label="modal"` which is not correct for a11y standards.
- cd101c769: fix(Hyperlink): Support Icons and toggling underline styling
- 9f1e0956a: fix(Input): Add `inputWrapperStyle` prop to allow more flexibility with Input widths
- ec35223de: build(deps): bump tar from 6.1.11 to 6.2.1
- 506904fd8: build(deps): bump express from 4.18.1 to 4.19.2

## 4.4.0

### Minor Changes

- 308563ced: feat(Tabs): Two new components, `TabsScrollSpyContainer` and `TabScrollSpyPanel` allow for a unique `Tab` layout with a scroll-spy navigation UI. Please note that this component is in beta. Use at your own risk.
- 308563ced: feat(TreeView): New TreeView & TreeItem components

### Patch Changes

- 308563ced: chore: Update nvm to `v16.20.2`
- 308563ced: fix(Search): Reset the value for clearable search when the X is clicked
- 308563ced: fix(DatePicker): Date no longer disappears if user enters a valid date, then changes it to an invalid date.
- 308563ced: fix(Badge): Fixes the Badge height for the label version. Both label and counter variants are now 24px in height.
- 308563ced: fix(NativeSelect): Fixes the issue with pagination control, rows per page, on Table and Datagrid
- 308563ced: fix(Datagrid): Fixed the state of pagination select not updating the new selected value.
- 308563ced: feat(modal): Added new `isModalClosingControlledManually` property that allows handling closing the modal on the consumer side
- 308563ced: fix(NativeSelect): Fix issue with data-testid
- 308563ced: fix(TimePicker): Returns empty when backspace is pressed
- 308563ced: feat(TimePicker): Added support for clearing Timepicker
- 308563ced: build: Update references to \_styled

## 4.3.0

### Minor Changes

- cfc20a479: feat(Paragraph): New `noTopMargin` and `noBottomMargin` props that allow customization of which margin to remove.
- cfc20a479: feat(Select/NativeSelect): New `additionalContent` prop to provide the ability to add extra content inline with the label similar to the Input component.
- cfc20a479: fix(Select/NativeSelect): Fixed alignment issues in Select regarding additional content icon. Fixed duplicate additional content in Native Select.

### Patch Changes

- 421b9091a: fix(Modal): Fixed bottom padding on the Modal header
- 1fb88b6fc: fix: Updates to the expressive font styles for both desktop and mobile
- fc3098851: build(deps): bump browserify-sign from 4.2.1 to 4.2.2

## 4.2.0

### Minor Changes

- de22be548: feat(DropdownExpandableMenu): A new menu item display for the Dropdown component which enables expandable lists by one level
- de22be548: feat(TablePagination): TablePagination component will hide rows per page select when no onRowsPerPageChange argument passed

### Patch Changes

- de22be548: fix(DropdownContent): Handle `false` as child
- de22be548: fix(StyledLabel/TabPanel): Update various labels and TabPanel content to be neutral700 (instead of neutral500)
- de22be548: fix(Select/Combobox/Dropdown/DatePicker): Added support for closing components that have menus with the escape key inside of modals while retaining an open modal state.
- de22be548: fix(PasswordInput): Update placement of Show/Hide button on Large input size
- de22be548: fix(RadioGroup): Radio Group label is now a span to improve a11y
- de22be548: fix(Input): Update Input height to match button sizes: 40px (instead of 42px) and 56px (instead of 58px)
- de22be548: fix(NativeSelect): Update NativeSelect height to match button sizes: 40px (instead of 42px)
- de22be548: fix(Table/DataGrid): Update Ascending (point up) and Descending (point down) arrows to match other design systems
- de22be548: fix(Modal): Update padding so it's equal on all sides (16px small viewport or 24px for large)

## 4.1.1

### Patch Changes

- 0d718be80: fix(Input Base): Fixed case where default value of `0` did not render the default value in the input field
- 0d718be80: fix(Input/Textarea): Fix `maxLength` console warning regarding passing a boolean attribute
- 0d718be80: docs(tabs): Update TabProps to remove `isActive`-- this component does not use it. Use `activeIndex` on the `TabsContainer` to indicate the active tab

## 4.1.0

### Minor Changes

- 3d00dcc7e: feat(SimplePagination): New PaginationType `simple` which changes the pages in Pagination from a series of individual buttons to a dropdown.

### Patch Changes

- c0a658b5a: fix(Button): Update button z-index when it's in focus to bring the focus outline to the front.
- 35a33a7ae: fix(combobox): Disabled Multi Combobox disables the buttons inside it.
- cca876b3a: fix(dropdown): Dropdowns without `DropdownMenuItem` will get focused on open.
  Fixes issue where these dropdowns could not be closed on Escape in Safari, and should be readable by screenreaders.
- 630bb5ab3: fix(Character Counter): Two new props have been added. The `hasCharacterCounter` prop which defaults to `true` and the `maxCount` prop which replaces `maxLength` and enables the Character Counter.

  In the interim if an input needs a native `maxlength` and not a Character Counter, set `hasCharacterCounter={false}` and then use `maxLength`.

  Please note that in the meantime, `maxLength` is still supported but will need to be changed to `maxCount` as future releases will remove `maxLength` and `hasCharacterCounter`.

- caee2a755: fix(CharCounter): Update calculation for character length on rerender.
- d0c69155a: fix(inputbase): Update icon/button position for inputs with two icons.
- 6f53d1891: fix(Modal): Added support for closing individual nested modals with escape key.
- 395aea21c: fix(Pagination): Spacing, Tooltip inverse state, and VoiceOver support fixes.
- 7066b5c84: fix(TablePagination): TablePagination component now respects theme border radius on bottom corners
- f487b936f: fix(alertbase): Update height for toasts in AlertBase
- 4a10f8905: fix(select): Fix Multi Select placeholder text alignment

## 4.0.0

### Major Changes

- c01c53838: chore: Update to React v17.0.2

### Minor Changes

- 39ef67ade: feat(Alert): New additionalContent prop to enable adding styled children within an Alert or Banner.
- f311f81e9: feat(toggleButton): New Toggle Button component.
- ccacca490: (TablePagination, DataGrid) switch dropdown component in table pagination to native select

### Deprecations

- `dropdownDropDirection` prop is now deprecated

### Patch Changes

- b276664cd: Set fallback `font-family` for all components.
- f708b20dc: fix(character counter): Added value capability for Input and Textarea when using maxLength for an initial value.
- adba671f3: chore: Fix broken build
- e91c72c88: chore: Fixed warnings in the console.
- 9cb534ce8: fix(inputbase): Add optional width prop for InputBase - this affects and can be used in Input, PasswordInput, and Search
- 4301b98c1: fix(heading): Fix error that `"Property 'css' is missing"`
- d2956b5f1: chore: Update react-magma-icons to v3.0.0
- 0a4f2f8ce: fix: Revert the change to hex values of secondaryColors (secondary500, secondary600 & secondary700)
- 354a62232: fix(toggleButton): Fix hover states

## 3.2.1

### Patch Changes

- 0bf79d5de: style: fix linting errors and warnings
- 7b4549726: Update react-magma-icons version to 2.3.6
- 0d3e008bf: fix: Update hex of secondaryColors (secondary500, secondary600 & secondary700)
- 962253d56: fix(navtabs) Added focus state on first NavTab for accessibility fix.
- 6a01a5325: fix(input): Inputs with long placeholders && `isClearable` have appropriate padding
- fafe31580: fix(search): Search components with long placeholders && `isClearable` have appropriate padding
- f5189569b: fix(tabs): Disabled tabs have the disabled cursor

## 3.2.0

### Minor Changes

- 47015f38: feat(characterCounter): New Character Counter component.
- 15bdd2d0: fix(characterCounter): Added dynamic aria-live states for screen readers based on the amount of text in the input.
- 9daf9331: feat(combobox): `hasPersistentMenu` prop allows for the items list to stay visible after each selection on Multi Comboboxes
- fix(combobox): Placeholder on Multi Comboboxes now disappears when at least one item is selected
- eb9ed1f3: feat(input): Added left label position capability for Combobox, DatePicker, Input, NativeSelect, PasswordInput, Textarea, and TimePicker. An additional prop of labelWidth has also been implemented for use in a column of Inputs for styling purposes.
- 1893be73: feat(button): Subtle button

### Patch Changes

- 34c2957a: fix(combobox): Combobox items have a default `type="button"` to prevent issues when used inside a form.
- 85853eae: fix(MultiCombobox): Support for `isClearable` button for multi comboboxes. `isClearable` button supports `isInverse` for single and multi comboboxes.
- feat(combobox): Add `isTypeahead` prop to allow `selectedItems` items that are not in `items`.
- feat(combobod): Add `isLoading` prop to `ItemsList` to show a loading state
- 1110043a: fix(table): Add keyboard only focus to tables without a focusable element.
- 2fe13d60: docs(table): Storybook example with adjustable number of rows
- 95fc5ae7: chore(npm/node): Update versions

## 3.1.2

### Patch Changes

- 754c389b: fix(GlobalStyles): Fix default `a:hover` color to match Hyperlink
- ffa94511: fix(ButtonGroup): Add `flex-wrap: wrap` to ButtonGroup
- 9502d28a: fix(Input): Fix placement of `children` inside Input component (ex: help icon).
- 0de78513: build(deps): Bump react-magma-icons to 2.3.4
- 17ee57af: build: Update storybook packages to latest (6.4.12 -> 6.5.10)

## 3.1.1

### Patch Changes

- 663a334d: refactor(Input): Update Storybook example with a11y violations.
- 663a334d: fix(accordion): Accordion Item `buttonId` will be based on the index to avoid duplicate ids.
  refactor(accordion): Update Storybook example with a11y violations.
- 663a334d: refactor(appbar): Update Storybook example with a11y violations.
- 663a334d: fix(Native Select): Fixed dropdown caret which wasn't selecting the options on click.
- 663a334d: fix(Tabs): Removing unnecessary aria-label from wrapping div
- 663a334d: fix(datagrid): Add aria-label to sort by selectable button
- 663a334d: feat(datagrid): Add `isSortableBySelected` prop to DataGrid, allowing tables to be sorted by the selected items.
- 663a334d: fix(DatePicker): Fix support for non-default date formats (dd/mm/yyyy, yyyy/MM/dd, yyyy/dd/MM). Add support for MMMM d, yyyy.
- 663a334d: fix(input): Fix double focus on all input types (search, datepicker, password). When the icon is focused, only the icon will have visible focus and not the whole input.
- 663a334d: refactor(indeterminatecheckbox): Update Storybook example with a11y violations.
- 663a334d: fix(input): Fix double focus on the `isClearable` button on all input types (input, search, datepicker).
- 663a334d: fix(pagination): Fix Pagination a11y issue regarding `<ul>` only having `<li>` as children.
- 663a334d: refactor(radio): Update Storybook examples with a11y violations.
- 663a334d: refactor(skiplink): Update Storybook example with a11y violations.
- 663a334d: build(deps): bump parse-url from 6.0.0 to 6.0.2
- 663a334d: build(deps): bump terser from 4.8.0 to 4.8.1

## 3.1.0

### Major Changes

- 732f5c908: fix(button): Remove margin from buttons
  BREAKING CHANGE: Margin from buttons have been removed. Use `ButtonGroup` when using multiple buttons.

- 8690bbf3f: feat: Updating alerts to V3 styling, this effects banners and toasts in addition.
  Breaking Change: Muted Alert variant has been removed.

- 81b1b76d: dropdown: Remove deprecated prop `onBeforeShiftFocus`

### Minor Changes

- e9e7a600: fix(alert/banner/toast): Update hyperlink styles
  fix(banner): Update styles for close button
- d70e4cf17: feat(badge): Update hover/active/focus styles
- eeec9950: fix(input): fixed positioning for clearable button when inputs have an icon on the right or top.
- 787017f90: feat(buttongroup): New ButtonGroup component

- 8c17d7e8: feat(button): Updated hover/focus/active states on buttons using the new color palette.
- 23fc1b1a: fix(buttongroup): Add `Dropdown` support
- ce262ae30: feat(combobox): Update combobox items colors and error styling
- 97ea53aca: feat(spinner): Add `isInverse` support for Spinner component.
  feat(combobox/select): Update styling for items list inverse.
- e93d09159: fix(container): Update Storybook examples
- 733aa23b: fix(theme): Update `danger100` hex color
- 058ddea9: feat(datepicker): Update spacing around buttons
- c765e88d: feat(dropdown): Update dropdown item `isInverse` && `disabled` color.
- b5c4415d: 800 fix focus state in Dropdown Component. Updated modal docs
- ab69379b: fix(nativeSelect): Add background color to the options for `isInverse`. In Windows, the Native Select dropdown has a white background which makes the options invisible.
- 9ca1827b2: feat: Update colors throughout various components
- 27e91f1e9: feat(DatePicker): Update DatePicker with new colors. Add `isInverse` support.
- 484578a87: feat(Dropdowns): Updating Dropdowns with rebrand styles
- a4acd9ac6: feat(heading): Update expressive `contextVariant` styles.
- 7ab1d3c3: feat(table): Removing `hasOuterBorder` prop. This was a new prop this version, so this is not a breaking change.
- 7cec9a9ab: feat(button): Update Secondary button hover/active/focus states.
- ce9088243: bug(select): Fix hover styles in Select component to not have focus border.
- 133d2cf32: fix(table): update sortable table header cursor
- 0d9b45043: fix(select): update disabled state down arrow color
  fix(toggle): update toggle border color
  fix(combobox): update input border inverse danger color
  fix(table): update table inverse hasZebraStripes color
- a46f65ee: fix(table): fix `minWidth` scroll
- 31dfdba9: feat(table): Add `isInverse` support for TablePagination dropdowns
- 41215ce1e: feat(table): Update Storybook examples
- 403e601a: feat(tabs): Update Storybook examples
- 7d66f867: fix(timepicker): `onChange` is called on 'Backspace' key press
- cc23aacf6: fix(toast): bring back dropshadow for toasts
- ca2c61de6: feat(tooltip): Fix tooltip position bug
- 465fd0fce: fix: Toast X center alignment

### Patch Changes

- 9d8ae22c: fix(accordion): Update Storybook `isInverse` example
- 3a27353aa: bug: Dropdowns/Selects are hidden when used inside other components.
- 3a27353aa: fix(textarea): Textarea can now be cleared

## 3.0.0

**NOTE: 3.0.0 was an accidental release. Please use 3.1.x and above**

## 2.5.11

### Patch Changes

- 72db207d: fix: adding in reference for list props within the index
- 7ed798b5: fix(accordion.stories.tsx): fix Accordion expand collapse all story & change background to transparent
- a7e57b54: build(publish-next-yml): Add Deploy Dev Storybook to Netlify step to publish-next.

## 2.5.10

### Patch Changes

- e4c69ca5: fix(alert): add right padding of 12px
- 39b2fc49: fix(modal.tsx): Remove title attribute from modals
- cbadaccb: feat: List component
- 27cad886: Build/fix publish step
- 92e31554: Fix/drawer issues
- 6e481733: fix(tag.stories.tsx): On Delete With Icon Tags not updating color and isInverse
- 41522e87: feat: add `xLarge` for iconSizes
  fix: export `styled` and `useGeneratedId` for external components
- 5e9f8de5: fix(select.stories.tsx): fix Select multi example (again)
- ecd43306: fix(iconbutton.stories.tsx): updating IconButton stories to hide some properties
- 290efc90: fix(tablepagination.tsx): add activeIndex to tablepagination
- 8202898b: fix(select.stories.tsx): Fixing Select Multi story
- 3ed0d7de: chore(deps): bump browserslist from 4.14.2 to 4.20.2
- 452e52d5: fix(schemarenderer.stories.tsx): clean up schema data
- 0fc84127: fix(tag.tsx): Disabled tags have the correct cursor
- 14b24dd7: fix(tag.stories.tsx): Tag preview updates when control props are toggled
- ae7a1fc2: fix(InputBase/index.tsx): fix alignment for "Choose file" button for inputSize large
- 4f483f8f: docs: storybook Addon Measure package added
- 3208cf6f: docs(storybook): updating storybook version to 6.4.20 and adding essentials addon

## 2.5.9

### Patch Changes

This was an accidental release. Please skip this version and upgrade to 2.5.10.

## 2.5.8

### Patch Changes

- 444cd2bb: Update to fix header
- 7b0c5714: fix(form): allow customization of Heading in Form component

## 2.5.7

### Patch Changes

- 465dc468: feat: Tag Updates for additional colors
- 4da10cb8: fix(Tabs): call onChange function when tab panel is changed by keyboard navigation
- 1bbd5017: feat(tooltip): add an `open` prop for persistent tooltips
- a23e8307: Fix: Added portal back into modal
- c9907a67: feat: Inputs update: Removed top margin from helper and error messages related to inputs.
- fb4741bd: fix(dropdown): changed link color in dropdown to be dark gray instead of blue
- 6cbb9cf2: feat(dropdown): add onOpen property to be called when dropdown opens
- edbdda88: Release 2.5.7
- 2e4f06d6: feat: Predictive Search
- 22749327: feat: initial commit of the block quote component
- 253fd1c1: feat: input updates to support additional icon positioning
- dd443552: Remove unknown props on dom elements in breadcrumb. Specifically `isInverse`
- 156c5c1e: docs: page layout templates

## 2.5.6

### Patch Changes

- 19ac34d7: chore: update storybook to 6.4.0-beta.20 fixes react 17
- 2cdc9c2a: Allow for mouse to hover in to tooltip message
- 3435eede: fix(textarea): use specific TextareaHTMLAttributes
- 5ac10dfb: chore: letter-spacing additions for smaller font sizes
- cec68d47: fix(magma.ts): added type for primaryInverse color

## 2.5.5

### Patch Changes

- 84507cc4: feat: add fileuploader to i18n
- 8771bbfe: chore: update icons to 2.3.1
- ab506800: change to dropdown for table pagination, change drop direction to 'up', and allow dropdown drop direction to be changed through props.

## 2.5.4

### Patch Changes

- ae57efe9: fix date formatting for years under the year 1000
- 5ccb1dc2: unmount accordion panel elements when accordion is closed

## 2.5.3

### Patch Changes

- 52062bae: fix(input): passed messageStyle prop to inputMessage component

## 2.5.2

### Patch Changes

- 4980c87a: disable the clear and action buttons when the input is disabled
- ebdacccc: refactor(Dropdown): renamed handleMenuBlur to handleDropdownBlur
- 8ee194d4: extend TypographyProps for HeadingProps. Use Generic for TypographyProps
- aea1e089: fix(datepicker): keep close button below the helper information
- fix(datepicker): return focus to the previous element after closing helper information
- 21c2ac2e: fix(time-picker): prevent time from switching to am when hour changes
- 12380623: fix(input): add onClear function to be called when the input is cleared by clicking the clear button

## 2.5.1

### Patch Changes

- 95f30ed9: fix(modal): stopped background from scrolling when a modal is open
- 1fbd86f3: fix(timepicker): update am/pm to use type=button
- 92579adb: chore: updating styling
- c3b90d1d: feat: add xLarge for iconSizes
  fix: export styled and useGeneratedId for external components
- 3260fafb: Call onClose function when clicking outside of the dropdown menu
- e12e00cf: fix(textarea): default width to 100%
- 12d6d789: fix StyledButton: move creation of wrappers outside of StyledButton render function
- 93ecc6c8: Feature/grid: CSS-Grid component for Magma. Grid styles can be applied as props to quickly and easily create a layout.
- c5cec3f6: Add useFocusLock hook to fix focus jumping around inside of a modal that has components re-rendered.

## 2.5.0

### Minor Changes

- 8e3559c3: Refactor pagination component to use the new `usePagination` hook. Create new `Datagrid` component as well as a new `useDataPagination` hook to handle datagrid data.

### Patch Changes

- 68b265d0: fix: place ref for dropdown on the card
- acc9219d: refactor(text alignment): changing the banner alignment to left aligned
- 9a89c7af: feat(input): added isClearable prop to input base

## 2.4.0

### Minor Changes

- f0a1882f: fix/controlled-toggle: Update `Toggle` to have controlled and uncontrolled variants akin to `Checkbox`

- 88e2daee: Feature/datagrid: Creating a `Datagrid` component with the options to have selectable rows and pagination. As a part of pagination for the `Datagrid` component there is now a `useDataPagination` hook that creates a `pagination` object with the data needed to build any of our pagination components.

- b7f7e431: feature/transitions: Add `Transition` component. A reusable Transition components that allows teams to use the same standard transitions everywhere.

  ```
  <Transition fade nudgeTop>
    <div>child</div>
  </Transition>
  ```

- c49cda0e: Add new transition component
- 1ceb9951: Feature/accordion: Adding a new accordion component

### Patch Changes

- aaa4d559: Some minor adjustments to the appearance of inverse (dark) states in some components. Also some updates to docs structure for dark mode.
- efb6f297: feat: updating error styles for radios
- 6d2a2be6: chore: update icons
- 57e28ac7: feat(pagination): create new pagination component

## 2.3.12

### Patch Changes

- d0a7687d: fix(input): fix issue with inline inputs rendering too wide (such as search box)

### 2.3.9

- chore: update to node 14, npm 7
- fix(checkbox): switch to icon for unchecked state
- fix(dropdown): improve dropdown button styles for icons v2
- feature(flex): add flex component
- feature(spacer): add spacer component
- fix(formgroup): add label
- fix(Button): default to ButtonType.button
- fix(icons): update remaining v1 icons

### 2.3.8

- fix: update dependencies accross packages
- docs(checkbox): improve stories

### 2.3.7

- feat(icons): release v2.0.0

### 2.3.6

- Note: Version bump only for package react-magma-dom

### 2.3.5

- table: duplicate exports (1583413)
- ci(stories): add remaining stories
- refactor(breadcrumb): add generic index
- refactor(card): add generic index
- refactor(dropdown): add generic index
- refactor(navtabs): add generic index
- refactor(table): add generic index
- refactor(tabs): add generic index
- fix(combobox): fix error message and styling
- fix(select): fix error message and styling
- fix(checkbox): use IndeterminateCheckboxStatus in type
- fix(label): add labelPosition enum
- feature(table): add pagination

### 2.3.4

- ci(storybook): add storybook
- chore: update contributing guide
- fix(tooltip): improve positioning

### 2.3.3

- docs(theme): use magma theme in more places
- feat(combobox): add isMulti XOR
- feat(select): add isMulti XOR
- fix(dropdown): set border to 0
- feat(form): create form component
- fix(hyperlink): extend Anchor
- fix(theme): remove jsx pragma

### 2.3.2

- ci(actions): new github Actions
- ci(actions): deploy to Netlify
- test: add instructions for wallabyjs
- chore: delete archived packages
- build(lerna): update
- build(gatsby): add flags for faster docs preview
- docs(gatsby): switch to magic props tables
- feat(tooltip): introduce popperjs
- fix(combobox): support maxHeight
- fix(combobox): support customComponents

### [2.3.1-alpha.0](https://github.com/cengage/react-magma/compare/react-magma-dom@2.3.0...react-magma-dom@2.3.1-alpha.0)

### Bug Fixes

- **combobox:** select correct item using keyboard navigation ([bb05403](https://github.com/cengage/react-magma/commit/bb05403ef49166b3a38de4f7ac8d02fe979e2a83))
- **dropdown:** add interfaces with default props, testids ([65d15d7](https://github.com/cengage/react-magma/commit/65d15d70131cf45d40622f41e45bd96284729c10))
- **tab:** handle click parameter names fixed ([70dc881](https://github.com/cengage/react-magma/commit/70dc881078a1823c7031eb973362eef369682dc3))

## [2.3.0](https://github.com/cengage/react-magma/compare/react-magma-dom@2.3.0...react-magma-dom@2.3.0)

### Features

- **combobox, select:** use spacing from theme ([71d3026](https://github.com/cengage/react-magma/commit/71d302656a82a286c16bd2eb4f73893ab5f450f4))
- **component:** spacing updates ([e2ffcaa](https://github.com/cengage/react-magma/commit/e2ffcaa3718625a01d8778366c0db13e46c595ac))
- **datepicker:** use spacing from theme ([cec752f](https://github.com/cengage/react-magma/commit/cec752f1f78a11e8ab571264b4673cfdbfad1a9f))
- **loadingindicator, progressbar, spinner:** use new spacing ([513fa48](https://github.com/cengage/react-magma/commit/513fa487348b06386648f7a93571c058883d37cc))
- **paragraph, heading:** use spacing scale from theme ([4afac5f](https://github.com/cengage/react-magma/commit/4afac5ffd7e3b7d3c78b4bdf9f32a695833ccba7))
- **progress bar:** update spacing and animation, docs fixes ([221c944](https://github.com/cengage/react-magma/commit/221c9445b8e7f6ab47ad22c1bd950958da3bc535))
- **spinner, progressbar:** allow string or number for size ([e6030d5](https://github.com/cengage/react-magma/commit/e6030d56d3e386fe906ef426c5655bd53bdf1620))

### Bug Fixes

- **dropdown:** export DropdownAlignment and DropdownDropDirection ([458c4b4](https://github.com/cengage/react-magma/commit/458c4b4adcbad85a63b1883d5b613cff3cce257d))
- **dropdown:** remove auto focus of button on close ([2d9a27c](https://github.com/cengage/react-magma/commit/2d9a27c6c62165f6b8614ede80a6f5899c12c4af))
- **modal:** fix modal body, header padding ([33a9b8a](https://github.com/cengage/react-magma/commit/33a9b8a6f7a955eb2da4ac77247bb623b22b1410))
- **modal:** fix style issues ([52e3dc8](https://github.com/cengage/react-magma/commit/52e3dc8ca60f14684361d44abad1a9204294ba21))
- **tab:** handle click parameter names fixed ([70dc881](https://github.com/cengage/react-magma/commit/70dc881078a1823c7031eb973362eef369682dc3))
- **tabs:** allow for custom onClick on individual tab ([b3f598a](https://github.com/cengage/react-magma/commit/b3f598af11ca9a7d4a2a82accaa84d2dc865075a))
- **tooltip:** added event watcher on esc key ([3060740](https://github.com/cengage/react-magma/commit/3060740a8f23f68f7dd441b73ddb6d01e668748c))
- **tooltip:** removed deprciated keyCode ([3ad9cb9](https://github.com/cengage/react-magma/commit/3ad9cb9b0cd9b9ccd01431b04862ffbfe174df6c))
- **typography:** export TypographyContextVariant ([1012171](https://github.com/cengage/react-magma/commit/101217160ba2b5bce1e3931d77f39ee77d6f8b64))
