class AmazonPage {
 constructor(page) {
 this.page = page;
 this.searchBox = '#twotabsearchtextbox';
 this.searchButton = '#nav-search-submit-button';
 }

 async navigate() {
 await this.page.goto('https://www.amazon.in', {
 waitUntil: 'domcontentloaded'
 });
 }

 async search(product) {
 await this.page.fill(this.searchBox, product);

 await Promise.all([
 this.page.waitForNavigation({ waitUntil: 'domcontentloaded' }),
 this.page.click(this.searchButton),
 ]);
 }

 async selectFirstProduct() {
 // Wait for page to stabilize
 await this.page.waitForLoadState('domcontentloaded');

 // Get ALL links on page
 const links = this.page.locator('a');

 const count = await links.count();

 for (let i = 0; i < count; i++) {
 const href = await links.nth(i).getAttribute('href');

 if (href && href.includes('/dp/')) {
 const [newPage] = await Promise.all([
 this.page.context().waitForEvent('page'),
 links.nth(i).click()
 ]);

 await newPage.waitForLoadState('domcontentloaded');
 this.page = newPage;
 return;
 }
 }

 throw new Error("No valid product link found");
 }

async printPrice() {
 const price = this.page.locator('.a-price .a-offscreen').first();

 // wait for it to EXIST (not visible)
 await price.waitFor({ state: 'attached', timeout: 15000 });

 const value = await price.textContent();
 console.log("Device Price:", value);
}
}

module.exports = AmazonPage;
