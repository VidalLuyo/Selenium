import { By } from 'selenium-webdriver';

const config = {
    IMPLICIT_TIMEOUT: 5000,
    EXPLICIT_TIMEOUT: 15000,
    HEADLESS: process.env.HEADLESS === 'true',

    WIKIPEDIA: {
        BASE_URL: 'https://en.wikipedia.org',
        SEARCH_TERM: 'Software Engineering',
        SEARCH_BOX: By.id('searchInput'),
        SEARCH_RESULTS: By.css('.mw-search-result'),
        HEADING: By.tagName('h1'),
        BODY_CONTENT: By.id('bodyContent'),
    },

    DEMOBLAZE: {
        BASE_URL: 'https://www.demoblaze.com',
        PRODUCT_KEYWORD: 'Sony',
        PRODUCT_NAME: 'Sony vaio i5',
        PRODUCTS_LIST: By.css('.hrefch'),
        ADD_TO_CART_BTN: By.css('.btn-lg'),
        CART_LINK: By.id('cartur'),
        CART_TABLE: By.css('.table'),
        CART_ITEMS: By.css('tbody tr'),
        PRODUCT_CONTAINER: By.css('.list-group'),
        TOTAL_PRICE: By.id('totalp'),
    },

    RETRY_DELAY: 500,
    SCREENSHOT_DIR: 'screenshots',
};

export default config;
