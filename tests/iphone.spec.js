const { test } = require('@playwright/test');
const AmazonPage = require('../pages/amazonPage');

test('Search iPhone and print price', async ({ page }) => {
 const amazon = new AmazonPage(page);

 await amazon.navigate();
 await amazon.search('iPhone');
 await amazon.selectFirstProduct();
 await amazon.printPrice();
});
