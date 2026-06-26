const puppeteer = require('puppeteer');

(async () => {
  try {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    
    page.on('console', msg => console.log('PAGE LOG:', msg.text()));
    page.on('pageerror', error => console.log('PAGE ERROR:', error.message));

    await page.goto('http://localhost:5175', { waitUntil: 'networkidle0' });
    
    console.log("Clicking simulate button...");
    await page.click('#sim-trigger-btn');
    
    await new Promise(r => setTimeout(r, 1000));
    
    console.log("Clicking copilot button...");
    await page.click('#copilot-toggle');
    
    await new Promise(r => setTimeout(r, 1000));
    await browser.close();
  } catch (err) {
    console.error("Puppeteer script error:", err);
  }
})();
