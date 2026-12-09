import { playwrightTest } from '@axe-core/watcher/playwright-test';
import { expect, test as base } from '@playwright/test';

function createTest(): typeof base {
  if (process.env.AXE_WATCHER !== 'true') {
    return base;
  }

  const apiKey = process.env.AXE_LINTER_WATCHER_API;
  const projectId = process.env.AXE_WATCHER_PROJECT_ID;
  const isGitHubActions = process.env.GITHUB_ACTIONS === 'true';
  const storySelector = '#storybook-preview-iframe, body.sb-show-main';

  if (!apiKey || !projectId) {
    throw new Error(
      'axe Watcher requires AXE_LINTER_WATCHER_API and AXE_WATCHER_PROJECT_ID.'
    );
  }

  return playwrightTest({
    axe: {
      apiKey,
      projectId,
      serverURL: process.env.AXE_WATCHER_SERVER_URL,
      // Keep results together when Playwright restarts a worker for a retry.
      buildID: isGitHubActions
        ? `${process.env.GITHUB_RUN_ID}-${process.env.GITHUB_RUN_ATTEMPT}-${process.env.GITHUB_JOB}`
        : undefined,
      // Include the preview frame or the entire standalone story, including portals.
      runContext: { include: storySelector },
      // Magma generates IDs, so identify findings by their position in the DOM.
      runOptions: { ancestry: true },
      // Pull request checkouts have a detached HEAD; preserve their branch and SHA.
      git: isGitHubActions
        ? {
            branch: process.env.GITHUB_HEAD_REF || process.env.GITHUB_REF_NAME,
            commitSha: process.env.GITHUB_SHA,
            defaultBranch: process.env.AXE_WATCHER_DEFAULT_BRANCH,
            url: `${process.env.GITHUB_SERVER_URL}/${process.env.GITHUB_REPOSITORY}.git`,
          }
        : undefined,
    },
    baseURL: 'http://localhost:6006/',
    channel: 'chromium',
    headless: true,
  }).test.extend({
    page: async ({ page }, use, testInfo) => {
      await use(page);

      if (testInfo.status === 'passed') {
        await expect(
          page.locator(storySelector).first(),
          'axe Watcher could not find a Storybook story to scan.'
        ).toBeAttached();
      }
    },
  });
}

export const test = createTest();
export { expect } from '@playwright/test';
