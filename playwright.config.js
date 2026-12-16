
// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  testDir: './tests',

  // Run tests sequentially
  fullyParallel: false,

  // Use only one worker
  workers: 1,

  // No retries
  retries: 0,

  // HTML report
  reporter: 'html',

  use: {
    baseURL: 'https://www.saucedemo.com/',

    // Show browser
    headless: false,

    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
  },

  // Run only Chromium
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
  ],

});
