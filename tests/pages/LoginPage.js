
export class LoginPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.emailInput = page.getByRole("textbox", { name: "Email" });
    this.passwordInput = page.getByRole("textbox", { name: "Password" });
    this.signInButton = page.getByRole("button", { name: "Sign In" });
  }

  async goto(Url) {
    await this.page.goto(Url);
    // Wait for page to be fully loaded
    await this.page.waitForLoadState('networkidle');
  }

  async login(email, password, Url) {
    console.log(`Logging in with email: ${email}`);
    await this.goto(Url);
    
    // Fill email
    console.log('Filling email...');
    await this.emailInput.fill(email);
    
    // Fill password
    console.log('Filling password...');
    await this.passwordInput.fill(password);
    
    // Click sign in button
    console.log('Clicking sign in button...');
    await this.signInButton.click();
    
    // Wait for navigation to complete
    console.log('Waiting for navigation...');
    await this.page.waitForLoadState('networkidle');
    
    // Wait for welcome heading with increased timeout
    console.log('Waiting for welcome message...');
    try {
      await this.page
        .getByRole("heading", { name: "Welcome Back, DJ" })
        .waitFor({ timeout: 60000 });
      console.log('✓ Login successful');
    } catch (error) {
      // If heading is not found, check what's actually on the page
      const pageTitle = await this.page.title();
      const url = this.page.url();
      console.log(`Page title: ${pageTitle}, URL: ${url}`);
      const content = await this.page.content();
      console.log('Page content (first 500 chars):', content.substring(0, 500));
      throw new Error(`Login verification failed. Page title: ${pageTitle}. ${error.message}`);
    }
  }
}

