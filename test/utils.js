import { until } from 'selenium-webdriver';
import { promises as fs } from 'fs';
import { existsSync, mkdirSync } from 'fs';
import path from 'path';

class Utils {
    static log(msg) {
        console.log(`[${new Date().toLocaleTimeString()}] ${msg}`);
    }

    static async waitForElement(driver, locator, timeout = 15000) {
        const element = await driver.wait(
            until.elementLocated(locator),
            timeout,
            `Elemento no encontrado: ${locator}`
        );
        return await driver.wait(
            until.elementIsVisible(element),
            timeout,
            `Elemento no visible: ${locator}`
        );
    }

    static async waitForClickable(driver, locator, timeout = 15000) {
        const element = await driver.wait(until.elementLocated(locator), timeout);
        return await driver.wait(until.elementIsEnabled(element), timeout);
    }

    static async safeClick(driver, locator) {
        const element = await this.waitForClickable(driver, locator);
        await driver.executeScript('arguments[0].scrollIntoView(true);', element);
        await element.click();
    }

    static async takeScreenshot(driver, filename, directory = 'screenshots') {
        if (!existsSync(directory)) mkdirSync(directory, { recursive: true });
        const filepath = path.join(directory, `${filename}.png`);
        await fs.writeFile(filepath, await driver.takeScreenshot(), 'base64');
        return filepath;
    }

    static async sleep(ms = 1000) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    static async getPageTitle(driver) {
        return await driver.getTitle();
    }

    static async getCurrentUrl(driver) {
        return await driver.getCurrentUrl();
    }
}

export default Utils;
