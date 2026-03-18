//use import for es6 modules
import dotenv from 'dotenv';
dotenv.config();

import { test as base, expect } from '@playwright/test';
import { LoginPage } from './LoginPage.js';
import testData from '../testData.js';

// Create a custom fixture that handles authentication
export const test = base.extend({
  authenticatedPage: async ({ page }, use) => {
    // Check if already logged in by looking for the welcome heading
    await page.goto(testData.user.loginUrl);
    
    const isLoggedIn = await page
      .getByRole("heading", { name: "Welcome Back, DJ" })
      .isVisible()
      .catch(() => false);

    // If not logged in, perform login
    if (!isLoggedIn) {
      console.log('Session expired or not logged in. Re-authenticating...');
      const loginPage = new LoginPage(page);
      await loginPage.login(
        testData.user.email,
        testData.user.password,
        testData.user.loginUrl
      );
    } else {
      console.log('✓ Already logged in - using existing session');
    }

    await use(page);
  },
});

// Re-export expect for use in test files
export { expect };
