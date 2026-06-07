import { By, until } from 'selenium-webdriver';
import { strict as assert } from 'assert';
import config from './config.js';
import Utils from './utils.js';
import BaseTest from './baseTest.js';

describe('Demoblaze Carrito', function () {
    let test;

    before(async function () {
        Utils.log('Inicializando navegador para Demoblaze...');
        test = new BaseTest();
        await test.init();
        Utils.log('Navegador inicializado correctamente');
    });

    beforeEach(async function () {
        Utils.log(`Navegando a ${config.DEMOBLAZE.BASE_URL}...`);
        await test.navigate(config.DEMOBLAZE.BASE_URL);
        await Utils.waitForElement(test.driver, config.DEMOBLAZE.PRODUCT_CONTAINER);
        Utils.log('Página de Demoblaze cargada');
    });

    after(async function () {
        Utils.log('Cerrando navegador...');
        await test.destroy();
        Utils.log('Navegador cerrado');
    });

    it('debe cargar la página con lista de productos', async function () {
        Utils.log('Verificando URL actual...');
        const url = await Utils.getCurrentUrl(test.driver);
        assert(url.includes('demoblaze.com'), `URL inesperada: ${url}`);
        Utils.log(`URL correcta: ${url}`);

        Utils.log('Buscando lista de productos...');
        const products = await test.driver.findElements(config.DEMOBLAZE.PRODUCTS_LIST);
        assert(products.length > 0, 'No se encontraron productos');
        Utils.log(`Productos encontrados: ${products.length}`);
    });

    it('debe agregar un producto al carrito', async function () {
        Utils.log('Seleccionando primer producto...');
        await test.retryOnStale(async () => {
            const products = await test.driver.findElements(config.DEMOBLAZE.PRODUCTS_LIST);
            const product = products[0];
            await product.click();
        });
        Utils.log('Producto seleccionado');

        Utils.log('Esperando botón "Add to cart"...');
        await Utils.waitForElement(test.driver, config.DEMOBLAZE.ADD_TO_CART_BTN);
        Utils.log('Botón visible');

        Utils.log('Haciendo clic en "Add to cart"...');
        await test.retryOnStale(async () => {
            await test.driver.findElement(config.DEMOBLAZE.ADD_TO_CART_BTN).click();
        });
        Utils.log('Clic realizado, esperando alerta...');

        await test.driver.wait(until.alertIsPresent(), 5000);
        const alert = await test.driver.switchTo().alert();
        const alertText = await alert.getText();
        Utils.log(`Alerta recibida: "${alertText}"`);
        assert(alertText.includes('Product added'));
        await alert.accept();
        Utils.log('Alerta aceptada');

        Utils.log('Navegando al carrito...');
        await Utils.safeClick(test.driver, config.DEMOBLAZE.CART_LINK);
        await Utils.waitForElement(test.driver, config.DEMOBLAZE.CART_TABLE);
        Utils.log('Tabla del carrito cargada');

        const items = await test.driver.findElements(config.DEMOBLAZE.CART_ITEMS);
        assert(items.length > 0, 'El carrito está vacío');
        Utils.log(`Items en carrito: ${items.length}`);

        const totalText = await test.driver.findElement(config.DEMOBLAZE.TOTAL_PRICE).getText();
        assert(totalText.length > 0 && parseInt(totalText) > 0, 'Total inválido');
        Utils.log(`Total del carrito: $${totalText}`);
    });
});
