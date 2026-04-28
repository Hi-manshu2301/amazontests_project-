const { test } = require('@playwright/test');
const AmazonPage = require('../pages/amazonPage');

test('Search Galaxy and print price', async ({ page }) => {
 const amazon = new AmazonPage(page);

 await amazon.navigate();
 await amazon.search('Samsung Galaxy');
 await amazon.selectFirstProduct();
 await amazon.printPrice();
});
