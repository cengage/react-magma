# Contribution Guidelines

## Convention
The react-magma team puts a lot of time, effort, and thought into making decisions around all aspects of the implementation of this component library. That effort includes ensuring that the react-magma code maintains a consistent look and feel across the entire repository. Before starting on your first PR please make sure to have a look at other components to see the different convention choices and structure. If you do see something that you believe should be changed, added, or might benefit from your unique perspective, please bring it to the react-magma team for discussion before making that change in your new component or fix.

Similarly, the docs pages should follow the existing conventions as well. Each component should have a corresponding mdx page to appear within the docs site with relevant examples. Look at the docs pages for other components as examples, and please try to stay as consistent as possible with wording and writing style.

## Stay Focused
If, while you're looking through the repository, you see something outside of your component that you are focused on that you believe should be changed / fixed please let the team know. For your PR, make sure you stay focused on what you were originally intending on working on. That does not mean that we can't make changes outside of your component, but we want to make sure it's the right choice and if it is, we will create a separate PR as there may be side effects.

## Pull Request Rigor
We appreciate the help with anything that comes in through a pull request, but please realize that we will not be rushing anything through and any developer should expect a decent amount of feedback on any pull request. Being a library that is used across multiple teams means that we need to make sure we are thinking of as many situations as possible, so even if you believe the component is ready for your team there could be more that we ask for to allow for the component to be used in a broader scenario.

## Accessibility (A11y) and Performance
We want to make sure that a11y and performance are in the front of our minds in everything we develop. As we are a library being used in multiple products, we would like to make sure that we build in the best practices to ensure quality across the board. When implementing your PR, please keep these in mind as we will not accept any PRs that do not meet these standards.

## Theme
We have a base theme built out and allow for the consumer to use their own, separate theme if need be. Make sure not to hard code any colors or refer directly to the magma theme in those implementations. Instead, components should use the ThemeContext, which will use the magma theme by default. If you do not see a color that you need to use as part of the magma theme, please talk to the team and we can find out where that color should live.

## Collaboration and Final Decisions
The react-magma team welcomes your suggestions and contributions. This project works best as an open, cross-organization collaboration. Please bring your ideas and constructive criticism to the team and we can brainstorm, engage in healthy debate, and work together towards the best possible solution. Because the react-magma team is ultimately responsible for the ongoing development and support of these components, the core team will make (and own) final decisions regarding public API, internal implementation details, build tools, coding style, and which work is the priority. Once a decision has been made, everyone involved needs to be willing to disagree and commit in the interest of moving forward.

## Communication
Communicate often. Make sure you are giving progress updates for any PR. With more communication we can catch things earlier and help you develop using the conventions and practices that we have built in. This will also ensure a much faster PR approval if we are on the same page the whole time.

## Spec-driven development with OpenSpec

We use OpenSpec for spec-driven development. Review the change proposal and affected specs before implementation; specifications grow as changes are made. See [`openspec/config.yaml`](openspec/config.yaml) for artifact guidance and [`AGENTS.md`](AGENTS.md) for repository rules.

Keep the implementation and its OpenSpec artifacts in the same PR. Keep the change active during review so reviewers can read and refine the proposal and spec. Once they agree on the change, verify and archive it in the same PR, complete any Discovery migration, and get final approval before merging.

## AI component discovery metadata

A component without an OpenSpec main spec keeps its discovery card in the owning package's `ai-src/discovery/<Component>.md`: `packages/react-magma-dom`, `packages/charts`, or `packages/dropzone`. Once it has a main spec, its metadata belongs in that spec's `## Discovery` section after `## Requirements`, never in both sources. Keep purpose, search terms, alternatives, examples, and `Order` in the active source.

In a main spec, use the existing card sections one heading level lower and add two required fields. `Component` is the card id (component folder name), including supporting groups such as `ChartTable`; it is not necessarily an importable symbol. `Package` is the repository folder name: `react-magma-dom`, `charts`, or `dropzone`.

```md
## Discovery

**Component:** Tabs
**Package:** react-magma-dom
**Category:** Navigation
**Order:** 460
**Purpose:** Switch between panels of related content

### Search terms

- tabs

### Use instead

- links to other pages → NavTabs
```

Archive the change that creates the component's spec, then add the Discovery section and delete the card in the same PR. Preserve its complete content, including `Includes`, and its existing `Order`; ordering remains unique within each package. Edit Discovery directly in the main spec for later metadata changes, because delta specs cannot carry it. Keep the main spec's capability Purpose separate from the short discovery summary. When removing a component entirely, manually delete its spec file in the same change; archive refuses to retire a spec containing Discovery.

Shared validation and navigation generation live in `packages/react-magma-dom/scripts/`; category names are registered in `loadDiscoveryCards.js`. Public exports and declaration links come from TypeScript and package manifests. Technical API details stay in published `.d.ts` files and JSDoc; do not copy prop lists into discovery metadata. Run `npm run generate-ai --workspace=react-magma-dom` and `npm run check-ai --workspace=react-magma-dom`, then inspect the central `packages/react-magma-dom/ai/` output. Charts and dropzone contribute discovery metadata to that guide and do not generate or publish separate guides.
