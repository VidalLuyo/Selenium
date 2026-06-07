import { Builder } from 'selenium-webdriver';
import chrome from 'selenium-webdriver/chrome.js';
import chromedriver from 'chromedriver';
import path from 'path';
import config from './config.js';
import Utils from './utils.js';

const driverDir = chromedriver.path.replace(/chromedriver\.exe$/, '');
if (!process.env.PATH.includes(driverDir)) {
    process.env.PATH = driverDir + path.delimiter + process.env.PATH;
}

export default class BaseTest {
    constructor() {
        this.driver = null;
        this.timeout = config.EXPLICIT_TIMEOUT;
    }

    async init() {
        const options = new chrome.Options();
        if (config.HEADLESS) options.addArguments('--headless=new');
        options.addArguments('--window-size=1920,1080');

        this.driver = await new Builder()
            .forBrowser('chrome')
            .setChromeOptions(options)
            .build();

        await this.driver.manage().setTimeouts({ implicit: config.IMPLICIT_TIMEOUT });
    }

    async destroy() {
        if (this.driver) {
            await this.driver.quit();
            this.driver = null;
        }
    }

    async retryOnStale(fn) {
        for (let i = 0; i < 2; i++) {
            try {
                return await fn();
            } catch (e) {
                const isTransient = e.name === 'StaleElementReferenceError'
                    || e.name === 'TimeoutError'
                    || String(e.message).includes('detached');
                if (!isTransient || i === 1) throw e;
                await Utils.sleep(config.RETRY_DELAY);
            }
        }
    }

    async navigate(url) {
        await this.driver.get(url);
    }

    async screenshot(name) {
        await Utils.takeScreenshot(this.driver, name, config.SCREENSHOT_DIR);
    }
}
