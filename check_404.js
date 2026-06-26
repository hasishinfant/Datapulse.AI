const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  
  page.on('response', response => {
    if (response.status() === 404) {
      console.log('404 RESOURCE:', response.url());
    }
  });

  await page.goto('http://localhost:5175', { waitUntil: 'networkidle0' });
  await browser.close();
})();
