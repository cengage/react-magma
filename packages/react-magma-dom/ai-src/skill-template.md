---
name: react-magma
description: Use when writing or editing React UI in a project that depends on react-magma-dom (Cengage's accessible component library) — finding the right component, its props, theming, inverse surfaces, icons and accessibility.
---

# React Magma (react-magma-dom {{version}})

Accessible React component library. This guide is generated for react-magma-dom {{version}}, which requires React {{reactVersion}}.

## How to use this guide

1. Open a known component card directly, or use the [component index](index.md) and categories to discover components. Use a matching non-deprecated component whenever its API supports the requested behavior.
2. Use a selected component's card for its public import, choice rule and example where provided. Read its linked installed declarations and JSDoc for props, types, accepted values, enums, deprecation guidance and documented defaults. Defaults are not always documented there. If API or behavior remains unclear after checking declarations, inspect the installed implementation. Never guess or force unsupported props with casts or `any`.
3. Read [styling-guide.md](styling-guide.md) before choosing custom layout, spacing, typography, colors or theme styles. Read [setup-guide.md](setup-guide.md) when configuring providers, theming, i18n or other package-level APIs.
4. Preserve requested behavior; do not invent required fields, validation or defaults.
5. Review your diff against the rules below, then run the project's configured type-check. A bundler build may not check TypeScript; report when no type-check is available.

## Required design-system rules

- Use `Heading` with a semantic `level` instead of raw `h1`–`h6`, and `Paragraph` instead of raw `p` for standalone content; preserve built-in component typography. Use Magma typography variants for other styled text.
- Use Magma layout and widgets: `Container`, `Flex`, `Grid`, `Spacer`, `Card`, `Table`, `Tabs`, `Pagination`, `EmptyState`, etc. Keep native semantic landmarks; custom replacements require an API gap or an explicit user/project exception. Explain any exception.
- Read the active `ThemeContext` for spacing, colors, fonts, text sizes, radii, icons and breakpoints. Do not introduce literal design values, external fonts or cosmetic overrides of Magma states.
- Map intended spacing to the nearest active `spaceScale` value; ties use the smaller value. With default tokens, 5px becomes `spacing02` (4px), not a new 5px rule. Do not bypass tokens with arithmetic. Preserve explicit requirements and accessibility constraints; see [styling-guide.md](styling-guide.md) for structural CSS exceptions.

## Library conventions

- `TabsScrollSpyContainer` and `TabScrollSpyPanel` are deprecated due to accessibility limitations and planned for removal in an upcoming release. Do not use them in new code. There is currently no direct replacement in React Magma; standard `Tabs` and `NavTabs` do not provide ScrollSpy behavior. For existing usages, discuss the migration approach before changing the interface or its behavior.
- Omit optional props when the desired value is already the component default. Verify defaults in the installed version's declarations, JSDoc or implementation before omitting them. Set props explicitly when overriding a default; keep required props and explicit values needed to override inherited context.
- Import from the package root: `import { Button, ButtonColor } from 'react-magma-dom'`.
- Variants are exported enums (`ButtonColor.secondary`, `ModalSize.large`).
- Dark backgrounds: `isInverse` prop, or `<InverseContext.Provider value={{ isInverse: true }}>` for a region.
- Accessibility is built in: form fields take `labelText`, icon-only buttons require `aria-label`, `Heading` takes a semantic `level`.
- `Hyperlink` takes `to`, not `href`.
- When an icon is needed, look for it in `react-magma-icons` first and verify its exported name and props in the installed package. Import from `react-magma-icons`; don't draw a replacement or use another icon library unless the project specifically requires it.

Theme, i18n, and other package-level APIs: [setup-guide.md](setup-guide.md).

## Optional add-on packages

- **CarbonChart** (`@react-magma/charts`) — Accessible chart (`type`: bar, line, area, pie, donut, gauge, scatter…); `chartToolbar` adds table view, fullscreen and downloads (chart, graph, data visualization, bar chart, line chart, pie chart, dashboard). Also: CarbonChartType.
- **ChartTable** (`@react-magma/charts`) — Parts for a custom chart toolbar and table view; prefer `CarbonChart` `chartToolbar` (chart toolbar, chart data table, fullscreen chart). Also: ChartDataTable, ChartFullscreenButton, ChartMoreOptionsButton, ChartTableButton, ChartTableModal, ChartToolbar.
- **Dropzone** (`@react-magma/dropzone`) — Drag-and-drop file upload with previews, type/size/count limits and progress (file upload, drag and drop, dropzone, file input, attachment, uploader). Also: FileIcon.

These packages are installed and versioned separately. Check the installed package's public exports and declarations before using its API; if it is absent, propose installing a compatible version and ask first. This `react-magma-dom` index does not describe add-on APIs. Do not assume a separate charts CSS import: check the installed package's published files.

### Public hooks

Public hooks available for consumer use: `useDeviceDetect`, `useFocusLock`, `useMediaQuery`.

### Other public exports

{{core}}
