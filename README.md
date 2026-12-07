<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="website/react-magma-docs/static/images/magma-logo-dark.svg" />
    <source media="(prefers-color-scheme: light)" srcset="website/react-magma-docs/static/images/magma-logo-light.svg" />
    <img src="website/react-magma-docs/static/images/magma-logo-light.svg" alt="React Magma" width="112" />
  </picture>
  <h1>React Magma</h1>
  <p>Accessible React components for consistent Cengage experiences.</p>
  <p>
    <a href="https://react-magma.cengage.com/version/latest/">Documentation</a>
    &nbsp;·&nbsp;
    <a href="https://react-magma.cengage.com/">All versions</a>
    &nbsp;·&nbsp;
    <a href="https://www.npmjs.com/package/react-magma-dom">npm package</a>
  </p>
  <p>
    <a href="https://www.npmjs.com/package/react-magma-dom"><img src="https://img.shields.io/npm/v/react-magma-dom?label=npm" alt="npm version" /></a>
    <a href="https://www.npmjs.com/package/react-magma-dom"><img src="https://img.shields.io/npm/dm/react-magma-dom" alt="monthly npm downloads" /></a>
    <a href="https://github.com/cengage/react-magma/blob/main/LICENSE"><img src="https://img.shields.io/npm/l/react-magma-dom" alt="license" /></a>
  </p>
</div>

---

## 🚀 Getting started with React Magma in your application

### Setup Requirements

1. Your project needs to be running **React v18**

### Add the react-magma components to your project

```sh
npm install --save react-magma-dom
```

### 📚 Documentation site

For more information on using React Magma, see the [React Magma Documentation](https://react-magma.cengage.com/version/latest/)

This site has general usage information, as well as information on all of the available components, including code examples and demos. It also has design guidelines from the UX team with more details about the why and when to use each component in your project.

For instructions on connecting the version-matched React Magma guide to coding agents, see [Using AI Coding Agents](https://react-magma.cengage.com/version/latest/api-intro/introduction/#using-ai-coding-agents).

### 🤖 Using React Magma with AI coding agents

`react-magma-dom` ships a compact guide for coding agents in `node_modules/react-magma-dom/ai/`. It matches the installed version and lists the public components with search words, usage rules, and theming setup.

Add this instruction to the agent's project rules file, such as `AGENTS.md`, `CLAUDE.md`, or `.github/copilot-instructions.md`:

```md
For UI work, use React Magma components and the active Magma theme.
Before changing UI, read `node_modules/react-magma-dom/ai/SKILL.md`
and `node_modules/react-magma-dom/ai/styling-guide.md`.
Use Heading and Paragraph for headings and paragraphs, and Magma layout and widgets wherever supported.
Use theme tokens for spacing, colors, typography and other design values; map intended spacing to the nearest spaceScale token (ties use the smaller value).
Do not introduce custom fonts, arbitrary design values or cosmetic overrides of Magma components.
Follow this project's product behavior conventions. Design-system exceptions require an explicit instruction naming their scope.
```

React Magma is the required design-system default: use its typography and layout components and read design tokens from the active theme. Keep the application's existing styling tools; the tokens do not require a particular CSS library. Document any intentional project-specific exception with its scope and reason in the project rules. Existing custom CSS alone is not an exception. See `node_modules/react-magma-dom/ai/styling-guide.md` for examples and structural CSS allowances.

### 🧩 Using an older React Magma version? Use the fallback AI rules

> **Who this is for:** consumer applications pinned to an older `react-magma-dom` release that does not include the version-matched AI guides described above. If your installed package includes those guides, use them as the primary reference.

1. **Download** the [React Magma consumer UI rules](docs/react-magma-agent-rules.md).
2. **Save** the file inside your project. For example, place it at `docs/react-magma-agent-rules.md` relative to your project root.
3. **Connect** the file from your project's AI agent instructions, using the path where you saved it.

Add this instruction to the project instructions file used by your AI coding agent:

```md
For every task that creates or changes React UI or UX in this project, read and follow the [React Magma UI rules](docs/react-magma-agent-rules.md) before making changes.
```

If you saved the rules somewhere else, replace `docs/react-magma-agent-rules.md` with that file's path relative to the project root. For example, if the file is at `project-guides/magma-rules.md`, use `[React Magma UI rules](project-guides/magma-rules.md)`.

If the agent does not load project instructions automatically, include the same instruction and correct file path in each UI/UX request.

## 🛠️ Contributing to React Magma

### System Dependencies

**React Magma v6:**

- React v17
- Node v22.14.0 or greater with npm v11.11.0 or greater

**React Magma v7:**

- React v18
- Node v22.14.0 or greater with npm v11.11.0 or greater

### Steps to Run Documentation locally

1. Clone this repo:

```sh
git clone git@github.com:cengage/react-magma.git
```

2. Install the project's dependencies with the `npm ci` command

   <details>
     <summary>Why npm ci?</summary>

   Using `npm ci` instead of `npm install` will install dependencies based on `package-lock.json` so you will get specific package versions and it should also speed up the install.

   </details>

```sh
npm ci
```

3. Run Storybook to view examples of each component with

```
npm run storybook
```

View Storybook examples at [http://localhost:6006/](http://localhost:6006/).

4. Run the development server for the docs site. You can run the docs from the repository root with

```
npm run docs
```

or from the package directory with

```
cd packages/react-magma-docs
npm run develop
```

Visit the docs at [http://localhost:8000](http://localhost:8000). The docs will not reflect local changes in the CodeSandbox examples.

### Project Structure

The project is built using a monorepo structure with the help of [Lerna](https://github.com/lerna/lerna).

Each folder under the `packages` folder is it's own, independent package. Each package can be built and deployed as a node module, or in the case of an app like `react-magma-docs`, it can be built and served as if it had its own repository.

Lerna handles dependencies within the monorepo, using symlinks to connect dependent packages. For example,`react-magma-docs` uses `react-magma-dom`. When a dependent project is build the consuming project automatically gets the latest build.

#### Source Organization

The project is broken out into multiple packages.

The `react-magma-dom` package is the React components for use in a browser. We followed this naming convention to leave room for `react-magma-native` and potentially other render targets in the future.

The `react-magma-docs` package handles the React Magma documentation, and is built on the <a href="https://www.gatsbyjs.org/">Gatsby framework</a>.

The `react-magma-icons` package handles all of the SVG icons in the React Magma library. Being in a separate package allows for changes or additions to the icons to happen without consumers having to update the whole component library.

### Adding new components

React-Magma uses [PlopJS](https://plopjs.com/) to scaffold new components. This simultaneously increases consistency with new components and speeds up the time it takes a developer to get started with a new component. Simply run `npm run plop` and answer the prompts. This will create a skeleton for the component with stories, tests and a page in the documentation.

### Building

Once you have finished making your code changes within a package run `npm run build` or `npm run build-watch` from inside that package.

You must build before your changes will be reflected in the browser.

### Running Tests

Each package has a `test` command. You can run them from the individual package, or you can run them from the root of the project.

Running `npm run test` or `npm run test-watch` from inside a specific package will run the tests for that package.

Running `npm run test` from the repository root will run the `test` command for all packages that include tests.

You can also run specific tests from the repository root with:

```sh
# run the dom tests
npm run test-dom
```

`npm run covg` to see the generated lcov coverage reports.

### Updating the Docs

The `react-magma-docs` is the project for the documentation site. Any changes to the public API of an existing component or the creation of a new component **must** be accurately captured documented here.

This project uses [MDX](https://mdxjs.com/), allowing the combination of Markdown and React components.

Each component has its own `.mdx` file. If you have created a new component you will need to create a new `.mdx` file under the `pages/api` folder. If you have updated an existing component, you will need to review the existing docs page
and update it as needed.

#### Creating a Docs Page

Add in the navigation details at the top of the page in the front matter.

```yaml
---
pageTitle: '{ComponentName} API'
title: '{ComponentName}'
props:
  - {ComponentName}Props
---
```

Import the `ScopeableLayout` component. You may also need other things, such as components from `react-magma-dom` to use outside of examples (such as an `Alert`), or the`Link` from `gatsby` to link to other pages.

```js
import { ScopeableLayout } from '../../components/layout';
```

Add the `ScopeableLayout` component to the bottom of the file.

```
export default props => <ScopeableLayout {...props} />;
```

#### Page Heading

The heading for the docs page can be created by using markdown with the following syntax:

```
[{ComponentName}]("/design/{component} 'api')
```

The URL following the name of the component is the link to respective Designs Docs page, and is optional. The `api` string indicates that the page is in the `Component API`.

#### CodeSandbox Examples

Create a basic usage example and an example for each of the different use cases of the component, using [CodeSandbox](https://https://codesandbox.io/).

````
```tsx codesandbox=magma
import React from 'react';
import { ComponentName } from 'react-magma-dom';

export function Example() {
  return <ComponentName />;
}
```
````

#### Interfaces and Property Tables

The property tables that we use are generated automatically, but require some wiring up. The interface in the typescript file must be annotated with typedoc comments. You will also need to add the needed props to the frontmatter in the `mdx` file. This will allow for our props table component to match the props referenced in the frontmatter to build out the props table. For example:

```typescript
export interface SomeComponentProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * @children required
   */
  children: React.ReactNode;
  /**
   * The description for a component prop.
   * @default "the default prop value"
   */
  someOptionalComponentProp?: string;
}
```

```mdx
---
pageTitle: Some Component API
title: Some Component
props:
  - SomeComponentProps
---

## Examples

...

## props

<SomeComponentProps />
```

### Storybook Examples

React Magma uses [Storybook](https://storybook.js.org/) for local testing of individual UI components. Each component should have a Storybook story that reflects each of its variations in state. TThe story files live along side the individual component files. Run Storybook from the root folder:

```
npm run storybook
```

### Committing Code

This project adheres to [SemVer](https://semver.org/) and enforces a specific commit message format.

Commit messages for this project follow [the conventional commit format](https://www.conventionalcommits.org/en/v1.0.0-beta.2/).

This is enforced with a `commit-msg` hook via [Husky](https://github.com/typicode/husky) which also runs linting, prettier and tests prior to allowing a commit.

To make it easier to adhere to this format, there is a root level npm script that will help format your commit message.

**After adding your files to the git stage**, run:

```
npm run cm
```

<details>
  <summary>Learn more about SemVer and the commit message format:</summary>

SemVer is just a responsible way to release packages and it's the right thing to do.

Enforcing a commit message format allows us to automate version number changes, manage release channels (`latest`, `next`, `previous`, `x.x.x-beta.x`, etc.), and automate the creation of a consistent changelog and automate releases.

All commits will have a topic and short description with an optional subject.

There is a short version of the format that will pass the `commit-msg` check and a longer version for handling changes that need more explanation and for marking commits that contain breaking changes.

#### Commit Message Components

- type (required)
- subject
- description (required)
- body
- footer (required _if_ there are breaking changes)

##### Types

The type is key in determining how to bump the version number in the next version number change. Available types are:

- `feat` - commit adds a new feature
- `fix` - commit fixes a bug
- `docs` - commit changes documentation only
- `test` - commit adds missing tests or corrects existing tests
- `refactor` - commit only has refactoring, code has changed but behavior and tests retain original functionality
- `perf` - like refactor, but the focus is on performance
- `build` - changes that affect the build system or external dependencies
- `ci` - commit changes CI configuration files
- `revert` - reverts a previous commit
- `style` - Changes that do not affect the meaning of the code (white-space, formatting, missing semi-colons, etc)
- `chore` - other changes that don't modify source or test files

##### Subject

The subject is an optional identifier. For example, if adding a new feature to a `Modal` component, you might use `modal` as your subject to provide context.

##### Description

Short description of the commit. The `commitlint` rules enforce a max length of 72 characters for the header, which is made up of the type, subject and description, along with the added characters to match the commit format, for example: `feat(modal):added support for closing via esc key`

##### Body

If the short description isn't enough to cover the details of your change, you can add more text in the body to expand on what the commit does and provide all the details you want.

##### Footer

The footer is where you designate a breaking change. So if you add a feature and that necessitates breaking changes to the existing API, you would use `feat` for the type and in the footer, you would add `BREAKING CHANGE: description of the breaking change`

#### Short commit message format

```bash
#format - with subject
git commit -m "<topic>(<subject>): <short description>"

#example - with subject
git commit -m "feat(button): Added icon capabilities to button"

#format - no subject
git commit -m "<topic>: <short description>"

#example - no subject
git commit -m "feat: Added icon capabilities to button"
```

#### Long commit message format (with a breaking change)

```bash
#format
git commit -m "<type>(subject): <short description>

<optional body>

<optional footer>"

#example
git commit -m "feat(button): Added icon capabilities to button

More verbose description of what was added with the icon feature of the button.

BREAKING CHANGE: description of what part of the API brakes with this commit"
```

</details>

#### Playwright

To install the required browsers (Chromium, Firefox, WebKit) used by Playwright: (should be run from the root of the project)

```
npx playwright install
```

To execute all Playwright tests, use the following command:

```sh
npm run playwright:test
```

To generate and view the test report after running the tests:

```sh
npm run playwright:report
```

To run codegen inspector:

```sh
npm run playwright:codegen
```

To see executing playwright tests in real time:

```sh
npm run playwright:realtime
```

## Thanks

[![Wallaby.js](https://img.shields.io/badge/wallaby.js-powered-blue.svg?style=for-the-badge&logo=github)](https://wallabyjs.com/oss/)

This repository contributors are welcome to use
[Wallaby.js OSS License](https://wallabyjs.com/oss/) to get
test results immediately as you type, and see the results in
your editor right next to your code.

<a href="https://www.chromatic.com/"><img src="https://user-images.githubusercontent.com/321738/84662277-e3db4f80-af1b-11ea-88f5-91d67a5e59f6.png" width="153" height="30" alt="Chromatic" /></a>

Thanks to [Chromatic](https://www.chromatic.com/) for providing the visual testing platform that helps us review UI changes and catch visual regressions.
