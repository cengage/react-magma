# React Magma rules for UI work in consumer applications

Apply these rules when creating or changing React UI or UX in a project that uses `react-magma-dom`. Read this file before choosing components or writing styles.

React Magma is the required and primary design system for all new or changed UI in an application that uses `react-magma-dom`. This is the first design decision: before writing UI, identify and use the installed Magma components, variants, icons, and theme that fit the requested behavior. Adapt the requested UI to Magma's supported patterns while preserving the user's required behavior. Do not start with custom or native controls and style them to resemble Magma. Do not choose a non-Magma solution for speed, familiarity, or preference. Use non-Magma UI only when the installed library cannot provide the required behavior or the user explicitly requests a scoped exception; document that reason. The installed package determines which APIs exist, so never assume that a component, prop, token, or example from another release applies. Do not add unrequested controls, fields, actions, copy, validation, dependencies, or decorative elements; include what the requested behavior and accessibility require.

## Find the relevant installation

- Identify the application or workspace being changed. Inspect its manifest, lockfile, package manager, existing Magma imports, wrappers, theme setup, and styling conventions.
- Determine the exact installed `react-magma-dom` version **from that application**, not from a dependency range or another workspace. Use its package manager and module resolution; account for Yarn PnP and other nonstandard layouts.
- If dependencies are not installed, check the lockfile and repository guidance. Install them when the task permits it. Do not silently add or upgrade React Magma, React, Emotion, or icons to make an example work.
- If several applications are plausible and the target cannot be inferred, ask which one to change. If the installed version or API remains unavailable, state the gap and ask only for the information needed to proceed.

## Check the API needed for the task

- Before creating any UI control, layout, typography, icon, or styled replacement, search the installed public exports for a suitable Magma component. This search is required even when you expect no match. Read the resolved package metadata, including version, public entry points, declarations, and peer dependencies. Follow public type exports to confirm names, required and optional props, defaults, accepted values, enums, callbacks, and ref types needed for the task.
- When declarations do not establish defaults or runtime behavior, inspect existing application usage, package examples or documentation when available, or the readable installed implementation. Verify any example against the installed package's public API.
- Import from supported public package entry points. Do not assume that a path found inside compiled code is a supported import.
- Check `react-magma-icons`, `@react-magma/charts`, or `@react-magma/dropzone` separately when the task uses them, including any required styles or setup. Do not copy APIs or examples from another release or use casts or ignores to force unsupported Magma APIs.

## Compose the UI

- Use an existing application wrapper around a Magma component when it provides the required behavior. Otherwise, if an installed Magma component supports the requested behavior, you must use it instead of creating a custom substitute. Preserve requested behavior; do not invent requiredness, validation, or defaults.
- Choose by interaction semantics. Distinguish an action from navigation; a menu of actions from choosing a form value; tabs within a page from navigation between pages; a dialog, drawer, and anchored content; temporary feedback from an inline or page-wide notice; and a composable table from a data-driven grid. Candidates in some releases include `Button`/`Hyperlink`, `Dropdown`/`Select`/`Combobox`, `Tabs`/`NavTabs`, `Modal`/`Drawer`/`Popover`/`Tooltip`, `Alert`/`Banner`/`Toast`, and `Table`/`Datagrid`. Use a candidate only after confirming its installed export and behavior.
- Use installed Magma typography, layout, controls, feedback, and icons for all supported UI. Use `Heading` for standalone headings and `Paragraph` for standalone paragraphs when those components are exported by the installed version. Preserve semantic heading levels independently of visual style, and preserve typography supplied by a component's own title, header, description, or label API instead of nesting duplicate typography components. Follow the installed library's typography variants and theme typography values for other text. If an icon is needed, use an installed `react-magma-icons` icon when suitable before drawing one or adding another icon library. Keep native landmarks, forms, and valid table/list and interactive structure.
- Use native markup or a focused custom component only when no installed Magma component or existing wrapper supports the required behavior, or when the user explicitly requests an exception. Apply the active theme to any custom styling. In the completion summary, name the exact API gap or the user's scoped exception. Styling preference, convenience, or unfamiliarity with the API is not a valid reason to bypass Magma.
- Use supported Magma component variants and defaults before adding CSS. Omit an optional prop only after confirming its default; set it when overriding a default or inherited context. Do not use CSS to replace Magma typography, colors, focus, hover, or disabled states. Make an override only for a user-requested or project-required visual requirement that the installed API cannot express, and preserve accessibility and theme support.
- Follow the application's active theme access pattern rather than styling from a static default theme. Verify available token names, values, and theme overrides. For every new visual style, you must use a suitable active-theme token or Magma component variant for colors, spacing, typography, fonts, radii, and other design-system values. Do not introduce hard-coded design values when a suitable token or variant exists. Choose colors by role and contrast. Preserve explicit design dimensions, accessibility minimums, and behavior-critical values. Check whether a spacing prop expects a CSS length, number, multiplier, or enum before passing a token. If no suitable token exists, follow an established project convention or explain the necessary value.
- Keep the application's existing styling tools, fonts, global styles, providers, and localization patterns. Add setup only when needed; do not duplicate providers, reset a custom theme, or introduce a styling library solely to use Magma tokens. Check whether the installed theme or i18n contexts already have useful defaults before adding providers. Respect the installed inverse-surface API. If custom CSS variables style content rendered through a portal, ensure the portal can access them. Use application localization for product copy and the installed Magma i18n API for library-owned strings.
- Preserve existing form and keyboard behavior. Use the field's label API where available and provide an accessible name for icon-only controls. Verify button submission types, focus handling, error associations, announcements, and dialog focus restoration where the changed flow depends on them. Do not duplicate behavior already supplied by the installed component.

## Verify the change

Run the relevant checks available in the target application, including type checking when configured, and verify affected interactions. A bundler build alone may not check TypeScript. Review every new control and visual style: use an installed Magma component or existing wrapper whenever it supports the behavior; use a Magma variant or active-theme token for every new design-system visual value. Remove unsupported APIs, custom replacements that bypass suitable Magma components, invalid semantics, and hard-coded design values where a token or variant exists. Structural CSS values and explicit dimensions from the user's requirements remain valid. For every exception, record the missing API or user's explicit request.

In the completion summary, identify the installed version or explain why it could not be established. Report the checks run and any material API or design exceptions. Do not claim a check or behavior was verified without evidence.

## Definition of done

A UI task is complete when:

- The requested behavior is implemented without adding unrequested controls, content, validation, or visual elements.
- Suitable components and wrappers from the application's installed React Magma version are used wherever they support the requested behavior.
- Standalone headings and paragraphs use the installed `Heading` and `Paragraph` components when available; semantic heading levels and built-in component typography are preserved.
- New design-system visual styles use suitable tokens from the active Magma theme or supported component variants. No suitable token or variant is replaced with an arbitrary literal value.
- The result preserves semantic markup, keyboard operation, accessible names, focus behavior, and form behavior relevant to the change.
- Relevant project checks have been run and affected interactions have been reviewed.
- Every exception to Magma usage is tied to a specific API gap or an explicit user request and is reported in the completion summary.
