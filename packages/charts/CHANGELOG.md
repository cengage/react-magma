# @react-magma/charts

## 16.0.2-next.0

### Patch Changes

- Updated dependencies [dd9312e]
  - react-magma-dom@7.1.1-next.0

## 16.0.1

### Patch Changes

- fix(charts): add a tooltip to the More options button
- chore: require `react-magma-icons` `^3.3.1`

  fix(docs): resolve the icons ESM entry to support Gatsby server rendering

- fix: update components to use outlined icons
- chore: update `react-magma-icons` to `^3.3.0`

## 17.0.0-next.4

### Patch Changes

- 5ef7f2c: fix(charts): add a tooltip to the More options button

## 17.0.0-next.3

### Patch Changes

- 571c6c3: fix: update components to use outlined icons

## 17.0.0-next.2

### Patch Changes

- f041d00: chore: require `react-magma-icons` `^3.3.1`

  fix(docs): resolve the icons ESM entry to support Gatsby server rendering

## 17.0.0-next.1

### Patch Changes

- Updated dependencies [9fcd834]
- Updated dependencies [9fcd834]
  - react-magma-dom@7.1.0-next.2

## 16.0.1-next.0

### Patch Changes

- b188410: chore: update `react-magma-icons` to `^3.3.0`
- Updated dependencies [b188410]
  - react-magma-dom@7.0.1-next.0

## 16.0.0

### Major Changes

- 4ca06ad: feat: apply the 2026 Magma rebrand across components and documentation

  - Replace legacy semantic color ramps with the new primitive and brand palette.
  - Update component colors, typography, interaction states, spacing, and styling.
  - Refresh the documentation navigation, homepage, examples, branding, and accessibility guidance.
  - Align Dropzone and Charts with the updated theme tokens.

  See the [2026 theme migration guide](https://react-magma.cengage.com/api-intro/2026-theme-migration/) for guidance on replacing removed color tokens and preserving legacy border radii.

## 14.2.1

### Patch Changes

- 8fcb8fc: fix(charts): hide the hover ruler line from screen readers
- 8fcb8fc: fix(charts): improve point Tab navigation accessibility after chart rerenders

## 14.2.0

### Minor Changes

- 957ec07: feat(charts): add `additionalContent` prop for additional content between toolbar and chart
- 957ec07: feat(charts): add `titlePrefix` and `titleSuffix` props to the chart toolbar

### Patch Changes

- 957ec07: fix(charts): fix the `chartToolbar` "Download as PNG/JPG" image export
- 957ec07: fix(charts): Add focusing for dot content - tooltip appears at the focused dot when tabbing through chart data points.

## 14.1.0

### Minor Changes

- 4aebca4: feat(CarbonChart): add `chartToolbar.titleLevel` to set the chart title heading level from 1 to 6; defaults to 2

### Patch Changes

- 4aebca4: fix(CarbonChart): announce legend item isolation and restoration to screen readers
- 4aebca4: fix(CarbonChart): prevent duplicate legend fieldsets and announce legend context in VoiceOver
- 4aebca4: fix(CarbonChart): group legend checkboxes in a semantic fieldset with an accessible legend
- 4aebca4: fix(CarbonChart): expose each chart as a labeled region to assistive technology
- 4aebca4: fix(CarbonChart): assign valid roles to labeled SVG groups to prevent prohibited ARIA attribute combinations

## 14.0.0

### Major Changes

- 8ef29cd: Major version release v14.0.0 — React 18 support.

  **Breaking Changes**

  - **React 18 required.** The `react`/`react-dom` peer dependencies are now `^18.3.1`, and `react-magma-dom` is now `^5.0.0`. React 17 is no longer supported.
  - **`LineChart` removed.** The deprecated `LineChart` component is no longer exported from `@react-magma/charts` — use `CarbonChart` instead.

### Patch Changes

- Updated dependencies [8ef29cd]
  - react-magma-dom@5.0.0

## 13.1.1

### Patch Changes

- d368a9894: fix(charts): Show the tooltip on the focused data point when tabbing through chart dots.

## 13.1.0

### Minor Changes

- e316bcb: feat: Add accessible chart toolbar with "Show as table", fullscreen, and "More options" buttons

  Adds a new `chartToolbar` prop to `CarbonChart` that renders a WCAG 2.2 compliant toolbar replacing Carbon's built-in navigation controls. When provided, Carbon's toolbar is automatically disabled and replaced with accessible Magma components featuring:

  - **Show as table** button with `aria-haspopup="dialog"` and `aria-expanded`, opening a focus-trapped Magma Modal with semantic headings and an accessible data table
  - **Fullscreen** button without `aria-haspopup` (fixing the previous WCAG violation)
  - **More options** dropdown using Magma's Dropdown component with proper menu semantics

  Also exports standalone composable components (`ChartTableButton`, `ChartFullscreenButton`, `ChartMoreOptionsButton`, `ChartTableModal`, `ChartDataTable`, `ChartToolbar`) for adopters who need granular control outside of `CarbonChart`.

### Patch Changes

- cb81479: chore: add optional `ariaLabel` property for SVG container
- c00f190: fix(charts): trap focus in Carbon Charts "Show as table" modal
- ff53255: chore: update charts peer dependencies
- 7c8c1ea: fix(Charts): Fix magma styles not applied to carbon charts.
- e316bcb: Chore: update react-magma-icons version

## 12.0.0

### Major Changes

- ef8a2740a: chore: fix @react-magma/charts package to include styles and correct exports

### Minor Changes

- ef8a2740a: fix(charts): fix build
- ef8a2740a: feat (CarbonCharts): Support custom colors.

### Patch Changes

- ef8a2740a: fix(charts): Add white outline to scatter points

## 11.0.0

## 11.0.0-next.2

### Patch Changes

- Updated dependencies [edbc5c0a2]
  - react-magma-dom@4.9.0-next.3

## 10.0.1-next.1

### Patch Changes

- Updated dependencies [b65154ad5]
  - react-magma-dom@4.8.1-next.0

## 10.0.1-next.0

### Patch Changes

- 1f5f822d1: build(deps): bump dompurify from 3.1.6 to 3.2.4 in /packages/charts

## 11.0.0-next.0

### Patch Changes

- Updated dependencies [79435c964]
  - react-magma-dom@4.8.0-next.0

## 10.0.0

### Patch Changes

- 02db8e632: fix(Charts): Fix circle styles for `Charts`.

## 10.0.0-next.2

### Patch Changes

- 6869467ff: fix(Charts): Fix circle styles for `Charts`.

## 10.0.0-next.1

### Patch Changes

- Updated dependencies [c815b89ac]
  - react-magma-dom@4.7.0-next.1

## 9.0.1-next.0

### Patch Changes

- Updated dependencies [f45bdde78]
  - react-magma-dom@4.6.1-next.0

## 9.0.0-next.0

### Patch Changes

- Updated dependencies [fdf2dc929]
  - react-magma-dom@4.6.0-next.0

## 8.0.0-next.5

### Minor Changes

- ae668a3e5: Updating emotion to v11

## 8.0.0-next.4

### Patch Changes

- Updated dependencies [9e38e9e7f]
  - react-magma-dom@4.5.0-next.7

## 7.0.1-next.3

### Patch Changes

- 9f43ba1e6: fix(CarbonCharts): Minify styles

## 7.0.1-next.2

### Patch Changes

- f894d4a0d: chore: Deprecate LineChart

## 7.0.1-next.1

### Patch Changes

- 2f317e12d: fix(CarbonCharts): Remove exports & remove highlight import

## 7.0.1-next.0

### Patch Changes

- Updated dependencies [9f1e0956a]
  - react-magma-dom@4.4.1-next.0

## 7.0.0

### Minor Changes

- 308563ced: feat(CarbonCharts): Support Carbon Charts: AreaChart, StackedAreaChart, DonutChart, GroupedBarChart, LineChart, LollipopChart, PieChart, SimpleBarChart, StackedBarChart.

## 7.0.0-next.1

### Patch Changes

- Updated dependencies [ab6ffd4ed]
  - react-magma-dom@4.4.0-next.2

## 6.0.1-next.0

### Patch Changes

- Updated dependencies [3e14d4bd8]
  - react-magma-dom@4.3.1-next.0

## 6.0.0-next.1

### Patch Changes

- Updated dependencies [c47fc18b4]
  - react-magma-dom@4.3.0-next.2

## 5.0.1-next.0

### Patch Changes

- Updated dependencies [fc3098851]
  - react-magma-dom@4.2.1-next.0

## 5.0.0

## 5.0.0-next.0

### Patch Changes

- Updated dependencies [9a09b8b55]
  - react-magma-dom@4.2.0-next.0

## 4.0.2

### Patch Changes

- Updated dependencies [871820e8d]
  - react-magma-dom@4.1.1-next.0

## 4.0.1

### Patch Changes

- 1238e8d: Fix handleKeyboardInstructionsButtonKeydown type error

## 4.0.0

### Patch Changes

- Updated dependencies [3d00dcc7e]
  - react-magma-dom@4.1.0-next.2

## 3.0.1

### Patch Changes

- Updated dependencies [f487b936f]
  - react-magma-dom@4.0.1-next.0

## 3.0.0

### Major Changes

- c01c53838: chore: Update to React v17.0.2

## 2.0.1

### Patch Changes

- 7b4549726: Update react-magma-icons version to 2.3.6

## 2.0.0

### Patch Changes

- 95fc5ae7: chore(npm/node): Update versions

## 1.0.2

### Patch Changes

- 0de78513: build(deps): Bump react-magma-icons to 2.3.4

## 1.0.1

### Patch Changes

- Updated dependencies [fc8a20bf]
  - react-magma-dom@3.1.1-next.0

## 1.0.0

### Patch Changes

- Updated dependencies [366b25af]
  - react-magma-dom@3.0.0-next.0
