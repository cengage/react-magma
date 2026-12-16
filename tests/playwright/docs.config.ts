import path from 'path';

import { defineConfig, devices } from '@playwright/test';

const baseURL = process.env.MAGMA_DOCS_URL || 'http://127.0.0.1:8530';
const { hostname, port } = new URL(baseURL);

export default defineConfig({
  testDir: './docs',
  workers: 1,
  use: { ...devices['Desktop Chrome'], baseURL },
  webServer: {
    command: `node ../../node_modules/gatsby/cli.js develop --host ${hostname} --port ${port}`,
    cwd: path.resolve(__dirname, '../../website/react-magma-docs'),
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 120000,
  },
});
