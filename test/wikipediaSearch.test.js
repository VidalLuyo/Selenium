import { By, Key } from 'selenium-webdriver';
import { strict as assert } from 'assert';
import config from './config.js';
import Utils from './utils.js';
import BaseTest from './baseTest.js';

describe('Wikipedia Search', function () {
    let test;

    before(async function () {
        Utils.log('Inicializando navegador para Wikipedia...');
        test = new BaseTest();
        await test.init();
        Utils.log('Navegador inicializado correctamente');
    });

    beforeEach(async function () {
        Utils.log(`Navegando a ${config.WIKIPEDIA.BASE_URL}...`);
        await test.navigate(config.WIKIPEDIA.BASE_URL);
        Utils.log('Página de Wikipedia cargada');
    });

    after(async function () {
        Utils.log('Cerrando navegador...');
        await test.destroy();
        Utils.log('Navegador cerrado');
    });

    it('debe cargar la página principal', async function () {
        Utils.log('Verificando URL actual...');
        const url = await Utils.getCurrentUrl(test.driver);
        assert(url.includes('wikipedia.org'), `URL inesperada: ${url}`);
        Utils.log(`URL correcta: ${url}`);
    });

    it('debe buscar un término y mostrar resultados', async function () {
        Utils.log(`Buscando término: "${config.WIKIPEDIA.SEARCH_TERM}"...`);
        await test.retryOnStale(async () => {
            const searchBox = await test.driver.findElement(config.WIKIPEDIA.SEARCH_BOX);
            await searchBox.sendKeys(config.WIKIPEDIA.SEARCH_TERM, Key.ENTER);
        });
        Utils.log('Término enviado, esperando resultados...');

        await Utils.waitForElement(test.driver, config.WIKIPEDIA.HEADING);
        Utils.log('Página de resultados cargada');

        const title = await Utils.getPageTitle(test.driver);
        Utils.log(`Título de página: "${title}"`);
        assert(title.toLowerCase().includes(config.WIKIPEDIA.SEARCH_TERM.toLowerCase()));

        Utils.log('Verificando contenido de la página...');
        const results = await test.driver.findElements(config.WIKIPEDIA.SEARCH_RESULTS);
        const content = await test.driver.findElements(config.WIKIPEDIA.BODY_CONTENT);
        assert(results.length > 0 || content.length > 0, 'No hay contenido en la página');
        Utils.log(`Resultados encontrados: ${results.length + content.length} elementos`);
    });
});
