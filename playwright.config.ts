import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  use: {
    baseURL: 'http://127.0.0.1:4271',
    browserName: 'chromium',
    channel: process.env['PLAYWRIGHT_CHANNEL'] || undefined,
  },
  webServer: {
    command: 'node scripts/serve-showcase.mjs',
    url: 'http://127.0.0.1:4271',
  },
});
