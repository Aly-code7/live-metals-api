const { chromium } = require("playwright");

async function getNagmPrices() {
  const browser = await chromium.launch({
    headless: true,
  });

  try {
    const page = await browser.newPage();

    await page.goto("https://nagmadin.com/home", {
      waitUntil: "domcontentloaded",
      timeout: 60000,
    });

    await page.waitForTimeout(5000);

    const body = await page.locator("body").innerText();

    function price(name) {
      const regex = new RegExp(`${name}\\s+([\\d,]+\\.?\\d*)`);

      const m = body.match(regex);

      return m ? parseFloat(m[1].replace(/,/g, "")) : null;
    }

    return {
      gold24: price("ذهب عيار 24"),
      gold21: price("ذهب عيار 21"),
      gold18: price("ذهب عيار 18"),
      silver: price("فضة"),
    };
  } finally {
    await browser.close();
  }
}

module.exports = { getNagmPrices };