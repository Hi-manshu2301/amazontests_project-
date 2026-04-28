const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
 fullyParallel: true,
 workers: 2,
 timeout: 60000,
});
