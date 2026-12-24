# Tasks

## 1. Focused fix

- [x] 1.1 Add tests in `Tab.test.js`/`CustomTab.test.js` covering **Tabs without panels** and **Active panel reference after switching** for styled and unstyled tabs, including an onChange-driven external form. In `Tab.test.js`/`TabPanel.test.js`, cover **Panel added or removed** and **Consumer-provided panel ID**, including `id={undefined}` retaining its generated fallback. Keep the selected-tab-without-panels Axe test with `aria-valid-attr-value` enabled. Run new defect tests before the fix and record expected failures; inactive-tab-only Axe checks do not prove the defect.
- [x] 1.2 Implement the single optional mountedPanel state/setter in `TabsContainer.tsx`, active-panel useEffect publication/cleanup and resolved ID in `TabPanel.tsx`, and conditional generated references in both `Tab.tsx` branches. Add the **Explicit styled Tab reference** assertion to `Tab.test.js`, retaining ScrollSpy coverage. Verify the tests from 1.1 pass, partial-provider tests pass unmodified, explicit styled values retain precedence, and mounting, CustomTab override handling and interaction handlers are untouched. Temporarily remove only the fix, confirm the new defect assertions fail, restore it and confirm they pass; existing explicit-value/interaction assertions are regression guards.
- [x] 1.3 Add a short note in `website/react-magma-docs/src/pages/api/tabs.mdx`: generated references follow mounted panels; external content needs consumer-provided `aria-controls` targeting an existing ID, which alone does not ensure full accessibility. Verify wording matches the spec and the original panel-free examples remain unchanged; no new story.
- [x] 1.4 Add exactly one new `.changeset/tabs-aria-controls.md` with patch entries for `react-magma-dom` and `react-magma-docs`. Verify it describes only this fix and all existing Changesets remain untouched; adjust release classification only if required by compatibility review.

## 2. Verification

- [x] 2.1 Run focused Jest checks with `npx --no-install jest --runTestsByPath packages/react-magma-dom/src/components/Tabs/Tab.test.js packages/react-magma-dom/src/components/Tabs/TabPanel.test.js packages/react-magma-dom/src/components/Tabs/TabPanelsContainer.test.js packages/react-magma-dom/src/components/Tabs/TabsContainer.test.js packages/react-magma-dom/src/components/Tabs/Tabs.test.js packages/react-magma-dom/src/components/Tabs/CustomTab.test.js packages/react-magma-dom/src/components/Tabs/TabsScrollSpyContainer.test.js --runInBand --coverage=false`. Verify zero exit status and retain existing interaction coverage without adding separate click/keyboard/focus/callback specifications.
- [x] 2.2 Run the AGENTS.md expert compatibility review agent on the implementation diff. Verify no unintended export, prop/default, DOM-hook, accessibility, ref, theme or runtime breaks; resolve/report findings. If an unavoidable break exists, flag it, use a major Changeset bump and document migration; prefer a compatible correction.
- [x] 2.3 Run `openspec validate --all --strict`, `npm run compiler-checks`, `npm run lint`, `npm test -- --watch=false`, and `npm run build`. Verify clean exits; record unavailable checks or baseline failures separately from regressions. Review the final diff for this issue's scope.
- [x] 2.4 Build core using `npm run build --workspace=react-magma-dom` before starting/restarting `npm run docs`; confirm local `/api/tabs/` uses the changed build. The user runs the current Axe DevTools scan after load and tab switching. Keep this task pending until the user supplies zero `aria-valid-attr-value` findings without adding panels. Record browser, OS, Axe version, tested states and result; keep unrelated findings separate. No deployment is required.

All five scenarios map to tasks 1.1 and 1.2.

Local verification, 2026-12-24, macOS, `/api/tabs/`:

- Chrome 158, Axe 4.13.0: zero `aria-valid-attr-value` findings on load
  and after switching tabs.
- Firefox 162, Axe 4.10.3: zero `aria-controls` findings.
- Safari 27: manual attribute inspection, no Axe scan.
