import dotenv from 'dotenv';
dotenv.config();

import { chromium } from '@playwright/test';
import { LoginPage } from './pages/LoginPage.js';
import fs from 'fs';

async function globalSetup() {
  const storageStatePath = 'storageState.json';
  
  // If storage state already exists, skip login
  if (fs.existsSync(storageStatePath)) {
    console.log('✓ Using existing session (storageState.json)');
    return;
  }

  // Verify environment variables are set
  if (!process.env.USER_EMAIL || !process.env.USER_PASSWORD || !process.env.LOGIN_URL) {
    console.error('✗ Missing environment variables. Please check your .env file:');
    console.error('  - USER_EMAIL:', process.env.USER_EMAIL ? '✓ Set' : '✗ Not set');
    console.error('  - USER_PASSWORD:', process.env.USER_PASSWORD ? '✓ Set' : '✗ Not set');
    console.error('  - LOGIN_URL:', process.env.LOGIN_URL ? '✓ Set' : '✗ Not set');
    throw new Error('Missing required environment variables');
  }

  console.log('\n📝 Performing login to create session...');
  console.log(`   User: ${process.env.USER_EMAIL}`);
  console.log(`   URL: ${process.env.LOGIN_URL}\n`);
  
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  try {
    const loginPage = new LoginPage(page);
    await loginPage.login(
      process.env.USER_EMAIL,
      process.env.USER_PASSWORD,
      process.env.LOGIN_URL
    );

    // Save the storage state
    await context.storageState({ path: storageStatePath });
    console.log('✓ Session created and saved to storageState.json\n');
  } catch (error) {
    console.error('\n✗ Login failed during global setup:');
    console.error(`   Error: ${error.message}\n`);
    console.error('Troubleshooting:');
    console.error('  1. Verify .env file has correct USER_EMAIL and USER_PASSWORD');
    console.error('  2. Check if the LOGIN_URL is correct');
    console.error('  3. Verify login page is loading properly');
    throw error;
  } finally {
    await page.close();
    await context.close();
    await browser.close();
  }
}

export default globalSetup;
