# Design

## Context

See proposal.md for scope and specs/tabs/spec.md for the five scenarios. Tab generates a panel reference unconditionally, while inactive TabPanel returns null and its final prop spread can override the generated ID.

Evidence:

- User-verified in a live consumer application on 2026-12-24: three tabs update a shared form outside TabsContainer through `onChange`; no tabpanel elements exist and all references are invalid in every selection state.
- Axe Pro 4.13.0 scan of `https://next--upbeat-sinoussi-f675aa.netlify.app/api/tabs/` at 2026-12-22T18:05:35.207Z: seven `aria-valid-attr-value` findings on selected tabs without panels: Text Transform (3), Icon Position (3), inverse With Dark Grey Background (1). No examples with panels appear among those findings.
- Installed Axe 4.10.2 skips this attribute check when `aria-selected="false"`; an inactive-tab-only Axe test does not prove the fix.

## Decisions

TabsContainer holds one `mountedPanel` state, `{ id, index } | null`, and its stable setter. Both context fields are optional so existing partial-provider tests pass unmodified; absent support produces no generated reference.

TabPanel destructures `id` from props and resolves it from the consumer ID or generated ID, so `id={undefined}` cannot erase the fallback through prop spreading. An active panel publishes `{ id, index }` in `useEffect` and returns cleanup that clears it; inactive panels neither set nor clear it. Dependencies are active state, resolved ID, index and the stable setter, never mountedPanel. Passive cleanups precede replacement setups; the single-panel approach needs no ownership guard or registry.

Tab generates a reference only when active and `mountedPanel.index` matches its index. Styled Tab keeps existing explicit-value precedence outside that check. Unstyled Tab uses the corrected generated value but retains its existing explicit/child override behavior. Assertions run after effects settle.

Always mounting panels would change content lifecycles and still not fix compositions that supply no panels; preserve current mounting and TabPanelsContainer's duplicate child rendering. Multiple simultaneous panels remain outside this fix.

Click, keyboard, focus and callback behavior remain unchanged and covered by existing tests.

## Risks / Non-Goals

Removing dangling attributes changes observable ARIA output; verify compatibility before final release classification. Do not add CustomTab precedence changes, a story or dedicated SSR/hydration/Strict Mode work. Contrast and ScrollSpy scroll-area keyboard findings remain separate. The generated-ID announcement lookup still excludes custom-ID panels and external content.

Docs will explain that external content needs consumer-provided `aria-controls` targeting an existing ID; that alone does not establish full accessibility. Associating external content remains the consumer's responsibility.

## Acceptance

Build core with `npm run build --workspace=react-magma-dom`, start/restart `npm run docs`, and confirm local `/api/tabs/` uses the fix. The user scans with current Axe DevTools after load and tab switching; require zero target-rule findings without adding panels. Record browser, OS, Axe version, states and result; leave acceptance pending until supplied.
