import { chromium, firefox } from "@playwright/test";

export class BaseClass {
  /**
   *
   * @param {import("@playwright/test").Page} page
   * @param {import("@playwright/test").BrowserContext} context
   * @param {import("@playwright/test").Browser} browser
   */
  constructor(page, context, browser) {
    this.page = page;
    this.context = context;
    this.browser = browser;
  }

  static async browserLaunch(browserName) {
    let browser;
    switch (browserName) {
      case "chrome":
        browser = await chromium.launch();
        break;
      case "firefox":
        browser = await firefox.launch();
        break;
      default:
        throw new Error("Invalid browser type");
    }
    const context = await browser.newContext();
    const page = await context.newPage();
    return new BaseClass(page, context, browser);
  }

  async enterUrl(url) {
    this.page.goto(url);
  }

  findLocator(loc) {
    return this.page.locator(loc);
  }

  async typeText(loc, text) {
    await this.findLocator(loc).fill(text);
  }

  async elementClick(loc) {
    await this.findLocator(loc).click();
  }
}
